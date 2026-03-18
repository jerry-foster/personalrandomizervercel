import { useState, useEffect, useMemo } from 'react'
import {
  Box,
  Container,
  Typography,
  Button,
  TextField,
  Paper,
  Card,
  CardContent,
  CardMedia,
  Grid,
  IconButton,
  Snackbar,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  ThemeProvider,
  CssBaseline,
  GlobalStyles,
  Tooltip,
} from '@mui/material'
import WorkspacesPage from './WorkspacesPage'
import getTheme from './theme'

function App() {
  const [currentWorkspace, setCurrentWorkspace] = useState(null)
  const [darkMode, setDarkMode] = useState(() => {
    const savedMode = localStorage.getItem('darkMode')
    // Default to dark mode if no preference is saved
    return savedMode === null ? true : savedMode === 'true'
  })

  // Save dark mode preference to localStorage
  useEffect(() => {
    localStorage.setItem('darkMode', darkMode)
  }, [darkMode])

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev)
  }

  // Create theme based on dark mode
  const theme = useMemo(() => getTheme(darkMode ? 'dark' : 'light'), [darkMode])

  // Snackbar state
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'info'
  })

  // Dialog state
  const [deleteAllDialogOpen, setDeleteAllDialogOpen] = useState(false)

  const showSnackbar = (message, severity = 'info') => {
    setSnackbar({ open: true, message, severity })
  }

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false })
  }

  // Initialize cards from localStorage for the current workspace
  const [cards, setCards] = useState(() => {
    if (!currentWorkspace) return []
    const savedCards = localStorage.getItem(`shufflerCards-${currentWorkspace.id}`)
    if (savedCards) {
      try {
        return JSON.parse(savedCards)
      } catch (error) {
        console.error('Error loading cards:', error)
        return []
      }
    }
    return []
  })
  const [textInput, setTextInput] = useState('')
  const [isShuffling, setIsShuffling] = useState(false)
  const [selectedCards, setSelectedCards] = useState(new Set())
  const [shuffledOrder, setShuffledOrder] = useState([])
  const [mode, setMode] = useState('select') // 'select', 'draw', or 'teamPicker'
  const [drawQuantity, setDrawQuantity] = useState('')
  const [drawnCards, setDrawnCards] = useState([])
  const [numTeams, setNumTeams] = useState('') // Number of teams input
  const [teams, setTeams] = useState(() => {
    // Load persisted teams from localStorage
    if (!currentWorkspace) return []
    const saved = localStorage.getItem(`shufflerTeams-${currentWorkspace.id}`)
    try {
      return saved ? JSON.parse(saved) : []
    } catch (error) {
      console.error('Error loading teams:', error)
      return []
    }
  })

  // Team color palette
  const TEAM_COLORS = [
    { from: '#4d5dc9', to: '#5d3a7a' },  // Purple-blue (primary)
    { from: '#48bb78', to: '#38a169' },  // Green (success)
    { from: '#ed8936', to: '#dd6b20' },  // Orange (warning)
    { from: '#4299e1', to: '#3182ce' },  // Blue (info)
    { from: '#f56565', to: '#e53e3e' },  // Red (error)
    { from: '#9f7aea', to: '#805ad5' },  // Purple
    { from: '#38b2ac', to: '#319795' },  // Teal
    { from: '#ecc94b', to: '#d69e2e' },  // Yellow
  ]

  // Load cards when workspace changes
  useEffect(() => {
    if (currentWorkspace) {
      const savedCards = localStorage.getItem(`shufflerCards-${currentWorkspace.id}`)
      if (savedCards) {
        try {
          setCards(JSON.parse(savedCards))
        } catch (error) {
          console.error('Error loading cards:', error)
          setCards([])
        }
      } else {
        setCards([])
      }
      // Clear selection when switching workspaces
      setSelectedCards(new Set())
      setShuffledOrder([])
      setDrawnCards([])
      setDrawQuantity('')
    }
  }, [currentWorkspace])

  // Save cards to local storage whenever they change
  useEffect(() => {
    if (currentWorkspace) {
      localStorage.setItem(`shufflerCards-${currentWorkspace.id}`, JSON.stringify(cards))

      // Update workspace lastUpdated timestamp
      const workspaces = JSON.parse(localStorage.getItem('shufflerWorkspaces') || '[]')
      const updatedWorkspaces = workspaces.map(w =>
        w.id === currentWorkspace.id
          ? { ...w, lastUpdated: new Date().toISOString(), cardCount: cards.length }
          : w
      )
      localStorage.setItem('shufflerWorkspaces', JSON.stringify(updatedWorkspaces))
    }
  }, [cards, currentWorkspace])

  // Load teams when workspace changes
  useEffect(() => {
    if (currentWorkspace) {
      const savedTeams = localStorage.getItem(`shufflerTeams-${currentWorkspace.id}`)
      try {
        setTeams(savedTeams ? JSON.parse(savedTeams) : [])
      } catch (error) {
        console.error('Error loading teams:', error)
        setTeams([])
      }
    } else {
      setTeams([])
    }
  }, [currentWorkspace])

  // Save teams to localStorage whenever they change
  useEffect(() => {
    if (currentWorkspace && teams.length > 0) {
      localStorage.setItem(`shufflerTeams-${currentWorkspace.id}`, JSON.stringify(teams))
    }
  }, [teams, currentWorkspace])

  // Handle image upload
  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files)

    files.forEach(file => {
      const reader = new FileReader()
      reader.onload = (event) => {
        const newCard = {
          id: Date.now() + Math.random(),
          type: 'image',
          content: event.target.result,
          name: file.name
        }
        setCards(prevCards => [...prevCards, newCard])
      }
      reader.readAsDataURL(file)
    })

    // Reset file input
    e.target.value = ''
  }

  // Handle text card addition
  const handleAddText = () => {
    if (textInput.trim()) {
      const newCard = {
        id: Date.now() + Math.random(),
        type: 'text',
        content: textInput.trim()
      }
      setCards(prevCards => [...prevCards, newCard])
      setTextInput('')
    }
  }

  // Handle text input key down
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleAddText()
    }
  }

  // Remove a card
  const removeCard = (id) => {
    setCards(prevCards => prevCards.filter(card => card.id !== id))
    setSelectedCards(prev => {
      const newSet = new Set(prev)
      newSet.delete(id)
      return newSet
    })
    // Also remove from shuffled order
    setShuffledOrder(prevOrder => prevOrder.filter(cardId => cardId !== id))
  }

  // Toggle card selection
  const toggleCardSelection = (id) => {
    setSelectedCards(prev => {
      const newSet = new Set(prev)
      if (newSet.has(id)) {
        newSet.delete(id)
        // Remove from shuffled order if present
        setShuffledOrder(prevOrder => prevOrder.filter(cardId => cardId !== id))
      } else {
        newSet.add(id)
        // Add to shuffled order at the end (prevent duplicates)
        setShuffledOrder(prevOrder => {
          if (!prevOrder.includes(id)) {
            return [...prevOrder, id]
          }
          return prevOrder
        })
      }
      return newSet
    })
  }

  // Select all cards
  const selectAll = () => {
    const allIds = cards.map(card => card.id)
    setSelectedCards(new Set(allIds))
    setShuffledOrder(allIds)
  }

  // Deselect all cards
  const deselectAll = () => {
    setSelectedCards(new Set())
    setShuffledOrder([])
  }

  // Shuffle deck 7 times
  const shuffleDeck = async () => {
    if (selectedCards.size < 2) {
      showSnackbar('You need at least 2 cards selected to shuffle!', 'warning')
      return
    }

    setIsShuffling(true)

    // Start with current shuffled order
    let currentOrder = [...shuffledOrder]

    // Perform 7 shuffles with visual feedback
    for (let i = 0; i < 7; i++) {
      await new Promise(resolve => setTimeout(resolve, 200))
      // Shuffle the order array (just the IDs)
      const shuffled = [...currentOrder]
      for (let j = shuffled.length - 1; j > 0; j--) {
        const k = Math.floor(Math.random() * (j + 1))
        ;[shuffled[j], shuffled[k]] = [shuffled[k], shuffled[j]]
      }
      currentOrder = shuffled
      setShuffledOrder(currentOrder)
    }

    setIsShuffling(false)
  }

  // Draw random cards
  const drawCards = async () => {
    const quantity = parseInt(drawQuantity, 10)

    if (isNaN(quantity) || quantity < 1) {
      showSnackbar('Please enter a valid number of cards to draw!', 'warning')
      return
    }

    if (quantity > cards.length) {
      showSnackbar(`You only have ${cards.length} cards in your deck!`, 'warning')
      return
    }

    setIsShuffling(true)
    setDrawnCards([])

    // Shuffle all cards 7 times
    let allCardIds = cards.map(card => card.id)

    for (let i = 0; i < 7; i++) {
      await new Promise(resolve => setTimeout(resolve, 200))
      const shuffled = [...allCardIds]
      for (let j = shuffled.length - 1; j > 0; j--) {
        const k = Math.floor(Math.random() * (j + 1))
        ;[shuffled[j], shuffled[k]] = [shuffled[k], shuffled[j]]
      }
      allCardIds = shuffled
    }

    // Take the first 'quantity' cards
    const drawn = allCardIds.slice(0, quantity)
    setDrawnCards(drawn)
    setIsShuffling(false)
  }

  // Create teams
  const createTeams = async () => {
    const numTeamsInt = parseInt(numTeams)

    // Validation
    if (numTeamsInt < 2) {
      showSnackbar('Minimum 2 teams required!', 'warning')
      return
    }

    if (selectedCards.size < numTeamsInt) {
      showSnackbar(`You need at least ${numTeamsInt} cards selected!`, 'warning')
      return
    }

    setIsShuffling(true)

    // Convert selectedCards Set to array
    let shuffled = Array.from(selectedCards)

    // Shuffle 7 times with 200ms delay (same as existing shuffle logic)
    for (let i = 0; i < 7; i++) {
      for (let j = shuffled.length - 1; j > 0; j--) {
        const k = Math.floor(Math.random() * (j + 1))
        ;[shuffled[j], shuffled[k]] = [shuffled[k], shuffled[j]]
      }
      await new Promise(resolve => setTimeout(resolve, 200))
    }

    // Distribute cards round-robin to teams
    const newTeams = []
    for (let i = 0; i < numTeamsInt; i++) {
      newTeams.push({
        id: i + 1,
        name: `Team ${i + 1}`,
        memberIds: [],
        color: TEAM_COLORS[i % TEAM_COLORS.length]
      })
    }

    // Round-robin distribution: card[i] goes to team[i % numTeams]
    shuffled.forEach((cardId, index) => {
      const teamIndex = index % numTeamsInt
      newTeams[teamIndex].memberIds.push(cardId)
    })

    setTeams(newTeams)
    setIsShuffling(false)
    showSnackbar(`${numTeamsInt} teams created successfully!`, 'success')
  }

  // Clear teams
  const clearTeams = () => {
    setTeams([])
    if (currentWorkspace) {
      localStorage.removeItem(`shufflerTeams-${currentWorkspace.id}`)
    }
    showSnackbar('Teams cleared', 'info')
  }

  // Clear all cards
  const clearAll = () => {
    if (cards.length > 0) {
      setDeleteAllDialogOpen(true)
    }
  }

  const confirmDeleteAll = () => {
    setCards([])
    setSelectedCards(new Set())
    setShuffledOrder([])
    if (currentWorkspace) {
      localStorage.removeItem(`shufflerCards-${currentWorkspace.id}`)
    }
    setDeleteAllDialogOpen(false)
    showSnackbar('All cards have been deleted', 'success')
  }

  const cancelDeleteAll = () => {
    setDeleteAllDialogOpen(false)
  }

  const handleBackToWorkspaces = () => {
    setCurrentWorkspace(null)
  }

  const handleSelectWorkspace = (workspace) => {
    setCurrentWorkspace(workspace)
  }

  // Show workspaces page if no workspace is selected
  if (!currentWorkspace) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <GlobalStyles
          styles={{
            body: {
              background: darkMode
                ? 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)'
                : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              minHeight: '100vh',
              transition: 'background 0.3s ease',
            },
          }}
        />
        <WorkspacesPage onSelectWorkspace={handleSelectWorkspace} darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      </ThemeProvider>
    )
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <GlobalStyles
        styles={{
          body: {
            background: darkMode
              ? 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)'
              : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            minHeight: '100vh',
            transition: 'background 0.3s ease',
          },
        }}
      />
      <Container maxWidth={false} sx={{ py: 5, maxWidth: '2000px', px: 3 }}>
        <Paper elevation={6} sx={{ borderRadius: 6, p: 5, minHeight: '80vh' }}>
        {/* Header */}
        <Box sx={{ textAlign: 'center', mb: 6, pb: 5, borderBottom: 2, borderColor: 'divider', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2.5 }}>
          <Button
            onClick={handleBackToWorkspaces}
            variant="contained"
            sx={{ position: 'absolute', left: 0 }}
          >
            ← Workspaces
          </Button>
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h2" component="h1" gutterBottom>
              🎴 Card Shuffler
            </Typography>
            <Typography variant="subtitle1" color="text.secondary">
              Workspace: {currentWorkspace.name}
            </Typography>
          </Box>
          <IconButton
            onClick={toggleDarkMode}
            sx={{ position: 'absolute', right: 0 }}
            color="primary"
          >
            {darkMode ? '🌙' : '☀️'}
          </IconButton>
        </Box>

        {/* Main Content */}
        <Box>
          {/* Upload Section */}
          <Box sx={{ mb: 6 }}>
            <Typography variant="h5" component="h2" gutterBottom sx={{ mb: 3 }}>
              Add Cards to Your Deck
            </Typography>

            <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
              <Box sx={{ flex: 1, minWidth: '250px' }}>
                <Button
                  variant="contained"
                  component="label"
                  fullWidth
                  sx={{ py: 2 }}
                >
                  📷 Upload Images
                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                  />
                </Button>
              </Box>

              <Box sx={{ flex: 1, minWidth: '250px', display: 'flex', gap: 2 }}>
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

          {/* Cards Display Section */}
          <Box sx={{ mt: 6 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 3 }}>
              <Typography variant="h5" component="h2">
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
                    <Button
                      onClick={() => setMode('teamPicker')}
                      variant="contained"
                      color="success"
                      disabled={cards.length === 0}
                    >
                      🏆 Team Picker Mode
                    </Button>
                  </>
                ) : mode === 'draw' ? (
                  <>
                    <Button
                      onClick={() => setMode('select')}
                      variant="contained"
                      color="secondary"
                    >
                      ← Back to Select Mode
                    </Button>
                  </>
                ) : mode === 'teamPicker' ? (
                  <>
                    <Button
                      onClick={() => setMode('select')}
                      variant="contained"
                      color="secondary"
                    >
                      ← Back to Select Mode
                    </Button>
                  </>
                ) : null}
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

            {/* Draw Mode Section */}
            {mode === 'draw' && (
              <Box sx={{ mb: 4 }}>
                <Paper elevation={2} sx={{ p: 4, mb: 4, borderRadius: 6 }}>
                  <Typography variant="h6" component="h3" gutterBottom>
                    Draw Random Cards
                  </Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ mb: 3, lineHeight: 1.6 }}>
                    Enter the number of cards you want to draw. The deck will be shuffled 7 times and then the specified quantity will be drawn.
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 2.5, alignItems: 'center', flexWrap: 'wrap' }}>
                    <TextField
                      type="number"
                      inputProps={{ min: 1, max: cards.length }}
                      value={drawQuantity}
                      onChange={(e) => setDrawQuantity(e.target.value)}
                      placeholder={`Enter quantity (1-${cards.length})`}
                      sx={{ flex: 1, minWidth: '200px' }}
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
                  <Paper
                    elevation={3}
                    sx={{
                      p: 4,
                      borderRadius: 6,
                      background: 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)'
                    }}
                  >
                    <Typography variant="h6" component="h3" sx={{ color: 'white', mb: 3, textAlign: 'center', fontWeight: 600 }}>
                      Drawn Cards ({drawnCards.length})
                    </Typography>
                    <Grid container spacing={3}>
                      {drawnCards.map((cardId) => {
                        const card = cards.find(c => c.id === cardId)
                        if (!card) return null

                        return (
                          <Grid item xs={12} sm={6} md={4} key={card.id}>
                            <Card
                              elevation={2}
                              sx={{
                                minHeight: 180,
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                  transform: 'translateY(-3px)',
                                  boxShadow: 6
                                }
                              }}
                            >
                              <CardContent sx={{ width: '100%', textAlign: 'center', p: 2 }}>
                                {card.type === 'image' ? (
                                  <Box>
                                    <CardMedia
                                      component="img"
                                      image={card.content}
                                      alt={card.name || 'Card image'}
                                      sx={{
                                        maxHeight: 150,
                                        objectFit: 'contain',
                                        borderRadius: 2,
                                        mb: 1
                                      }}
                                    />
                                    <Typography variant="caption" color="text.secondary">
                                      {card.name}
                                    </Typography>
                                  </Box>
                                ) : (
                                  <Typography variant="body1">
                                    {card.content}
                                  </Typography>
                                )}
                              </CardContent>
                            </Card>
                          </Grid>
                        )
                      })}
                    </Grid>
                  </Paper>
                )}
              </Box>
            )}

            {/* Team Picker Mode Section */}
            {mode === 'teamPicker' && (
              <Box sx={{ mb: 4 }}>
                {/* Team Configuration Section */}
                <Paper elevation={2} sx={{ p: 4, mb: 4, borderRadius: 6 }}>
                  <Typography variant="h6" component="h3" gutterBottom>
                    🏆 Create Random Teams
                  </Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ mb: 3, lineHeight: 1.6 }}>
                    Shuffle selected cards and distribute them evenly into teams. Perfect for random team assignments in games or activities.
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 2.5, alignItems: 'center', flexWrap: 'wrap' }}>
                    <TextField
                      type="number"
                      inputProps={{ min: 2, max: selectedCards.size }}
                      value={numTeams}
                      onChange={(e) => setNumTeams(e.target.value)}
                      placeholder={`Number of teams (2-${selectedCards.size})`}
                      sx={{ flex: 1, minWidth: '200px' }}
                    />
                    <Button
                      onClick={createTeams}
                      variant="contained"
                      disabled={isShuffling || selectedCards.size < 2 || !numTeams || parseInt(numTeams) < 2}
                    >
                      {isShuffling ? '🔄 Creating Teams...' : '🎲 Create Teams'}
                    </Button>
                    {teams.length > 0 && (
                      <Button
                        onClick={clearTeams}
                        variant="outlined"
                        color="error"
                        disabled={isShuffling}
                      >
                        Clear Teams
                      </Button>
                    )}
                  </Box>
                </Paper>

                {/* Teams Display Section */}
                {teams.length > 0 && (
                  <Paper
                    elevation={3}
                    sx={{
                      p: 4,
                      borderRadius: 6,
                      background: (theme) => theme.palette.mode === 'dark'
                        ? 'linear-gradient(135deg, rgba(72, 187, 120, 0.15) 0%, rgba(56, 161, 105, 0.15) 100%)'
                        : 'linear-gradient(135deg, rgba(72, 187, 120, 0.1) 0%, rgba(56, 161, 105, 0.1) 100%)',
                    }}
                  >
                    <Typography variant="h6" component="h3" sx={{ mb: 3, textAlign: 'center', fontWeight: 600 }}>
                      Teams Created ({teams.length} teams, {selectedCards.size} members total)
                    </Typography>
                    <Grid container spacing={3} justifyContent="center">
                      {teams.map((team) => (
                        <Grid item xs={12} sm={6} md={4} key={team.id}>
                          <Card
                            elevation={4}
                            sx={{
                              background: `linear-gradient(135deg, ${team.color.from} 0%, ${team.color.to} 100%)`,
                              color: 'white',
                              transition: 'all 0.3s ease',
                              '&:hover': {
                                transform: 'translateY(-3px)',
                                boxShadow: 6
                              }
                            }}
                          >
                            <CardContent sx={{ p: 3 }}>
                              <Typography variant="h5" component="h3" sx={{ mb: 2, fontWeight: 700, textAlign: 'center' }}>
                                {team.name}
                              </Typography>
                              <Typography variant="body2" sx={{ mb: 3, textAlign: 'center', opacity: 0.9 }}>
                                {team.memberIds.length} member{team.memberIds.length !== 1 ? 's' : ''}
                              </Typography>

                              {/* Team Members */}
                              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                                {team.memberIds.map((cardId) => {
                                  const card = cards.find(c => c.id === cardId)
                                  if (!card) return null

                                  return (
                                    <Paper
                                      key={card.id}
                                      elevation={2}
                                      sx={{
                                        p: 2,
                                        backgroundColor: (theme) => theme.palette.mode === 'dark'
                                          ? 'rgba(30, 30, 30, 0.95)'
                                          : 'rgba(255, 255, 255, 0.95)',
                                        color: (theme) => theme.palette.mode === 'dark'
                                          ? 'rgba(255, 255, 255, 0.95)'
                                          : 'text.primary',
                                        borderRadius: 2,
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 1.5
                                      }}
                                    >
                                      {card.type === 'image' ? (
                                        <>
                                          <Box
                                            component="img"
                                            src={card.content}
                                            alt={card.name}
                                            sx={{
                                              width: 40,
                                              height: 40,
                                              objectFit: 'cover',
                                              borderRadius: 1
                                            }}
                                          />
                                          <Typography variant="body2" sx={{ flex: 1, fontWeight: 500 }}>
                                            {card.name}
                                          </Typography>
                                        </>
                                      ) : (
                                        <Typography variant="body2" sx={{ flex: 1, fontWeight: 500 }}>
                                          {card.content}
                                        </Typography>
                                      )}
                                    </Paper>
                                  )
                                })}
                              </Box>
                            </CardContent>
                          </Card>
                        </Grid>
                      ))}
                    </Grid>
                  </Paper>
                )}
              </Box>
            )}

            {/* Selected Cards Deck Area (Select Mode Only) */}
            {mode === 'select' && selectedCards.size > 0 && (
              <Paper
                elevation={3}
                sx={{
                  p: 4,
                  my: 5,
                  borderRadius: 6,
                  background: (theme) => theme.palette.mode === 'dark'
                    ? 'linear-gradient(135deg, #4d5dc9 0%, #5d3a7a 100%)'
                    : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  boxShadow: (theme) => theme.palette.mode === 'dark'
                    ? '0 8px 20px rgba(77, 93, 201, 0.2)'
                    : '0 8px 20px rgba(102, 126, 234, 0.3)'
                }}
              >
                <Typography variant="h6" component="h3" sx={{ color: 'white', mb: 3, textAlign: 'center', fontWeight: 600 }}>
                  Selected Cards to Shuffle ({selectedCards.size})
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: 'center', alignItems: 'center', minHeight: 110 }}>
                  {shuffledOrder.map((cardId) => {
                    const card = cards.find(c => c.id === cardId)
                    if (!card) return null

                    return (
                      <Card
                        key={card.id}
                        elevation={2}
                        sx={{
                          position: 'relative',
                          width: 100,
                          height: 100,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          transition: 'all 0.3s ease',
                          ...(isShuffling && {
                            animation: 'shuffle 0.3s ease-in-out'
                          }),
                          '&:hover': {
                            transform: 'scale(1.05)',
                            boxShadow: 6
                          }
                        }}
                      >
                        <Tooltip title={selectedCards.has(card.id) ? "Deselect card" : "Select card"} arrow>
                          <IconButton
                            onClick={() => toggleCardSelection(card.id)}
                            sx={{
                              position: 'absolute',
                              top: 4,
                              right: 4,
                              bgcolor: 'error.main',
                              color: 'white',
                              width: 22,
                              height: 22,
                              fontSize: '0.8rem',
                              zIndex: 10,
                              '&:hover': {
                                bgcolor: 'error.dark',
                                transform: 'scale(1.1)'
                              }
                            }}
                            size="small"
                          >
                            ✕
                          </IconButton>
                        </Tooltip>

                        <CardContent sx={{ p: 0.75, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          {card.type === 'image' ? (
                            <CardMedia
                              component="img"
                              image={card.content}
                              alt={card.name || 'Card image'}
                              sx={{
                                maxWidth: '100%',
                                maxHeight: '100%',
                                borderRadius: 1,
                                objectFit: 'contain'
                              }}
                            />
                          ) : (
                            <Typography
                              variant="caption"
                              sx={{
                                fontSize: '0.7rem',
                                lineHeight: 1.15,
                                textAlign: 'center',
                                wordBreak: 'break-word',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                display: '-webkit-box',
                                WebkitLineClamp: 3,
                                WebkitBoxOrient: 'vertical'
                              }}
                            >
                              {card.content}
                            </Typography>
                          )}
                        </CardContent>
                      </Card>
                    )
                  })}
                </Box>
              </Paper>
            )}

            {(mode === 'select' || mode === 'teamPicker') && cards.length > 0 && (
              <Paper elevation={1} sx={{ p: 3, mb: 3, borderRadius: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2.5 }}>
                <Typography variant="body1" color="text.secondary">
                  {selectedCards.size > 0
                    ? mode === 'teamPicker'
                      ? 'Click cards below to add or remove from team selection'
                      : 'Click cards below to add or remove from the shuffle deck above'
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

            {(mode === 'select' || mode === 'teamPicker') && (
              <Grid container spacing={3} sx={{ minHeight: 200 }}>
                {cards.length === 0 ? (
                  <Grid item xs={12}>
                    <Typography
                      variant="h6"
                      color="text.secondary"
                      sx={{ textAlign: 'center', py: 7.5 }}
                    >
                      No cards yet. Add images or text to get started!
                    </Typography>
                  </Grid>
                ) : (
                  cards.map((card) => (
                    <Grid item xs={12} sm={6} md={4} key={card.id}>
                      <Card
                        onClick={() => toggleCardSelection(card.id)}
                        elevation={selectedCards.has(card.id) ? 4 : 2}
                        sx={{
                          position: 'relative',
                          minHeight: 200,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease',
                          border: 3,
                          borderColor: selectedCards.has(card.id) ? 'primary.main' : 'transparent',
                          bgcolor: selectedCards.has(card.id) ? 'action.selected' : 'background.paper',
                          ...(isShuffling && {
                            animation: 'shuffle 0.3s ease-in-out'
                          }),
                          '&:hover': {
                            transform: 'translateY(-5px)',
                            boxShadow: 4
                          }
                        }}
                      >
                        <Tooltip title="Delete card permanently" arrow>
                          <IconButton
                            onClick={(e) => {
                              e.stopPropagation()
                              removeCard(card.id)
                            }}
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
                                transform: 'scale(1.1)'
                              }
                            }}
                            size="small"
                          >
                            ✕
                          </IconButton>
                        </Tooltip>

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
                              pointerEvents: 'none'
                            }}
                          >
                            ✓
                          </Box>
                        )}

                        <CardContent sx={{ width: '100%', textAlign: 'center' }}>
                          {card.type === 'image' ? (
                            <Box>
                              <CardMedia
                                component="img"
                                image={card.content}
                                alt={card.name || 'Card image'}
                                sx={{
                                  maxWidth: '100%',
                                  maxHeight: 200,
                                  borderRadius: 2,
                                  objectFit: 'contain',
                                  mb: 1
                                }}
                              />
                              <Typography variant="body2" color="text.secondary" sx={{ wordBreak: 'break-word' }}>
                                {card.name}
                              </Typography>
                            </Box>
                          ) : (
                            <Typography variant="body1" sx={{ py: 2.5, wordBreak: 'break-word', lineHeight: 1.5 }}>
                              {card.content}
                            </Typography>
                          )}
                        </CardContent>
                      </Card>
                    </Grid>
                  ))
                )}
              </Grid>
            )}
          </Box>
          </Box>

        {/* Footer */}
        <Box sx={{ textAlign: 'center', mt: 6, pt: 5, borderTop: 2, borderColor: 'divider' }}>
          <Typography variant="body2" color="text.secondary">
            Perfect for shuffling small decks that are difficult to shuffle by hand
          </Typography>
        </Box>

        {/* Snackbar for notifications */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
            {snackbar.message}
          </Alert>
        </Snackbar>

        {/* Delete All Confirmation Dialog */}
        <Dialog
          open={deleteAllDialogOpen}
          onClose={cancelDeleteAll}
          aria-labelledby="delete-all-dialog-title"
          aria-describedby="delete-all-dialog-description"
        >
          <DialogTitle id="delete-all-dialog-title">
            Delete All Cards?
          </DialogTitle>
          <DialogContent>
            <DialogContentText id="delete-all-dialog-description">
              This will permanently delete ALL cards from your deck and local storage.
              This action cannot be undone. Are you sure you want to continue?
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={cancelDeleteAll} color="primary">
              Cancel
            </Button>
            <Button onClick={confirmDeleteAll} color="error" variant="contained" autoFocus>
              Delete All
            </Button>
          </DialogActions>
        </Dialog>
      </Paper>
    </Container>
  </ThemeProvider>
  )
}

export default App
