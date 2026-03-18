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

// Import default character images
import amallynImg from './images/amallyn.jpg'
import aradiaImg from './images/aradia.jpg'
import daedalosusImg from './images/daedalosus.jpg'
import dahyakImg from './images/dahyak.jpg'
import espernImg from './images/espern.jpg'
import gotfretImg from './images/gotfret.jpg'
import hostileGroup1Img from './images/hostileGroup1.jpg'
import hostileGroup2Img from './images/hostileGroup2.jpg'
import hostileGroup3Img from './images/hostileGroup3.jpg'
import hostileGroup4Img from './images/hostileGroup4.jpg'
import janusImg from './images/janus.jpg'
import neyamImg from './images/neyam.jpg'
import piousImg from './images/pious.jpg'
import taddeusImg from './images/taddeus.jpg'
import reinAndRausImg from './images/reinAndRaus.jpg'
import ur025Img from './images/ur025.jpg'

function WorkspacesPage({ onSelectWorkspace, darkMode, toggleDarkMode }) {
  const [workspaces, setWorkspaces] = useState([])
  const [newWorkspaceName, setNewWorkspaceName] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editingName, setEditingName] = useState('')
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [deleteAllDialogOpen, setDeleteAllDialogOpen] = useState(false)
  const [workspaceToDelete, setWorkspaceToDelete] = useState(null)

  // Load workspaces from localStorage
  useEffect(() => {
    loadWorkspaces()
  }, [])

  const loadWorkspaces = () => {
    const workspaceList = JSON.parse(localStorage.getItem('shufflerWorkspaces') || '[]')

    // Create default workspace if none exist
    if (workspaceList.length === 0) {
      const defaultWorkspace = {
        id: `ws-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        name: 'Blackstone Fortress',
        createdAt: new Date().toISOString(),
        lastUpdated: new Date().toISOString(),
        cardCount: 16
      }

      // Create default cards from imported images
      const defaultCards = [
        { id: `card-${Date.now()}-1`, type: 'image', content: amallynImg, name: 'amallyn.jpg' },
        { id: `card-${Date.now()}-2`, type: 'image', content: aradiaImg, name: 'aradia.jpg' },
        { id: `card-${Date.now()}-3`, type: 'image', content: daedalosusImg, name: 'daedalosus.jpg' },
        { id: `card-${Date.now()}-4`, type: 'image', content: dahyakImg, name: 'dahyak.jpg' },
        { id: `card-${Date.now()}-5`, type: 'image', content: espernImg, name: 'espern.jpg' },
        { id: `card-${Date.now()}-6`, type: 'image', content: gotfretImg, name: 'gotfret.jpg' },
        { id: `card-${Date.now()}-7`, type: 'image', content: hostileGroup1Img, name: 'hostileGroup1.jpg' },
        { id: `card-${Date.now()}-8`, type: 'image', content: hostileGroup2Img, name: 'hostileGroup2.jpg' },
        { id: `card-${Date.now()}-9`, type: 'image', content: hostileGroup3Img, name: 'hostileGroup3.jpg' },
        { id: `card-${Date.now()}-10`, type: 'image', content: hostileGroup4Img, name: 'hostileGroup4.jpg' },
        { id: `card-${Date.now()}-11`, type: 'image', content: janusImg, name: 'janus.jpg' },
        { id: `card-${Date.now()}-12`, type: 'image', content: neyamImg, name: 'neyam.jpg' },
        { id: `card-${Date.now()}-13`, type: 'image', content: piousImg, name: 'pious.jpg' },
        { id: `card-${Date.now()}-14`, type: 'image', content: taddeusImg, name: 'taddeus.jpg' },
        { id: `card-${Date.now()}-15`, type: 'image', content: reinAndRausImg, name: 'reinAndRaus.jpg' },
        { id: `card-${Date.now()}-16`, type: 'image', content: ur025Img, name: 'ur025.jpg' },
      ]

      // Save default workspace with character cards
      localStorage.setItem('shufflerWorkspaces', JSON.stringify([defaultWorkspace]))
      localStorage.setItem(`shufflerCards-${defaultWorkspace.id}`, JSON.stringify(defaultCards))

      setWorkspaces([defaultWorkspace])
    } else {
      setWorkspaces(workspaceList)
    }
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

  const openDeleteDialog = (workspaceId) => {
    setWorkspaceToDelete(workspaceId)
    setDeleteDialogOpen(true)
  }

  const closeDeleteDialog = () => {
    setDeleteDialogOpen(false)
    setWorkspaceToDelete(null)
  }

  const confirmDeleteWorkspace = () => {
    if (workspaceToDelete) {
      // Remove workspace from list
      const updatedWorkspaces = workspaces.filter(w => w.id !== workspaceToDelete)
      saveWorkspaces(updatedWorkspaces)

      // Remove associated cards from localStorage
      localStorage.removeItem(`shufflerCards-${workspaceToDelete}`)
    }
    closeDeleteDialog()
  }

  const openDeleteAllDialog = () => {
    setDeleteAllDialogOpen(true)
  }

  const closeDeleteAllDialog = () => {
    setDeleteAllDialogOpen(false)
  }

  const confirmDeleteAllWorkspaces = () => {
    // Remove all workspace cards
    workspaces.forEach(workspace => {
      localStorage.removeItem(`shufflerCards-${workspace.id}`)
    })

    // Clear workspace list
    localStorage.removeItem('shufflerWorkspaces')
    setWorkspaces([])
    closeDeleteAllDialog()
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
    <Container maxWidth="xl" sx={{ py: 5, minHeight: '100vh' }}>
      {/* Header Section */}
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2, mb: 1, position: 'relative' }}>
          <Typography variant="h3" component="h1" sx={{ color: 'white', fontWeight: 700 }}>
            🎴 Card Shuffler Workspaces
          </Typography>
          <IconButton
            onClick={toggleDarkMode}
            title="Toggle dark mode"
            sx={{
              position: 'absolute',
              right: 0,
              bgcolor: 'background.paper',
              border: 2,
              borderColor: 'divider',
              '&:hover': {
                transform: 'scale(1.05)',
                borderColor: 'primary.main',
              },
            }}
          >
            {darkMode ? '🌙' : '☀️'}
          </IconButton>
        </Box>
        <Typography variant="h6" sx={{ color: '#e2e8f0', maxWidth: 800, mx: 'auto', fontWeight: 400 }}>
          Organize your card decks into separate workspaces. Each workspace maintains its own collection of cards in local storage.
        </Typography>
      </Box>

      {/* Info Card & Actions */}
      <Paper
        elevation={2}
        sx={{
          p: 4,
          mb: 4,
          borderRadius: 2,
          bgcolor: 'background.paper',
        }}
      >
        {workspaces.length === 0 ? (
          <Alert severity="info" sx={{ mb: 0 }}>
            <Typography variant="body1" sx={{ mb: 1 }}>
              <strong>Getting Started:</strong> Create your first workspace below to start organizing card decks. A workspace saves your uploaded images and text cards in your browser's local storage.
            </Typography>
            <Typography variant="body1">
              Each workspace is independent, allowing you to maintain separate card collections for different games or purposes.
            </Typography>
          </Alert>
        ) : (
          <Alert severity="info" sx={{ mb: 0 }}>
            <Typography variant="body1">
              📊 Found <strong>{workspaces.length}</strong> workspace(s) with <strong>{workspaces.reduce((sum, w) => sum + getWorkspaceCardCount(w.id), 0)}</strong> total cards
            </Typography>
          </Alert>
        )}

        {workspaces.length > 0 && (
          <Box sx={{ display: 'flex', gap: 2, mt: 3, flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              color="error"
              onClick={openDeleteAllDialog}
              startIcon={<span>🗑️</span>}
            >
              Delete All Workspaces
            </Button>
            <Button
              variant="contained"
              color="inherit"
              onClick={loadWorkspaces}
              startIcon={<span>🔄</span>}
            >
              Refresh
            </Button>
          </Box>
        )}
      </Paper>

      {/* Grid Layout */}
      <Grid container spacing={4} sx={{ mb: 6 }}>
        {/* Create New Workspace Card */}
        <Grid item xs={12} sm={6} lg={4}>
          <Card
            sx={{
              height: '100%',
              border: 3,
              borderStyle: 'dashed',
              borderColor: 'primary.main',
              background: (theme) => theme.palette.mode === 'dark'
                ? 'linear-gradient(135deg, rgba(77, 93, 201, 0.1) 0%, rgba(93, 58, 122, 0.1) 100%)'
                : 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-5px)',
                background: (theme) => theme.palette.mode === 'dark'
                  ? 'linear-gradient(135deg, rgba(77, 93, 201, 0.2) 0%, rgba(93, 58, 122, 0.2) 100%)'
                  : 'linear-gradient(135deg, rgba(102, 126, 234, 0.2) 0%, rgba(118, 75, 162, 0.2) 100%)',
              },
            }}
          >
            <CardContent sx={{ p: 4, display: 'flex', flexDirection: 'column', gap: 3, height: '100%', justifyContent: 'center' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, justifyContent: 'center' }}>
                <Typography variant="h4" component="span" sx={{ color: 'primary.main' }}>
                  ➕
                </Typography>
                <Typography variant="h5" component="h2" sx={{ fontWeight: 700 }}>
                  Create New Workspace
                </Typography>
              </Box>

              <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
                <Typography component="li" sx={{ py: 1, fontSize: '0.95rem', fontWeight: 500 }}>
                  💾 Save images and text cards
                </Typography>
                <Typography component="li" sx={{ py: 1, fontSize: '0.95rem', fontWeight: 500 }}>
                  🎯 Maintain separate card collections
                </Typography>
                <Typography component="li" sx={{ py: 1, fontSize: '0.95rem', fontWeight: 500 }}>
                  🔀 Shuffle decks independently
                </Typography>
                <Typography component="li" sx={{ py: 1, fontSize: '0.95rem', fontWeight: 500 }}>
                  📦 Store everything in local storage
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <TextField
                  fullWidth
                  value={newWorkspaceName}
                  onChange={(e) => setNewWorkspaceName(e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, createWorkspace)}
                  placeholder="Enter workspace name (optional)"
                  variant="outlined"
                />
                <Button
                  fullWidth
                  variant="contained"
                  color="primary"
                  onClick={createWorkspace}
                  sx={{ py: 1.5 }}
                >
                  Create Workspace
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Existing Workspace Cards */}
        {workspaces.map((workspace) => {
          const cardCount = getWorkspaceCardCount(workspace.id)
          const lastUpdated = new Date(workspace.lastUpdated)
          const createdAt = new Date(workspace.createdAt)

          return (
            <Grid item xs={12} sm={6} lg={4} key={workspace.id}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    boxShadow: 4,
                  },
                }}
              >
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Box sx={{ flexGrow: 1 }}>
                      {editingId === workspace.id ? (
                        <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
                          <TextField
                            value={editingName}
                            onChange={(e) => setEditingName(e.target.value)}
                            onKeyDown={(e) => handleKeyDown(e, () => handleSaveName(workspace))}
                            autoFocus
                            size="small"
                            fullWidth
                          />
                          <Button
                            variant="contained"
                            color="success"
                            onClick={() => handleSaveName(workspace)}
                            sx={{ minWidth: 40, px: 2 }}
                          >
                            ✓
                          </Button>
                          <Button
                            variant="contained"
                            color="error"
                            onClick={handleCancelEdit}
                            sx={{ minWidth: 40, px: 2 }}
                          >
                            ✕
                          </Button>
                        </Box>
                      ) : (
                        <>
                          <Typography variant="h6" component="h3" sx={{ mb: 1, wordBreak: 'break-word' }}>
                            {workspace.name}
                          </Typography>
                          <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 600 }}>
                            {cardCount} cards
                          </Typography>
                        </>
                      )}
                    </Box>
                    {editingId !== workspace.id && (
                      <IconButton
                        onClick={() => handleEditClick(workspace)}
                        title="Edit workspace name"
                        size="small"
                      >
                        ✏️
                      </IconButton>
                    )}
                  </Box>

                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        📅 Created:
                      </Typography>
                      <Typography variant="body2" sx={{ fontSize: '0.9rem' }}>
                        {createdAt.toLocaleDateString()}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        🕒 Last Updated:
                      </Typography>
                      <Typography variant="body2" sx={{ fontSize: '0.9rem' }}>
                        {lastUpdated.toLocaleDateString()} {lastUpdated.toLocaleTimeString()}
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>

                <CardActions sx={{ p: 2, pt: 0, gap: 2 }}>
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={() => onSelectWorkspace(workspace)}
                    sx={{ flexGrow: 1 }}
                  >
                    Load Workspace
                  </Button>
                  <Button
                    variant="contained"
                    color="error"
                    onClick={() => openDeleteDialog(workspace.id)}
                    title="Delete workspace and all its cards"
                  >
                    🗑️
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          )
        })}
      </Grid>

      {/* Footer */}
      <Box sx={{ textAlign: 'center', py: 4, color: 'text.secondary' }}>
        <Typography variant="body1">
          💡 Tip: Each workspace stores its cards independently in your browser's local storage. Deleting a workspace will permanently remove all its cards.
        </Typography>
      </Box>

      {/* Delete Workspace Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={closeDeleteDialog}
      >
        <DialogTitle>⚠️ Delete Workspace</DialogTitle>
        <DialogContent>
          <DialogContentText>
            WARNING: This will permanently delete this workspace and ALL its cards from local storage.
          </DialogContentText>
          <DialogContentText sx={{ mt: 2, fontWeight: 600 }}>
            This action cannot be undone. Are you sure you want to continue?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={closeDeleteDialog} color="inherit">
            Cancel
          </Button>
          <Button onClick={confirmDeleteWorkspace} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete All Workspaces Dialog */}
      <Dialog
        open={deleteAllDialogOpen}
        onClose={closeDeleteAllDialog}
      >
        <DialogTitle>⚠️ Delete All Workspaces</DialogTitle>
        <DialogContent>
          <DialogContentText>
            DANGER: This will permanently delete ALL workspaces and ALL their cards from local storage.
          </DialogContentText>
          <DialogContentText sx={{ mt: 2, fontWeight: 600 }}>
            This action cannot be undone. Are you absolutely sure?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={closeDeleteAllDialog} color="inherit">
            Cancel
          </Button>
          <Button onClick={confirmDeleteAllWorkspaces} color="error" variant="contained">
            Delete All
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  )
}

export default WorkspacesPage
