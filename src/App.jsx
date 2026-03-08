import { useState, useEffect } from 'react'
import WorkspacesPage from './WorkspacesPage'
import './App.css'

function App() {
  const [currentWorkspace, setCurrentWorkspace] = useState(null)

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
  const [mode, setMode] = useState('select') // 'select' or 'draw'
  const [drawQuantity, setDrawQuantity] = useState('')
  const [drawnCards, setDrawnCards] = useState([])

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
      alert('You need at least 2 cards selected to shuffle!')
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
      alert('Please enter a valid number of cards to draw!')
      return
    }

    if (quantity > cards.length) {
      alert(`You only have ${cards.length} cards in your deck!`)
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

  // Clear all cards
  const clearAll = () => {
    if (cards.length > 0 && window.confirm('⚠️ WARNING: This will permanently delete ALL cards from your deck and local storage.\n\nThis action cannot be undone. Are you sure you want to continue?')) {
      setCards([])
      setSelectedCards(new Set())
      setShuffledOrder([])
      if (currentWorkspace) {
        localStorage.removeItem(`shufflerCards-${currentWorkspace.id}`)
      }
    }
  }

  const handleBackToWorkspaces = () => {
    setCurrentWorkspace(null)
  }

  const handleSelectWorkspace = (workspace) => {
    setCurrentWorkspace(workspace)
  }

  // Show workspaces page if no workspace is selected
  if (!currentWorkspace) {
    return <WorkspacesPage onSelectWorkspace={handleSelectWorkspace} />
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <button onClick={handleBackToWorkspaces} className="back-button" title="Back to Workspaces">
            ← Workspaces
          </button>
          <div className="header-text">
            <h1>🎴 Card Shuffler</h1>
            <p className="subtitle">Workspace: {currentWorkspace.name}</p>
          </div>
        </div>
      </header>

      <main className="main-content">
        {/* Upload Section */}
        <section className="upload-section">
          <h2>Add Cards to Your Deck</h2>

          <div className="upload-controls">
            <div className="upload-group">
              <label htmlFor="image-upload" className="upload-button">
                📷 Upload Images
              </label>
              <input
                type="file"
                id="image-upload"
                accept="image/*"
                multiple
                onChange={handleImageUpload}
                className="file-input"
              />
            </div>

            <div className="upload-group text-group">
              <input
                type="text"
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Enter card text..."
                className="text-input"
              />
              <button onClick={handleAddText} className="button add-btn">
                ➕ Add Text Card
              </button>
            </div>
          </div>
        </section>

        {/* Cards Display Section */}
        <section className="cards-section">
          <div className="section-header">
            <h2>Your Deck (<span className="card-count">{cards.length}</span> cards)</h2>
            <div className="action-buttons">
              {mode === 'select' ? (
                <>
                  <button
                    onClick={shuffleDeck}
                    className="button shuffle-btn"
                    disabled={isShuffling || selectedCards.size < 2}
                  >
                    {isShuffling ? '🔄 Shuffling...' : `🔀 Shuffle Selected (${selectedCards.size}) 7x`}
                  </button>
                  <button
                    onClick={() => setMode('draw')}
                    className="button secondary-btn"
                    disabled={cards.length === 0}
                  >
                    🎲 Switch to Draw Mode
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => setMode('select')}
                    className="button secondary-btn"
                  >
                    ← Back to Select Mode
                  </button>
                </>
              )}
              <button
                onClick={clearAll}
                className="button danger-btn"
                disabled={cards.length === 0}
                title="Permanently delete all cards from local storage"
              >
                🗑️ Delete All Cards
              </button>
            </div>
          </div>

          {/* Draw Mode Section */}
          {mode === 'draw' && (
            <div className="draw-mode-section">
              <div className="draw-controls">
                <h3>Draw Random Cards</h3>
                <p className="draw-description">
                  Enter the number of cards you want to draw. The deck will be shuffled 7 times and then the specified quantity will be drawn.
                </p>
                <div className="draw-input-group">
                  <input
                    type="number"
                    min="1"
                    max={cards.length}
                    value={drawQuantity}
                    onChange={(e) => setDrawQuantity(e.target.value)}
                    placeholder={`Enter quantity (1-${cards.length})`}
                    className="draw-quantity-input"
                  />
                  <button
                    onClick={drawCards}
                    className="button shuffle-btn"
                    disabled={isShuffling || !drawQuantity}
                  >
                    {isShuffling ? '🔄 Drawing...' : '🎲 Draw Cards'}
                  </button>
                </div>
              </div>

              {drawnCards.length > 0 && (
                <div className="drawn-cards-section">
                  <h3 className="drawn-cards-title">Drawn Cards ({drawnCards.length})</h3>
                  <div className="drawn-cards-container">
                    {drawnCards.map((cardId) => {
                      const card = cards.find(c => c.id === cardId)
                      if (!card) return null

                      return (
                        <div key={card.id} className="drawn-card">
                          {card.type === 'image' ? (
                            <div className="drawn-card-image-container">
                              <img
                                src={card.content}
                                alt={card.name || 'Card image'}
                                className="drawn-card-image"
                              />
                              <p className="drawn-card-name">{card.name}</p>
                            </div>
                          ) : (
                            <div className="drawn-card-text">
                              <p>{card.content}</p>
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Selected Cards Deck Area (Select Mode Only) */}
          {mode === 'select' && selectedCards.size > 0 && (
            <div className="selected-deck-section">
              <h3 className="selected-deck-title">Selected Cards to Shuffle ({selectedCards.size})</h3>
              <div className="selected-cards-container">
                {shuffledOrder.map((cardId) => {
                  const card = cards.find(c => c.id === cardId)
                  if (!card) return null

                  return (
                    <div
                      key={card.id}
                      className={`selected-card ${isShuffling ? 'shuffling' : ''}`}
                    >
                      <button
                        className="selected-card-remove"
                        onClick={() => toggleCardSelection(card.id)}
                        aria-label="Remove from selection"
                      >
                        ✕
                      </button>

                      {card.type === 'image' ? (
                        <div className="selected-card-image-container">
                          <img
                            src={card.content}
                            alt={card.name || 'Card image'}
                            className="selected-card-image"
                          />
                        </div>
                      ) : (
                        <div className="selected-card-text">
                          <p>{card.content}</p>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {mode === 'select' && cards.length > 0 && (
            <div className="selection-controls">
              <p className="selection-info">
                {selectedCards.size > 0
                  ? 'Click cards below to add or remove from the shuffle deck above'
                  : 'Click cards below to select them for shuffling'}
              </p>
              <div className="selection-buttons">
                <button onClick={selectAll} className="button secondary-btn">
                  ✓ Select All
                </button>
                <button
                  onClick={deselectAll}
                  className="button secondary-btn"
                  disabled={selectedCards.size === 0}
                >
                  ✕ Deselect All
                </button>
              </div>
            </div>
          )}

          {mode === 'select' && (
          <div className="cards-grid">
            {cards.length === 0 ? (
              <p className="empty-message">No cards yet. Add images or text to get started!</p>
            ) : (
              cards.map((card) => (
                <div
                  key={card.id}
                  className={`card ${isShuffling ? 'shuffling' : ''} ${selectedCards.has(card.id) ? 'selected' : ''}`}
                  onClick={() => toggleCardSelection(card.id)}
                >
                  <button
                    className="remove-btn"
                    onClick={(e) => {
                      e.stopPropagation()
                      removeCard(card.id)
                    }}
                    aria-label="Remove card"
                  >
                    ✕
                  </button>

                  {selectedCards.has(card.id) && (
                    <div className="selection-indicator">✓</div>
                  )}

                  {card.type === 'image' ? (
                    <div className="card-image-container">
                      <img
                        src={card.content}
                        alt={card.name || 'Card image'}
                        className="card-image"
                      />
                      <p className="image-name">{card.name}</p>
                    </div>
                  ) : (
                    <div className="card-text">
                      <p>{card.content}</p>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
          )}
        </section>
      </main>

      <footer className="footer">
        <p>Perfect for shuffling small decks that are difficult to shuffle by hand</p>
      </footer>
    </div>
  )
}

export default App
