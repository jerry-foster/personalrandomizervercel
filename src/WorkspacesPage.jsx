import { useState, useEffect } from 'react'
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  CardActions,
  Button,
  TextField,
  Paper,
  IconButton,
  Grid,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from '@mui/material'
// Keep WorkspacesPage.css for now - will delete after full conversion
import './WorkspacesPage.css'

function WorkspacesPage({ onSelectWorkspace, darkMode, toggleDarkMode }) {
  const [workspaces, setWorkspaces] = useState([])
  const [newWorkspaceName, setNewWorkspaceName] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editingName, setEditingName] = useState('')

  // Apply dark mode on mount
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode')
    } else {
      document.body.classList.remove('dark-mode')
    }
  }, [darkMode])

  // Load workspaces from localStorage
  useEffect(() => {
    loadWorkspaces()
  }, [])

  const loadWorkspaces = () => {
    const workspaceList = JSON.parse(localStorage.getItem('shufflerWorkspaces') || '[]')
    setWorkspaces(workspaceList)
  }

  const saveWorkspaces = (updatedWorkspaces) => {
    localStorage.setItem('shufflerWorkspaces', JSON.stringify(updatedWorkspaces))
    setWorkspaces(updatedWorkspaces)
  }

  const createWorkspace = () => {
    const workspaceName = newWorkspaceName.trim() || `Workspace ${new Date().toLocaleString()}`
    const newWorkspace = {
      id: `ws-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name: workspaceName,
      createdAt: new Date().toISOString(),
      lastUpdated: new Date().toISOString(),
      cardCount: 0
    }

    const updatedWorkspaces = [...workspaces, newWorkspace]
    saveWorkspaces(updatedWorkspaces)
    setNewWorkspaceName('')

    // Also initialize empty cards for this workspace
    localStorage.setItem(`shufflerCards-${newWorkspace.id}`, JSON.stringify([]))
  }

  const deleteWorkspace = (workspaceId) => {
    if (window.confirm('⚠️ WARNING: This will permanently delete this workspace and ALL its cards from local storage.\n\nThis action cannot be undone. Are you sure you want to continue?')) {
      // Remove workspace from list
      const updatedWorkspaces = workspaces.filter(w => w.id !== workspaceId)
      saveWorkspaces(updatedWorkspaces)

      // Remove associated cards from localStorage
      localStorage.removeItem(`shufflerCards-${workspaceId}`)
    }
  }

  const deleteAllWorkspaces = () => {
    if (window.confirm('⚠️ DANGER: This will permanently delete ALL workspaces and ALL their cards from local storage.\n\nThis action cannot be undone. Are you absolutely sure?')) {
      // Remove all workspace cards
      workspaces.forEach(workspace => {
        localStorage.removeItem(`shufflerCards-${workspace.id}`)
      })

      // Clear workspace list
      localStorage.removeItem('shufflerWorkspaces')
      setWorkspaces([])
    }
  }

  const handleEditClick = (workspace) => {
    setEditingId(workspace.id)
    setEditingName(workspace.name)
  }

  const handleSaveName = (workspace) => {
    const updatedWorkspaces = workspaces.map(w =>
      w.id === workspace.id ? { ...w, name: editingName, lastUpdated: new Date().toISOString() } : w
    )
    saveWorkspaces(updatedWorkspaces)
    setEditingId(null)
    setEditingName('')
  }

  const handleCancelEdit = () => {
    setEditingId(null)
    setEditingName('')
  }

  const handleKeyDown = (e, action) => {
    if (e.key === 'Enter') {
      action()
    } else if (e.key === 'Escape' && editingId) {
      handleCancelEdit()
    }
  }

  const getWorkspaceCardCount = (workspaceId) => {
    const cards = JSON.parse(localStorage.getItem(`shufflerCards-${workspaceId}`) || '[]')
    return cards.length
  }

  return (
    <div className="workspaces-container">
      <header className="workspaces-header">
        <div className="workspaces-header-content">
          <h1>🎴 Card Shuffler Workspaces</h1>
          <button onClick={toggleDarkMode} className="dark-mode-toggle" title="Toggle dark mode">
            <span className="toggle-icon sun">☀️</span>
            <span className="toggle-icon moon">🌙</span>
          </button>
        </div>
        <p className="workspaces-subtitle">
          Organize your card decks into separate workspaces. Each workspace maintains its own collection of cards in local storage.
        </p>
      </header>

      <div className="workspaces-info-card">
        {workspaces.length === 0 ? (
          <div className="info-message">
            <p><strong>Getting Started:</strong> Create your first workspace below to start organizing card decks. A workspace saves your uploaded images and text cards in your browser's local storage.</p>
            <p>Each workspace is independent, allowing you to maintain separate card collections for different games or purposes.</p>
          </div>
        ) : (
          <div className="info-message">
            <p>📊 Found <strong>{workspaces.length}</strong> workspace(s) with <strong>{workspaces.reduce((sum, w) => sum + getWorkspaceCardCount(w.id), 0)}</strong> total cards</p>
          </div>
        )}

        {workspaces.length > 0 && (
          <div className="workspace-actions">
            <button onClick={deleteAllWorkspaces} className="button danger-btn">
              🗑️ Delete All Workspaces
            </button>
            <button onClick={loadWorkspaces} className="button secondary-btn">
              🔄 Refresh
            </button>
          </div>
        )}
      </div>

      <div className="workspaces-grid">
        {/* Create New Workspace Card */}
        <div className="workspace-card create-card">
          <div className="create-workspace-content">
            <div className="create-header">
              <span className="create-icon">➕</span>
              <h2>Create New Workspace</h2>
            </div>

            <ul className="feature-list">
              <li>💾 Save images and text cards</li>
              <li>🎯 Maintain separate card collections</li>
              <li>🔀 Shuffle decks independently</li>
              <li>📦 Store everything in local storage</li>
            </ul>

            <div className="create-workspace-form">
              <input
                type="text"
                value={newWorkspaceName}
                onChange={(e) => setNewWorkspaceName(e.target.value)}
                onKeyDown={(e) => handleKeyDown(e, createWorkspace)}
                placeholder="Enter workspace name (optional)"
                className="workspace-name-input"
              />
              <button onClick={createWorkspace} className="button primary-btn">
                Create Workspace
              </button>
            </div>
          </div>
        </div>

        {/* Existing Workspace Cards */}
        {workspaces.map((workspace) => {
          const cardCount = getWorkspaceCardCount(workspace.id)
          const lastUpdated = new Date(workspace.lastUpdated)
          const createdAt = new Date(workspace.createdAt)

          return (
            <div key={workspace.id} className="workspace-card">
              <div className="workspace-card-header">
                <div className="workspace-title-section">
                  {editingId === workspace.id ? (
                    <div className="edit-controls">
                      <input
                        type="text"
                        value={editingName}
                        onChange={(e) => setEditingName(e.target.value)}
                        onKeyDown={(e) => handleKeyDown(e, () => handleSaveName(workspace))}
                        className="edit-name-input"
                        autoFocus
                      />
                      <button onClick={() => handleSaveName(workspace)} className="button save-btn">
                        ✓
                      </button>
                      <button onClick={handleCancelEdit} className="button cancel-btn">
                        ✕
                      </button>
                    </div>
                  ) : (
                    <>
                      <h3>{workspace.name}</h3>
                      <div className="workspace-meta">
                        <span className="card-count">{cardCount} cards</span>
                      </div>
                    </>
                  )}
                </div>
                {editingId !== workspace.id && (
                  <button
                    onClick={() => handleEditClick(workspace)}
                    className="button icon-btn"
                    title="Edit workspace name"
                  >
                    ✏️
                  </button>
                )}
              </div>

              <div className="workspace-card-body">
                <div className="workspace-details">
                  <div className="detail-row">
                    <span className="detail-label">📅 Created:</span>
                    <span className="detail-value">{createdAt.toLocaleDateString()}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">🕒 Last Updated:</span>
                    <span className="detail-value">
                      {lastUpdated.toLocaleDateString()} {lastUpdated.toLocaleTimeString()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="workspace-card-footer">
                <button
                  onClick={() => onSelectWorkspace(workspace)}
                  className="button load-btn"
                >
                  Load Workspace
                </button>
                <button
                  onClick={() => deleteWorkspace(workspace.id)}
                  className="button delete-btn"
                  title="Delete workspace and all its cards"
                >
                  🗑️
                </button>
              </div>
            </div>
          )
        })}
      </div>

      <footer className="workspaces-footer">
        <p>💡 Tip: Each workspace stores its cards independently in your browser's local storage. Deleting a workspace will permanently remove all its cards.</p>
      </footer>
    </div>
  )
}

export default WorkspacesPage
