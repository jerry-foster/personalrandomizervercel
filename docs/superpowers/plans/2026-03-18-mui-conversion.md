# Card Shuffler MUI Conversion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Convert Card Shuffler React app to Material-UI while preserving purple gradient brand identity and all functionality.

**Architecture:** Incremental migration - install dependencies, create theme, convert WorkspacesPage, test and commit, then convert App.jsx. Replace custom CSS with MUI components and theme system, swap alerts/confirms for Snackbar/Dialog. Keep all business logic unchanged.

**Tech Stack:** React 18, MUI 5.15+, Emotion, Vite

---

## File Structure Plan

### New Files
- `src/theme.js` - MUI theme configuration with purple gradient customization

### Modified Files
- `package.json` - Add MUI dependencies
- `src/WorkspacesPage.jsx` - Replace divs/CSS with MUI Card, Button, TextField, Dialog
- `src/App.jsx` - Replace divs/CSS with MUI components, add ThemeProvider
- `src/WorkspacesPage.css` - Delete after conversion
- `src/App.css` - Delete after conversion

### Unchanged Files
- `src/index.css` - Keep for global styles and CSS variables
- `README.md` - No changes needed

---

## Task 1: Install MUI Dependencies

**Files:**
- Modify: `package.json`

- [ ] **Step 1: Install MUI packages**

Run:
```bash
npm install @mui/material@^5.15.0 @mui/icons-material@^5.15.0 @emotion/react@^11.11.0 @emotion/styled@^11.11.0
```

Expected: Dependencies added to package.json, node_modules updated

- [ ] **Step 2: Verify installation**

Run:
```bash
npm list @mui/material @mui/icons-material @emotion/react @emotion/styled
```

Expected: All packages show version ^5.15.0 or ^11.11.0 respectively

- [ ] **Step 3: Commit dependency changes**

```bash
git add package.json package-lock.json
git commit -m "feat: add Material-UI dependencies"
```

---

## Task 2: Create MUI Theme Configuration

**Files:**
- Create: `src/theme.js`

- [ ] **Step 1: Create theme file with getTheme function**

Create `src/theme.js`:
```javascript
import { createTheme } from '@mui/material/styles';

const getTheme = (mode) => createTheme({
  palette: {
    mode,
    primary: {
      main: '#667eea',
      light: '#8b9eff',
      dark: '#5568d3',
    },
    secondary: {
      main: '#764ba2',
      light: '#9b6ec9',
      dark: '#5d3a7a',
    },
    error: {
      main: '#f56565',
      light: '#fc8181',
      dark: '#e53e3e',
    },
  },
  typography: {
    fontFamily: 'inherit',
    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          padding: '12px 24px',
          fontSize: '1rem',
          fontWeight: 600,
          boxShadow: 'none',
          transition: 'all 0.3s ease',
          '&:hover': {
            boxShadow: '0 5px 15px rgba(102, 126, 234, 0.4)',
            transform: 'translateY(-2px)',
          },
        },
        contained: {
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          '&:hover': {
            background: 'linear-gradient(135deg, #5568d3 0%, #5d3a7a 100%)',
          },
          '&.Mui-disabled': {
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            opacity: 0.5,
          },
        },
        outlined: {
          borderWidth: 2,
          '&:hover': {
            borderWidth: 2,
          },
        },
      },
      variants: [
        {
          props: { color: 'error', variant: 'contained' },
          style: {
            background: 'linear-gradient(135deg, #f56565 0%, #e53e3e 100%)',
            '&:hover': {
              background: 'linear-gradient(135deg, #e53e3e 0%, #c53030 100%)',
              boxShadow: '0 5px 15px rgba(245, 101, 101, 0.4)',
            },
          },
        },
        {
          props: { color: 'secondary', variant: 'contained' },
          style: {
            background: 'linear-gradient(135deg, #718096 0%, #4a5568 100%)',
            '&:hover': {
              background: 'linear-gradient(135deg, #4a5568 0%, #2d3748 100%)',
              boxShadow: '0 5px 15px rgba(113, 128, 150, 0.4)',
            },
          },
        },
        {
          props: { color: 'success', variant: 'contained' },
          style: {
            background: 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)',
            '&:hover': {
              background: 'linear-gradient(135deg, #38a169 0%, #2f8a5d 100%)',
              boxShadow: '0 5px 15px rgba(72, 187, 120, 0.4)',
            },
          },
        },
      ],
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 24,
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
          transition: 'all 0.3s ease',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 10,
            '&.Mui-focused fieldset': {
              borderColor: '#667eea',
              borderWidth: 2,
            },
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          transition: 'all 0.3s ease',
        },
      },
    },
  },
});

export default getTheme;
```

- [ ] **Step 2: Verify theme file has no syntax errors**

Run:
```bash
npm run dev
```

Expected: Dev server starts without errors (even though theme isn't used yet)

- [ ] **Step 3: Commit theme configuration**

```bash
git add src/theme.js
git commit -m "feat: add MUI theme with purple gradient customization"
```

---

## Task 3: Convert WorkspacesPage to MUI - Structure & Imports

**Files:**
- Modify: `src/WorkspacesPage.jsx:1-8`

- [ ] **Step 1: Update imports to include MUI components**

Replace the imports section in `src/WorkspacesPage.jsx`:
```javascript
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
```

- [ ] **Step 2: Save and verify no import errors**

Run:
```bash
npm run dev
```

Expected: No import errors in console

- [ ] **Step 3: Commit imports update**

```bash
git add src/WorkspacesPage.jsx
git commit -m "feat(workspaces): add MUI component imports"
```

---

## Task 4: Convert WorkspacesPage - Header Section

**Files:**
- Modify: `src/WorkspacesPage.jsx:109-121`

- [ ] **Step 1: Replace header with MUI components**

Replace the header section (lines 109-121) with:
```javascript
      <Box component="header" sx={{ textAlign: 'center', mb: 6, pt: 5 }}>
        <Box sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 2.5,
          mb: 1.25,
          position: 'relative'
        }}>
          <Typography variant="h3" component="h1" sx={{ color: 'white', fontWeight: 700 }}>
            🎴 Card Shuffler Workspaces
          </Typography>
          <IconButton
            onClick={toggleDarkMode}
            sx={{
              position: 'absolute',
              right: 0,
              bgcolor: 'background.paper',
              border: 2,
              borderColor: 'divider',
              borderRadius: '50px',
              width: 60,
              height: 32,
              '&:hover': {
                transform: 'scale(1.05)',
                borderColor: 'primary.main',
              },
            }}
            title="Toggle dark mode"
          >
            <Box sx={{
              position: 'absolute',
              left: 6,
              opacity: darkMode ? 0 : 1,
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              ☀️
            </Box>
            <Box sx={{
              position: 'absolute',
              right: 6,
              opacity: darkMode ? 1 : 0,
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              🌙
            </Box>
          </IconButton>
        </Box>
        <Typography variant="subtitle1" sx={{
          color: '#e2e8f0',
          maxWidth: 800,
          mx: 'auto',
          fontWeight: 400,
        }}>
          Organize your card decks into separate workspaces. Each workspace maintains its own collection of cards in local storage.
        </Typography>
      </Box>
```

- [ ] **Step 2: Test header renders correctly**

Run `npm run dev` and navigate to workspaces page.

Expected: Header displays with title, subtitle, and dark mode toggle button

- [ ] **Step 3: Test dark mode toggle**

Expected: Clicking toggle switches between sun and moon emoji with smooth transition

- [ ] **Step 4: Commit header conversion**

```bash
git add src/WorkspacesPage.jsx
git commit -m "feat(workspaces): convert header to MUI components"
```

---

## Task 5: Convert WorkspacesPage - Info Card & Actions

**Files:**
- Modify: `src/WorkspacesPage.jsx:123-145`

- [ ] **Step 1: Replace info card section with MUI Paper**

Replace lines 123-145 with:
```javascript
      <Paper sx={{
        borderRadius: 4,
        p: 4,
        mb: 4.5,
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
      }}>
        {workspaces.length === 0 ? (
          <Alert severity="info" sx={{
            '& .MuiAlert-message': {
              width: '100%'
            }
          }}>
            <Typography variant="body1" sx={{ mb: 1 }}>
              <strong>Getting Started:</strong> Create your first workspace below to start organizing card decks. A workspace saves your uploaded images and text cards in your browser's local storage.
            </Typography>
            <Typography variant="body1">
              Each workspace is independent, allowing you to maintain separate card collections for different games or purposes.
            </Typography>
          </Alert>
        ) : (
          <Alert severity="success" icon={false} sx={{ bgcolor: 'transparent', p: 0 }}>
            <Typography variant="body1">
              📊 Found <strong>{workspaces.length}</strong> workspace(s) with <strong>{workspaces.reduce((sum, w) => sum + getWorkspaceCardCount(w.id), 0)}</strong> total cards
            </Typography>
          </Alert>
        )}

        {workspaces.length > 0 && (
          <Box sx={{ display: 'flex', gap: 2, mt: 3, flexWrap: 'wrap' }}>
            <Button
              onClick={deleteAllWorkspaces}
              variant="contained"
              color="error"
            >
              🗑️ Delete All Workspaces
            </Button>
            <Button
              onClick={loadWorkspaces}
              variant="contained"
              color="secondary"
            >
              🔄 Refresh
            </Button>
          </Box>
        )}
      </Paper>
```

- [ ] **Step 2: Test info card displays correctly**

Run `npm run dev` and check:
- Empty state shows info alert
- With workspaces, shows count and action buttons

Expected: Info card renders with correct styling and buttons

- [ ] **Step 3: Test delete all and refresh buttons**

Expected: Buttons trigger correct handlers

- [ ] **Step 4: Commit info card conversion**

```bash
git add src/WorkspacesPage.jsx
git commit -m "feat(workspaces): convert info card and actions to MUI"
```

---

## Task 6: Convert WorkspacesPage - Create Workspace Card

**Files:**
- Modify: `src/WorkspacesPage.jsx:147-177`

- [ ] **Step 1: Replace create workspace card with MUI Card**

Replace lines 147-177 with:
```javascript
        {/* Create New Workspace Card */}
        <Grid item xs={12} sm={6} md={4}>
          <Card sx={{
            border: '3px dashed',
            borderColor: 'primary.main',
            background: (theme) => theme.palette.mode === 'dark'
              ? 'linear-gradient(135deg, rgba(102, 126, 234, 0.15) 0%, rgba(118, 75, 162, 0.15) 100%)'
              : 'linear-gradient(135deg, rgba(102, 126, 234, 0.15) 0%, rgba(118, 75, 162, 0.15) 100%)',
            '&:hover': {
              background: (theme) => theme.palette.mode === 'dark'
                ? 'linear-gradient(135deg, rgba(102, 126, 234, 0.25) 0%, rgba(118, 75, 162, 0.25) 100%)'
                : 'linear-gradient(135deg, rgba(102, 126, 234, 0.25) 0%, rgba(118, 75, 162, 0.25) 100%)',
            },
          }}>
            <CardContent sx={{ p: 4.5, display: 'flex', flexDirection: 'column', gap: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, justifyContent: 'center' }}>
                <Typography variant="h4" sx={{ color: 'primary.main', fontSize: '2rem' }}>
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
                  onClick={createWorkspace}
                  variant="contained"
                  fullWidth
                >
                  Create Workspace
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
```

- [ ] **Step 2: Test create workspace card renders**

Run `npm run dev` and check:
- Dashed border appears
- Purple gradient background
- Form inputs work

Expected: Card displays with proper styling and interactive elements work

- [ ] **Step 3: Test creating workspace**

Try creating workspace with and without custom name.

Expected: Workspaces created successfully

- [ ] **Step 4: Test Enter key submission**

Type name and press Enter.

Expected: Workspace created

- [ ] **Step 5: Commit create card conversion**

```bash
git add src/WorkspacesPage.jsx
git commit -m "feat(workspaces): convert create workspace card to MUI"
```

---

## Task 7: Convert WorkspacesPage - Add Dialog for Delete Confirmation

**Files:**
- Modify: `src/WorkspacesPage.jsx:7-9` (state)
- Modify: `src/WorkspacesPage.jsx:52-61` (deleteWorkspace function)
- Modify: `src/WorkspacesPage.jsx:63-74` (deleteAllWorkspaces function)

- [ ] **Step 1: Add state for dialogs**

After line 8 (editingName state), add:
```javascript
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [deleteAllDialogOpen, setDeleteAllDialogOpen] = useState(false)
  const [workspaceToDelete, setWorkspaceToDelete] = useState(null)
```

- [ ] **Step 2: Update deleteWorkspace function**

Replace deleteWorkspace function (lines 52-61):
```javascript
  const deleteWorkspace = (workspaceId) => {
    setWorkspaceToDelete(workspaceId)
    setDeleteDialogOpen(true)
  }

  const confirmDeleteWorkspace = () => {
    if (workspaceToDelete) {
      // Remove workspace from list
      const updatedWorkspaces = workspaces.filter(w => w.id !== workspaceToDelete)
      saveWorkspaces(updatedWorkspaces)

      // Remove associated cards from localStorage
      localStorage.removeItem(`shufflerCards-${workspaceToDelete}`)
    }
    setDeleteDialogOpen(false)
    setWorkspaceToDelete(null)
  }
```

- [ ] **Step 3: Update deleteAllWorkspaces function**

Replace deleteAllWorkspaces function (lines 63-74):
```javascript
  const deleteAllWorkspaces = () => {
    setDeleteAllDialogOpen(true)
  }

  const confirmDeleteAllWorkspaces = () => {
    // Remove all workspace cards
    workspaces.forEach(workspace => {
      localStorage.removeItem(`shufflerCards-${workspace.id}`)
    })

    // Clear workspace list
    localStorage.removeItem('shufflerWorkspaces')
    setWorkspaces([])
    setDeleteAllDialogOpen(false)
  }
```

- [ ] **Step 4: Verify functions update correctly**

Run `npm run dev`.

Expected: No errors, but dialogs not rendered yet

- [ ] **Step 5: Commit dialog state and handlers**

```bash
git add src/WorkspacesPage.jsx
git commit -m "feat(workspaces): add dialog state and handlers for delete actions"
```

---

## Task 8: Convert WorkspacesPage - Render Delete Dialogs

**Files:**
- Modify: `src/WorkspacesPage.jsx` (before closing `</div>`)

- [ ] **Step 1: Add delete confirmation dialogs before closing container div**

Before the closing `</div>` of workspaces-container (around line 264), add:
```javascript

      {/* Delete Single Workspace Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
      >
        <DialogTitle>Delete Workspace?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            ⚠️ WARNING: This will permanently delete this workspace and ALL its cards from local storage.
            <br /><br />
            This action cannot be undone. Are you sure you want to continue?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>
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
        onClose={() => setDeleteAllDialogOpen(false)}
      >
        <DialogTitle>Delete All Workspaces?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            ⚠️ DANGER: This will permanently delete ALL workspaces and ALL their cards from local storage.
            <br /><br />
            This action cannot be undone. Are you absolutely sure?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteAllDialogOpen(false)}>
            Cancel
          </Button>
          <Button onClick={confirmDeleteAllWorkspaces} color="error" variant="contained">
            Delete All
          </Button>
        </DialogActions>
      </Dialog>
```

- [ ] **Step 2: Test delete dialogs appear**

Run `npm run dev` and try deleting a workspace.

Expected: Dialog appears instead of browser confirm

- [ ] **Step 3: Test cancel button**

Expected: Dialog closes, workspace not deleted

- [ ] **Step 4: Test delete button**

Expected: Workspace deleted successfully

- [ ] **Step 5: Test delete all dialog**

Expected: Similar behavior for delete all action

- [ ] **Step 6: Commit dialog rendering**

```bash
git add src/WorkspacesPage.jsx
git commit -m "feat(workspaces): add MUI dialog components for delete confirmation"
```

---

## Task 9: Convert WorkspacesPage - Existing Workspace Cards

**Files:**
- Modify: `src/WorkspacesPage.jsx:180-259`

- [ ] **Step 1: Replace workspace cards with MUI Card components**

Replace lines 180-259 with:
```javascript
        {/* Existing Workspace Cards */}
        {workspaces.map((workspace) => {
          const cardCount = getWorkspaceCardCount(workspace.id)
          const lastUpdated = new Date(workspace.lastUpdated)
          const createdAt = new Date(workspace.createdAt)

          return (
            <Grid item xs={12} sm={6} md={4} key={workspace.id}>
              <Card sx={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                '&:hover': {
                  borderColor: 'primary.main',
                },
              }}>
                <CardContent sx={{
                  p: 3,
                  borderBottom: 2,
                  borderColor: 'divider',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                }}>
                  <Box sx={{ flex: 1 }}>
                    {editingId === workspace.id ? (
                      <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
                        <TextField
                          fullWidth
                          value={editingName}
                          onChange={(e) => setEditingName(e.target.value)}
                          onKeyDown={(e) => handleKeyDown(e, () => handleSaveName(workspace))}
                          autoFocus
                          size="small"
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              '&.Mui-focused fieldset': {
                                borderColor: 'primary.main',
                              },
                            },
                          }}
                        />
                        <Button
                          onClick={() => handleSaveName(workspace)}
                          variant="contained"
                          color="success"
                          size="small"
                          sx={{ minWidth: 40, px: 1 }}
                        >
                          ✓
                        </Button>
                        <Button
                          onClick={handleCancelEdit}
                          variant="contained"
                          color="error"
                          size="small"
                          sx={{ minWidth: 40, px: 1 }}
                        >
                          ✕
                        </Button>
                      </Box>
                    ) : (
                      <>
                        <Typography variant="h6" component="h3" sx={{ mb: 1, wordBreak: 'break-word' }}>
                          {workspace.name}
                        </Typography>
                        <Typography variant="body2" sx={{
                          color: 'primary.main',
                          fontWeight: 600
                        }}>
                          {cardCount} cards
                        </Typography>
                      </>
                    )}
                  </Box>
                  {editingId !== workspace.id && (
                    <IconButton
                      onClick={() => handleEditClick(workspace)}
                      size="small"
                      sx={{
                        transition: 'background 0.3s ease',
                        '&:hover': { bgcolor: 'action.hover' },
                      }}
                      title="Edit workspace name"
                    >
                      ✏️
                    </IconButton>
                  )}
                </CardContent>

                <CardContent sx={{ p: 3, flex: 1 }}>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="body2" sx={{ fontWeight: 500, color: 'text.secondary' }}>
                        📅 Created:
                      </Typography>
                      <Typography variant="body2">
                        {createdAt.toLocaleDateString()}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="body2" sx={{ fontWeight: 500, color: 'text.secondary' }}>
                        🕒 Last Updated:
                      </Typography>
                      <Typography variant="body2">
                        {lastUpdated.toLocaleDateString()} {lastUpdated.toLocaleTimeString()}
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>

                <CardActions sx={{
                  p: 3,
                  borderTop: 2,
                  borderColor: 'divider',
                  gap: 2,
                }}>
                  <Button
                    onClick={() => onSelectWorkspace(workspace)}
                    variant="contained"
                    fullWidth
                    sx={{ flex: 1 }}
                  >
                    Load Workspace
                  </Button>
                  <Button
                    onClick={() => deleteWorkspace(workspace.id)}
                    variant="contained"
                    color="error"
                    sx={{ px: 2.5 }}
                    title="Delete workspace and all its cards"
                  >
                    🗑️
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          )
        })}
```

- [ ] **Step 2: Test workspace cards render**

Run `npm run dev` and check workspace cards display.

Expected: Cards show with proper layout, edit button, dates, and actions

- [ ] **Step 3: Test edit workspace name**

Click edit button, change name, save.

Expected: Name updates successfully

- [ ] **Step 4: Test edit with Enter key**

Edit name and press Enter.

Expected: Name saves

- [ ] **Step 5: Test cancel edit**

Click edit, then cancel.

Expected: Edit canceled, name unchanged

- [ ] **Step 6: Test load workspace button**

Expected: Navigates to shuffler

- [ ] **Step 7: Commit workspace cards conversion**

```bash
git add src/WorkspacesPage.jsx
git commit -m "feat(workspaces): convert workspace cards to MUI components"
```

---

## Task 10: Convert WorkspacesPage - Complete Grid Layout & Footer

**Files:**
- Modify: `src/WorkspacesPage.jsx:109-264` (wrap in Container and Grid)
- Modify: `src/WorkspacesPage.jsx:261-263` (footer)

- [ ] **Step 1: Replace main container div with MUI Container**

Replace the outer `<div className="workspaces-container">` (line 109) with:
```javascript
    <Container maxWidth="xl" sx={{ py: 5, minHeight: '100vh' }}>
```

- [ ] **Step 2: Replace workspaces-grid div with MUI Grid**

Replace `<div className="workspaces-grid">` (around line 147) with:
```javascript
      <Grid container spacing={4} sx={{ mb: 6 }}>
```

And replace the closing `</div>` for the grid with:
```javascript
      </Grid>
```

- [ ] **Step 3: Replace footer with MUI Box and Typography**

Replace footer section (lines 261-263) with:
```javascript
      <Box component="footer" sx={{ textAlign: 'center', py: 4, color: 'text.secondary' }}>
        <Typography variant="body2">
          💡 Tip: Each workspace stores its cards independently in your browser's local storage. Deleting a workspace will permanently remove all its cards.
        </Typography>
      </Box>
```

- [ ] **Step 4: Test responsive grid layout**

Run `npm run dev` and resize browser window.

Expected: Grid adapts to screen size (1 column mobile, 2 tablet, 3 desktop)

- [ ] **Step 5: Test footer displays**

Expected: Footer shows at bottom with proper styling

- [ ] **Step 6: Commit grid and footer conversion**

```bash
git add src/WorkspacesPage.jsx
git commit -m "feat(workspaces): convert grid layout and footer to MUI"
```

---

## Task 11: WorkspacesPage - Remove CSS and Dark Mode Body Class Logic

**Files:**
- Modify: `src/WorkspacesPage.jsx:10-17` (remove dark mode useEffect)
- Delete: `src/WorkspacesPage.css`

- [ ] **Step 1: Remove dark mode body class useEffect**

Delete lines 10-17:
```javascript
  // DELETE THIS:
  // Apply dark mode on mount
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode')
    } else {
      document.body.classList.remove('dark-mode')
    }
  }, [darkMode])
```

- [ ] **Step 2: Remove WorkspacesPage.css import**

Remove the import line:
```javascript
// DELETE THIS:
import './WorkspacesPage.css'
```

- [ ] **Step 3: Delete WorkspacesPage.css file**

Run:
```bash
rm src/WorkspacesPage.css
```

Expected: File deleted

- [ ] **Step 4: Test WorkspacesPage still renders correctly**

Run `npm run dev` and check all functionality works.

Expected: Page renders with MUI styling, no CSS errors

- [ ] **Step 5: Commit CSS removal**

```bash
git add src/WorkspacesPage.jsx src/WorkspacesPage.css
git commit -m "feat(workspaces): remove custom CSS, fully MUI-based"
```

---

## Task 12: Manual Testing - WorkspacesPage

**Files:**
- Test: `src/WorkspacesPage.jsx`

- [ ] **Step 1: Test workspace creation**

Run `npm run dev`, navigate to workspaces page.

Tests:
- [ ] Create workspace with custom name
- [ ] Create workspace with auto-generated name
- [ ] Verify workspace appears in grid

Expected: Workspaces created successfully

- [ ] **Step 2: Test workspace editing**

Tests:
- [ ] Click edit button on workspace
- [ ] Change name and save
- [ ] Verify name updates
- [ ] Edit name with Enter key
- [ ] Cancel edit and verify no changes

Expected: Edit functionality works perfectly

- [ ] **Step 3: Test workspace deletion**

Tests:
- [ ] Click delete button on workspace
- [ ] Verify dialog appears
- [ ] Cancel dialog
- [ ] Delete workspace and verify removal

Expected: Delete with confirmation dialog works

- [ ] **Step 4: Test delete all workspaces**

Tests:
- [ ] Click "Delete All Workspaces"
- [ ] Verify dialog appears
- [ ] Cancel dialog
- [ ] Delete all and verify all removed

Expected: Delete all works correctly

- [ ] **Step 5: Test dark mode toggle**

Tests:
- [ ] Toggle dark mode on/off
- [ ] Verify theme changes
- [ ] Refresh page and verify persistence

Expected: Dark mode switches and persists (though will use old body class method until App.jsx conversion)

- [ ] **Step 6: Test responsive layout**

Tests:
- [ ] Resize to mobile viewport
- [ ] Verify 1-column grid
- [ ] Resize to tablet
- [ ] Verify 2-column grid
- [ ] Resize to desktop
- [ ] Verify 3-column grid

Expected: Responsive grid works correctly

- [ ] **Step 7: Test keyboard navigation**

Tests:
- [ ] Tab through buttons and inputs
- [ ] Verify focus indicators visible
- [ ] Use Enter key to submit forms

Expected: Keyboard navigation functional

- [ ] **Step 8: Check browser console**

Expected: No errors or warnings

- [ ] **Step 9: Commit test results**

```bash
git commit --allow-empty -m "test(workspaces): manual testing passed for MUI conversion"
```

---

## Task 13: Convert App.jsx - Add ThemeProvider and Imports

**Files:**
- Modify: `src/App.jsx:1-3`
- Modify: `src/App.jsx:5-265` (wrap in ThemeProvider)

- [ ] **Step 1: Update imports**

Replace imports section (lines 1-3):
```javascript
import { useState, useEffect, useMemo } from 'react'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import {
  Box,
  Container,
  Paper,
  Typography,
  Button,
  TextField,
  IconButton,
  Card,
  CardContent,
  Grid,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Snackbar,
} from '@mui/material'
import getTheme from './theme'
import WorkspacesPage from './WorkspacesPage'
import './App.css'
```

- [ ] **Step 2: Update dark mode logic to use theme**

Replace the dark mode useEffect (lines 14-21) with:
```javascript
  // Remove body class manipulation, just persist to localStorage
  useEffect(() => {
    localStorage.setItem('darkMode', darkMode)
  }, [darkMode])

  // Create theme based on dark mode
  const theme = useMemo(() => getTheme(darkMode ? 'dark' : 'light'), [darkMode])
```

- [ ] **Step 3: Wrap return statement with ThemeProvider**

Replace the return statement (line 265) with:
```javascript
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {!currentWorkspace ? (
        <WorkspacesPage onSelectWorkspace={handleSelectWorkspace} darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      ) : (
        // ... rest of App JSX will be converted in next tasks
        <div className="app">
          {/* TEMPORARY: keeping old JSX until full conversion */}
          <header className="header">
```

And add closing `</ThemeProvider>` before the final closing parenthesis.

- [ ] **Step 4: Test ThemeProvider renders**

Run `npm run dev` and navigate through app.

Expected: No errors, theme applied to WorkspacesPage, App still uses old CSS

- [ ] **Step 5: Commit ThemeProvider setup**

```bash
git add src/App.jsx
git commit -m "feat(app): add ThemeProvider and MUI imports"
```

---

## Task 14: Convert App.jsx - Header Section

**Files:**
- Modify: `src/App.jsx:266-281`

- [ ] **Step 1: Replace header with MUI components**

Replace header section (lines 266-281) with:
```javascript
        <Paper sx={{
          borderRadius: 6,
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
          p: 5,
          minHeight: '80vh',
        }}>
          <Box component="header" sx={{
            textAlign: 'center',
            mb: 6,
            pb: 5,
            borderBottom: 2,
            borderColor: 'divider',
          }}>
            <Box sx={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 2.5,
            }}>
              <Button
                onClick={handleBackToWorkspaces}
                variant="contained"
                sx={{
                  position: 'absolute',
                  left: 0,
                  background: 'linear-gradient(135deg, #667eea 0%, #5568d3 100%)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #5568d3 0%, #4451b8 100%)',
                    transform: 'translateX(-3px)',
                  },
                }}
                title="Back to Workspaces"
              >
                ← Workspaces
              </Button>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h2" component="h1" sx={{ fontSize: '3rem', mb: 1.25 }}>
                  🎴 Card Shuffler
                </Typography>
                <Typography variant="subtitle1" sx={{ fontSize: '1.1rem' }}>
                  Workspace: {currentWorkspace.name}
                </Typography>
              </Box>
              <IconButton
                onClick={toggleDarkMode}
                sx={{
                  position: 'absolute',
                  right: 0,
                  bgcolor: 'action.hover',
                  border: 2,
                  borderColor: 'divider',
                  borderRadius: '50px',
                  width: 60,
                  height: 32,
                  '&:hover': {
                    transform: 'scale(1.05)',
                    borderColor: 'primary.main',
                  },
                }}
                title="Toggle dark mode"
              >
                <Box sx={{
                  position: 'absolute',
                  left: 6,
                  opacity: darkMode ? 0 : 1,
                  transition: 'all 0.3s ease',
                }}>
                  ☀️
                </Box>
                <Box sx={{
                  position: 'absolute',
                  right: 6,
                  opacity: darkMode ? 1 : 0,
                  transition: 'all 0.3s ease',
                }}>
                  🌙
                </Box>
              </IconButton>
            </Box>
          </Box>
```

- [ ] **Step 2: Test header renders**

Run `npm run dev`, navigate to a workspace.

Expected: Header displays with back button, title, and dark mode toggle

- [ ] **Step 3: Test back button**

Expected: Returns to workspaces page

- [ ] **Step 4: Test dark mode toggle**

Expected: Theme switches correctly

- [ ] **Step 5: Commit header conversion**

```bash
git add src/App.jsx
git commit -m "feat(app): convert header to MUI components"
```

---

## Task 15: Convert App.jsx - Upload Section

**Files:**
- Modify: `src/App.jsx:284-317`

- [ ] **Step 1: Replace upload section with MUI components**

Replace upload section (lines 284-317) with:
```javascript
          <Box component="section" sx={{ mb: 6 }}>
            <Typography variant="h5" sx={{ fontSize: '1.5rem', mb: 3 }}>
              Add Cards to Your Deck
            </Typography>

            <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
              <Box sx={{ flex: 1, minWidth: 250 }}>
                <Button
                  component="label"
                  variant="contained"
                  fullWidth
                  sx={{
                    p: 2,
                    fontSize: '1rem',
                  }}
                >
                  📷 Upload Images
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                    style={{ display: 'none' }}
                  />
                </Button>
              </Box>

              <Box sx={{ flex: 1, minWidth: 250, display: 'flex', gap: 2 }}>
                <TextField
                  fullWidth
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Enter card text..."
                  variant="outlined"
                />
                <Button
                  onClick={handleAddText}
                  variant="contained"
                  color="success"
                  sx={{ whiteSpace: 'nowrap' }}
                >
                  ➕ Add Text Card
                </Button>
              </Box>
            </Box>
          </Box>
```

- [ ] **Step 2: Test upload section renders**

Run `npm run dev` and check upload controls.

Expected: Upload button and text input display correctly

- [ ] **Step 3: Test image upload**

Click upload button, select images.

Expected: Images added to deck

- [ ] **Step 4: Test text card addition**

Type text and click button.

Expected: Text card added

- [ ] **Step 5: Test Enter key for text card**

Type text and press Enter.

Expected: Text card added

- [ ] **Step 6: Commit upload section**

```bash
git add src/App.jsx
git commit -m "feat(app): convert upload section to MUI components"
```

---

## Task 16: Convert App.jsx - Add Snackbar and Dialog State

**Files:**
- Modify: `src/App.jsx` (after line 47, add state)
- Modify: `src/App.jsx:177-181` (shuffleDeck validation)
- Modify: `src/App.jsx:205-216` (drawCards validation)
- Modify: `src/App.jsx:241-250` (clearAll function)

- [ ] **Step 1: Add snackbar and dialog state**

After line 47 (after drawnCards state), add:
```javascript
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'info' })
  const [deleteAllDialogOpen, setDeleteAllDialogOpen] = useState(false)
```

- [ ] **Step 2: Update shuffleDeck validation to use Snackbar**

Replace lines 177-181 with:
```javascript
  const shuffleDeck = async () => {
    if (selectedCards.size < 2) {
      setSnackbar({
        open: true,
        message: 'You need at least 2 cards selected to shuffle!',
        severity: 'error'
      })
      return
    }
```

- [ ] **Step 3: Update drawCards validation to use Snackbar**

Replace validation in drawCards (lines 205-216) with:
```javascript
  const drawCards = async () => {
    const quantity = parseInt(drawQuantity, 10)

    if (isNaN(quantity) || quantity < 1) {
      setSnackbar({
        open: true,
        message: 'Please enter a valid number of cards to draw!',
        severity: 'error'
      })
      return
    }

    if (quantity > cards.length) {
      setSnackbar({
        open: true,
        message: `You only have ${cards.length} cards in your deck!`,
        severity: 'error'
      })
      return
    }
```

- [ ] **Step 4: Update clearAll to use Dialog**

Replace clearAll function (lines 241-250) with:
```javascript
  const clearAll = () => {
    if (cards.length > 0) {
      setDeleteAllDialogOpen(true)
    }
  }

  const confirmClearAll = () => {
    setCards([])
    setSelectedCards(new Set())
    setShuffledOrder([])
    if (currentWorkspace) {
      localStorage.removeItem(`shufflerCards-${currentWorkspace.id}`)
    }
    setDeleteAllDialogOpen(false)
  }
```

- [ ] **Step 5: Commit snackbar and dialog setup**

```bash
git add src/App.jsx
git commit -m "feat(app): add Snackbar and Dialog for user feedback"
```

---

## Task 17: Convert App.jsx - Section Header with Action Buttons

**Files:**
- Modify: `src/App.jsx:320-360`

- [ ] **Step 1: Replace section header with MUI components**

Replace section header (lines 320-360) with:
```javascript
          <Box component="section" sx={{ mt: 6 }}>
            <Box sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mb: 4.5,
              flexWrap: 'wrap',
              gap: 3,
            }}>
              <Typography variant="h5" sx={{ fontSize: '1.5rem' }}>
                Your Deck (<Box component="span" sx={{ color: 'primary.main', fontWeight: 'bold' }}>{cards.length}</Box> cards)
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                {mode === 'select' ? (
                  <>
                    <Button
                      onClick={shuffleDeck}
                      variant="contained"
                      disabled={isShuffling || selectedCards.size < 2}
                    >
                      {isShuffling ? '🔄 Shuffling...' : `🔀 Shuffle Selected (${selectedCards.size}) 7x`}
                    </Button>
                    <Button
                      onClick={() => setMode('draw')}
                      variant="contained"
                      color="secondary"
                      disabled={cards.length === 0}
                    >
                      🎲 Switch to Draw Mode
                    </Button>
                  </>
                ) : (
                  <Button
                    onClick={() => setMode('select')}
                    variant="contained"
                    color="secondary"
                  >
                    ← Back to Select Mode
                  </Button>
                )}
                <Button
                  onClick={clearAll}
                  variant="contained"
                  color="error"
                  disabled={cards.length === 0}
                  title="Permanently delete all cards from local storage"
                >
                  🗑️ Delete All Cards
                </Button>
              </Box>
            </Box>
```

- [ ] **Step 2: Test action buttons render**

Run `npm run dev` and check buttons.

Expected: All buttons display with correct styling

- [ ] **Step 3: Test shuffle button**

Select cards and click shuffle.

Expected: Shuffle animation plays (validation shows snackbar if <2 cards)

- [ ] **Step 4: Test mode switching**

Expected: Switch between select and draw mode works

- [ ] **Step 5: Test delete all button**

Expected: Opens dialog (once rendered in next task)

- [ ] **Step 6: Commit section header**

```bash
git add src/App.jsx
git commit -m "feat(app): convert section header and action buttons to MUI"
```

---

## Task 18: Convert App.jsx - Draw Mode Section

**Files:**
- Modify: `src/App.jsx:363-421`

- [ ] **Step 1: Replace draw mode section with MUI components**

Replace draw mode section (lines 363-421) with:
```javascript
            {/* Draw Mode Section */}
            {mode === 'draw' && (
              <Box sx={{ mb: 4 }}>
                <Paper sx={{
                  borderRadius: 6,
                  p: 4.5,
                  mb: 4.5,
                }}>
                  <Typography variant="h5" sx={{ mb: 2.5 }}>
                    Draw Random Cards
                  </Typography>
                  <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.6 }}>
                    Enter the number of cards you want to draw. The deck will be shuffled 7 times and then the specified quantity will be drawn.
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 2.5, alignItems: 'center', flexWrap: 'wrap' }}>
                    <TextField
                      type="number"
                      value={drawQuantity}
                      onChange={(e) => setDrawQuantity(e.target.value)}
                      placeholder={`Enter quantity (1-${cards.length})`}
                      variant="outlined"
                      sx={{ flex: 1, minWidth: 200 }}
                      inputProps={{ min: 1, max: cards.length }}
                    />
                    <Button
                      onClick={drawCards}
                      variant="contained"
                      disabled={isShuffling || !drawQuantity}
                    >
                      {isShuffling ? '🔄 Drawing...' : '🎲 Draw Cards'}
                    </Button>
                  </Box>
                </Paper>

                {drawnCards.length > 0 && (
                  <Paper sx={{
                    background: 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)',
                    borderRadius: 6,
                    p: 4,
                    boxShadow: '0 8px 20px rgba(72, 187, 120, 0.3)',
                  }}>
                    <Typography
                      variant="h5"
                      sx={{
                        color: 'white',
                        mb: 3,
                        textAlign: 'center',
                        fontWeight: 600,
                      }}
                    >
                      Drawn Cards ({drawnCards.length})
                    </Typography>
                    <Grid container spacing={3}>
                      {drawnCards.map((cardId) => {
                        const card = cards.find(c => c.id === cardId)
                        if (!card) return null

                        return (
                          <Grid item xs={12} sm={6} md={4} lg={3} key={card.id}>
                            <Card sx={{
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              justifyContent: 'center',
                              minHeight: 180,
                              p: 2,
                            }}>
                              {card.type === 'image' ? (
                                <Box sx={{ width: '100%', textAlign: 'center' }}>
                                  <Box
                                    component="img"
                                    src={card.content}
                                    alt={card.name || 'Card image'}
                                    sx={{
                                      maxWidth: '100%',
                                      maxHeight: 150,
                                      borderRadius: 2,
                                      objectFit: 'contain',
                                    }}
                                  />
                                  <Typography variant="body2" sx={{ mt: 1.25, fontSize: '0.85rem', color: 'text.secondary', wordBreak: 'break-word' }}>
                                    {card.name}
                                  </Typography>
                                </Box>
                              ) : (
                                <Box sx={{ width: '100%', textAlign: 'center', p: 1.25 }}>
                                  <Typography variant="body1" sx={{ lineHeight: 1.4, wordBreak: 'break-word' }}>
                                    {card.content}
                                  </Typography>
                                </Box>
                              )}
                            </Card>
                          </Grid>
                        )
                      })}
                    </Grid>
                  </Paper>
                )}
              </Box>
            )}
```

- [ ] **Step 2: Test draw mode renders**

Run `npm run dev`, switch to draw mode.

Expected: Draw controls and drawn cards section display correctly

- [ ] **Step 3: Test drawing cards**

Enter quantity and draw.

Expected: Cards drawn and displayed in green section

- [ ] **Step 4: Test validation**

Try invalid quantities.

Expected: Snackbar shows error messages

- [ ] **Step 5: Commit draw mode conversion**

```bash
git add src/App.jsx
git commit -m "feat(app): convert draw mode section to MUI components"
```

---

## Task 19: Convert App.jsx - Selected Cards Section

**Files:**
- Modify: `src/App.jsx:424-463`

- [ ] **Step 1: Replace selected cards section with MUI Paper**

Replace selected deck section (lines 424-463) with:
```javascript
            {/* Selected Cards Deck Area (Select Mode Only) */}
            {mode === 'select' && selectedCards.size > 0 && (
              <Paper sx={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                borderRadius: 6,
                p: 4,
                my: 5,
                boxShadow: '0 8px 20px rgba(102, 126, 234, 0.3)',
              }}>
                <Typography
                  variant="h5"
                  sx={{
                    color: 'white',
                    mb: 3,
                    textAlign: 'center',
                    fontWeight: 600,
                  }}
                >
                  Selected Cards to Shuffle ({selectedCards.size})
                </Typography>
                <Box sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 2.5,
                  justifyContent: 'center',
                  alignItems: 'center',
                  minHeight: 120,
                }}>
                  {shuffledOrder.map((cardId) => {
                    const card = cards.find(c => c.id === cardId)
                    if (!card) return null

                    return (
                      <Card
                        key={card.id}
                        sx={{
                          position: 'relative',
                          width: 120,
                          height: 120,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          p: 1.25,
                          transition: 'all 0.3s ease',
                          animation: isShuffling ? 'shuffle 0.3s ease-in-out' : 'none',
                          '@keyframes shuffle': {
                            '0%, 100%': { transform: 'translateX(0) rotate(0deg)' },
                            '25%': { transform: 'translateX(-15px) rotate(-8deg) scale(1.05)' },
                            '50%': { transform: 'translateX(0) rotate(0deg) scale(1.1)' },
                            '75%': { transform: 'translateX(15px) rotate(8deg) scale(1.05)' },
                          },
                          '&:hover': {
                            transform: 'scale(1.05)',
                            boxShadow: '0 6px 12px rgba(0, 0, 0, 0.2)',
                          },
                        }}
                      >
                        <IconButton
                          onClick={() => toggleCardSelection(card.id)}
                          size="small"
                          sx={{
                            position: 'absolute',
                            top: 5,
                            right: 5,
                            bgcolor: 'error.main',
                            color: 'white',
                            width: 24,
                            height: 24,
                            fontSize: '0.9rem',
                            zIndex: 10,
                            '&:hover': {
                              bgcolor: 'error.dark',
                              transform: 'scale(1.1)',
                            },
                          }}
                          aria-label="Remove from selection"
                        >
                          ✕
                        </IconButton>

                        {card.type === 'image' ? (
                          <Box sx={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Box
                              component="img"
                              src={card.content}
                              alt={card.name || 'Card image'}
                              sx={{
                                maxWidth: '100%',
                                maxHeight: '100%',
                                borderRadius: 1,
                                objectFit: 'contain',
                              }}
                            />
                          </Box>
                        ) : (
                          <Box sx={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', p: 0.5 }}>
                            <Typography
                              variant="body2"
                              sx={{
                                fontSize: '0.75rem',
                                lineHeight: 1.2,
                                textAlign: 'center',
                                wordBreak: 'break-word',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                display: '-webkit-box',
                                WebkitLineClamp: 4,
                                WebkitBoxOrient: 'vertical',
                              }}
                            >
                              {card.content}
                            </Typography>
                          </Box>
                        )}
                      </Card>
                    )
                  })}
                </Box>
              </Paper>
            )}
```

- [ ] **Step 2: Test selected cards section renders**

Run `npm run dev`, select cards.

Expected: Purple section displays with selected cards

- [ ] **Step 3: Test removing cards from selection**

Click X on selected card.

Expected: Card removed from purple section

- [ ] **Step 4: Test shuffle animation**

Shuffle selected cards.

Expected: Cards animate in purple section

- [ ] **Step 5: Commit selected cards section**

```bash
git add src/App.jsx
git commit -m "feat(app): convert selected cards section to MUI components"
```

---

## Task 20: Convert App.jsx - Selection Controls

**Files:**
- Modify: `src/App.jsx:465-485`

- [ ] **Step 1: Replace selection controls with MUI Paper**

Replace selection controls (lines 465-485) with:
```javascript
            {mode === 'select' && cards.length > 0 && (
              <Paper sx={{
                borderRadius: 2.5,
                p: 3,
                mb: 3,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 2.5,
              }}>
                <Typography variant="body1" sx={{ m: 0 }}>
                  {selectedCards.size > 0
                    ? 'Click cards below to add or remove from the shuffle deck above'
                    : 'Click cards below to select them for shuffling'}
                </Typography>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Button onClick={selectAll} variant="contained" color="secondary">
                    ✓ Select All
                  </Button>
                  <Button
                    onClick={deselectAll}
                    variant="contained"
                    color="secondary"
                    disabled={selectedCards.size === 0}
                  >
                    ✕ Deselect All
                  </Button>
                </Box>
              </Paper>
            )}
```

- [ ] **Step 2: Test selection controls render**

Run `npm run dev`.

Expected: Controls display above cards grid

- [ ] **Step 3: Test select all button**

Expected: All cards selected

- [ ] **Step 4: Test deselect all button**

Expected: All cards deselected

- [ ] **Step 5: Commit selection controls**

```bash
git add src/App.jsx
git commit -m "feat(app): convert selection controls to MUI components"
```

---

## Task 21: Convert App.jsx - Cards Grid

**Files:**
- Modify: `src/App.jsx:487-531`

- [ ] **Step 1: Replace cards grid with MUI Grid**

Replace cards grid section (lines 487-531) with:
```javascript
            {mode === 'select' && (
              <Grid container spacing={3} sx={{ minHeight: 200 }}>
                {cards.length === 0 ? (
                  <Grid item xs={12}>
                    <Typography
                      variant="h6"
                      sx={{
                        textAlign: 'center',
                        color: 'text.secondary',
                        py: 7.5,
                      }}
                    >
                      No cards yet. Add images or text to get started!
                    </Typography>
                  </Grid>
                ) : (
                  cards.map((card) => (
                    <Grid item xs={12} sm={6} md={4} lg={3} key={card.id}>
                      <Card
                        onClick={() => toggleCardSelection(card.id)}
                        sx={{
                          position: 'relative',
                          minHeight: 200,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          p: 2.5,
                          cursor: 'pointer',
                          border: 3,
                          borderColor: selectedCards.has(card.id) ? 'primary.main' : 'transparent',
                          bgcolor: selectedCards.has(card.id) ? '#eef2ff' : 'background.paper',
                          animation: isShuffling ? 'shuffle 0.3s ease-in-out' : 'none',
                          '@keyframes shuffle': {
                            '0%, 100%': { transform: 'translateX(0) rotate(0deg)' },
                            '25%': { transform: 'translateX(-15px) rotate(-8deg) scale(1.05)' },
                            '50%': { transform: 'translateX(0) rotate(0deg) scale(1.1)' },
                            '75%': { transform: 'translateX(15px) rotate(8deg) scale(1.05)' },
                          },
                        }}
                      >
                        <IconButton
                          onClick={(e) => {
                            e.stopPropagation()
                            removeCard(card.id)
                          }}
                          size="small"
                          sx={{
                            position: 'absolute',
                            top: 10,
                            right: 10,
                            bgcolor: 'error.main',
                            color: 'white',
                            width: 30,
                            height: 30,
                            fontSize: '1.2rem',
                            zIndex: 10,
                            '&:hover': {
                              bgcolor: 'error.dark',
                              transform: 'scale(1.1)',
                            },
                          }}
                          aria-label="Remove card"
                        >
                          ✕
                        </IconButton>

                        {selectedCards.has(card.id) && (
                          <Box
                            sx={{
                              position: 'absolute',
                              top: 10,
                              left: 10,
                              bgcolor: 'primary.main',
                              color: 'white',
                              borderRadius: '50%',
                              width: 30,
                              height: 30,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '1.2rem',
                              fontWeight: 'bold',
                              zIndex: 5,
                            }}
                          >
                            ✓
                          </Box>
                        )}

                        {card.type === 'image' ? (
                          <Box sx={{ width: '100%', textAlign: 'center' }}>
                            <Box
                              component="img"
                              src={card.content}
                              alt={card.name || 'Card image'}
                              sx={{
                                maxWidth: '100%',
                                maxHeight: 200,
                                borderRadius: 2.5,
                                objectFit: 'contain',
                              }}
                            />
                            <Typography variant="body2" sx={{ mt: 1.25, fontSize: '0.9rem', color: 'text.secondary', wordBreak: 'break-word' }}>
                              {card.name}
                            </Typography>
                          </Box>
                        ) : (
                          <Box sx={{ width: '100%', textAlign: 'center', p: 2.5 }}>
                            <Typography variant="body1" sx={{ fontSize: '1.1rem', lineHeight: 1.5, wordBreak: 'break-word' }}>
                              {card.content}
                            </Typography>
                          </Box>
                        )}
                      </Card>
                    </Grid>
                  ))
                )}
              </Grid>
            )}
```

- [ ] **Step 2: Test cards grid renders**

Run `npm run dev`, add cards.

Expected: Cards display in responsive grid

- [ ] **Step 3: Test card selection**

Click cards.

Expected: Cards get purple border and checkmark

- [ ] **Step 4: Test card removal**

Click X on card.

Expected: Card removed from deck

- [ ] **Step 5: Test empty state**

Remove all cards.

Expected: "No cards yet" message displays

- [ ] **Step 6: Commit cards grid conversion**

```bash
git add src/App.jsx
git commit -m "feat(app): convert cards grid to MUI Grid and Card components"
```

---

## Task 22: Convert App.jsx - Footer and Dialogs

**Files:**
- Modify: `src/App.jsx:533-537` (footer)
- Add: After closing `</Paper>` (before ThemeProvider close)

- [ ] **Step 1: Replace footer with MUI Box**

Replace footer (lines 533-537) with:
```javascript
          <Box component="footer" sx={{
            textAlign: 'center',
            mt: 6,
            pt: 5,
            borderTop: 2,
            borderColor: 'divider',
          }}>
            <Typography variant="body1">
              Perfect for shuffling small decks that are difficult to shuffle by hand
            </Typography>
          </Box>
        </Paper>
```

- [ ] **Step 2: Add Snackbar and Dialog components before ThemeProvider close**

Before closing `</ThemeProvider>`, add:
```javascript

        {/* Snackbar for notifications */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert
            onClose={() => setSnackbar({ ...snackbar, open: false })}
            severity={snackbar.severity}
            sx={{ width: '100%' }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>

        {/* Delete All Cards Dialog */}
        <Dialog
          open={deleteAllDialogOpen}
          onClose={() => setDeleteAllDialogOpen(false)}
        >
          <DialogTitle>Delete All Cards?</DialogTitle>
          <DialogContent>
            <DialogContentText>
              ⚠️ WARNING: This will permanently delete ALL cards from your deck and local storage.
              <br /><br />
              This action cannot be undone. Are you sure you want to continue?
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDeleteAllDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={confirmClearAll} color="error" variant="contained">
              Delete
            </Button>
          </DialogActions>
        </Dialog>
      </ThemeProvider>
```

- [ ] **Step 3: Test footer renders**

Run `npm run dev`.

Expected: Footer displays at bottom

- [ ] **Step 4: Test Snackbar**

Try shuffling with <2 cards or draw with invalid quantity.

Expected: Snackbar appears with error message

- [ ] **Step 5: Test delete all dialog**

Click "Delete All Cards".

Expected: Dialog appears with warning

- [ ] **Step 6: Test delete confirmation**

Confirm delete.

Expected: All cards deleted

- [ ] **Step 7: Commit footer and feedback components**

```bash
git add src/App.jsx
git commit -m "feat(app): add footer, Snackbar, and delete dialog"
```

---

## Task 23: App.jsx - Remove CSS File

**Files:**
- Modify: `src/App.jsx` (remove import)
- Delete: `src/App.css`

- [ ] **Step 1: Remove App.css import from App.jsx**

Delete the import line:
```javascript
// DELETE THIS:
import './App.css'
```

- [ ] **Step 2: Delete App.css file**

Run:
```bash
rm src/App.css
```

Expected: File deleted

- [ ] **Step 3: Test app still renders correctly**

Run `npm run dev` and thoroughly test all functionality.

Expected: App works perfectly with MUI styling only

- [ ] **Step 4: Commit CSS removal**

```bash
git add src/App.jsx src/App.css
git commit -m "feat(app): remove custom CSS, fully MUI-based"
```

---

## Task 24: Manual Testing - Complete App

**Files:**
- Test: Full application

- [ ] **Step 1: Test workspace navigation**

Tests:
- [ ] Navigate from workspaces to app
- [ ] Back button returns to workspaces
- [ ] Dark mode persists between pages

Expected: Navigation works seamlessly

- [ ] **Step 2: Test card management**

Tests:
- [ ] Upload single image
- [ ] Upload multiple images
- [ ] Add text card
- [ ] Add text card with Enter key
- [ ] Remove individual card
- [ ] Delete all cards (with dialog)

Expected: All card operations work

- [ ] **Step 3: Test card selection**

Tests:
- [ ] Click card to select
- [ ] Selected card shows in purple section
- [ ] Remove card from purple section
- [ ] Select all button
- [ ] Deselect all button

Expected: Selection system works perfectly

- [ ] **Step 4: Test shuffle**

Tests:
- [ ] Shuffle with <2 cards (shows snackbar)
- [ ] Shuffle with 2+ cards
- [ ] Animation plays in both sections
- [ ] Order changes after shuffle

Expected: Shuffle works with proper feedback

- [ ] **Step 5: Test draw mode**

Tests:
- [ ] Switch to draw mode
- [ ] Draw invalid quantity (shows snackbar)
- [ ] Draw valid quantity
- [ ] Drawn cards display in green section
- [ ] Switch back to select mode

Expected: Draw mode fully functional

- [ ] **Step 6: Test dark mode**

Tests:
- [ ] Toggle dark mode
- [ ] Theme changes immediately
- [ ] Refresh page
- [ ] Dark mode persists

Expected: Dark mode works and persists via localStorage

- [ ] **Step 7: Test responsive design**

Tests:
- [ ] Resize to mobile (320px)
- [ ] Check all layouts adapt
- [ ] Resize to tablet (768px)
- [ ] Resize to desktop (1440px)

Expected: Responsive layouts work on all screen sizes

- [ ] **Step 8: Test keyboard navigation**

Tests:
- [ ] Tab through all interactive elements
- [ ] Focus indicators visible
- [ ] Enter key submits forms
- [ ] Escape closes dialogs

Expected: Full keyboard accessibility

- [ ] **Step 9: Test localStorage persistence**

Tests:
- [ ] Add cards, refresh page
- [ ] Verify cards persist
- [ ] Toggle dark mode, refresh
- [ ] Verify dark mode persists
- [ ] Switch workspaces
- [ ] Verify correct cards load

Expected: All data persists correctly

- [ ] **Step 10: Check browser console**

Expected: No errors or warnings

- [ ] **Step 11: Cross-browser testing**

Tests:
- [ ] Chrome/Edge
- [ ] Firefox
- [ ] Safari (if available)

Expected: Works in all browsers

- [ ] **Step 12: Commit test completion**

```bash
git commit --allow-empty -m "test: complete manual testing for MUI conversion"
```

---

## Task 25: Final Integration Testing & Cleanup

**Files:**
- Test: Entire application flow

- [ ] **Step 1: Test complete user workflow**

Scenario:
1. Open app (lands on workspaces page)
2. Create new workspace
3. Load workspace
4. Upload images and add text cards
5. Select cards and shuffle
6. Switch to draw mode and draw cards
7. Return to workspaces
8. Create second workspace
9. Toggle dark mode
10. Verify both workspaces maintain separate cards

Expected: Complete workflow works flawlessly

- [ ] **Step 2: Verify success criteria from spec**

Check:
- [ ] All existing functionality works identically
- [ ] Visual appearance matches hybrid mockup
- [ ] Dark mode switches and persists
- [ ] localStorage operations succeed
- [ ] Responsive layout works
- [ ] No console errors/warnings
- [ ] Keyboard navigation functional
- [ ] Code is cleaner and more maintainable
- [ ] App feels polished and professional

Expected: All success criteria met

- [ ] **Step 3: Performance check**

Tests:
- [ ] App loads quickly
- [ ] Animations smooth
- [ ] No lag when adding many cards
- [ ] Theme switching instant

Expected: Good performance

- [ ] **Step 4: Final cleanup**

Run:
```bash
# Check for any leftover CSS files or unused code
git status
```

Expected: No orphaned files

- [ ] **Step 5: Update README if needed**

Check if README mentions anything CSS-related that should be updated to reflect MUI.

Expected: README accurately describes current tech stack

- [ ] **Step 6: Final commit**

```bash
git add .
git commit -m "feat: complete MUI conversion with full testing"
```

---

## Task 26: Plan Review and Completion

**Files:**
- All implementation files

- [ ] **Step 1: Verify all tasks completed**

Review checklist:
- [ ] MUI dependencies installed
- [ ] Theme created with purple gradient customization
- [ ] WorkspacesPage fully converted
- [ ] App.jsx fully converted
- [ ] All CSS files removed
- [ ] Dialogs replace window.confirm
- [ ] Snackbar replaces window.alert
- [ ] Manual testing completed
- [ ] Integration testing passed

Expected: All tasks checked off

- [ ] **Step 2: Verify git history**

Run:
```bash
git log --oneline
```

Expected: Clean, descriptive commits for each task

- [ ] **Step 3: Create summary**

List completed:
- Installed @mui/material, @mui/icons-material, @emotion packages
- Created custom theme with purple gradient branding
- Converted WorkspacesPage to MUI Card, Button, TextField, Dialog
- Converted App.jsx to MUI components with ThemeProvider
- Replaced browser alerts/confirms with Snackbar and Dialog
- Maintained all functionality and improved UX
- Achieved full dark mode support via theme system
- Tested thoroughly across all features

Expected: Comprehensive summary of work

- [ ] **Step 4: Document known issues (if any)**

Note any minor issues or future improvements.

Expected: Clean slate or documented issues for future work

- [ ] **Step 5: Final celebration commit**

```bash
git commit --allow-empty -m "🎉 feat: MUI conversion complete"
```

---

## Execution Options

Plan complete and saved to `docs/superpowers/plans/2026-03-18-mui-conversion.md`.

**Two execution options:**

**1. Subagent-Driven (recommended)** - I dispatch a fresh subagent per task, review between tasks, fast iteration. Use superpowers:subagent-driven-development skill.

**2. Inline Execution** - Execute tasks in this session using superpowers:executing-plans, batch execution with checkpoints for review.

**Which approach would you like?**
