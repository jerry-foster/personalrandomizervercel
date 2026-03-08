# 🎴 Card Shuffler

A React-based web application for shuffling small decks of game cards. Perfect for shuffling cards that are difficult to shuffle by hand (like 6-card decks). Upload images or add text, then shuffle your deck 7 times with a single click.

## Features

- 🗂️ **Workspaces**: Organize cards into separate workspaces with independent storage
- 📷 **Image Upload**: Upload multiple images at once to create image cards
- 📝 **Text Cards**: Add custom text cards to your deck
- 💾 **Local Storage**: All cards are automatically saved to your browser's local storage per workspace
- 🎯 **Card Selection**: Select specific cards to shuffle within each workspace
- 🔀 **7x Shuffle**: Shuffle your deck 7 times using the Fisher-Yates algorithm
- 🗑️ **Easy Management**: View all cards and remove individual cards or clear the entire deck
- 📱 **Responsive Design**: Works on desktop, tablet, and mobile devices

## How to Run the Website

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed (version 14 or higher recommended).

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser**:
   The terminal will show you the local URL (typically `http://localhost:5173`). Open this URL in your web browser.

### Building for Production

To create a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## How to Use the Site

### Creating and Managing Workspaces

When you first open the app, you'll see the Workspaces page where you can organize your card decks.

1. **Create a New Workspace**:
   - Enter a name for your workspace (or leave blank for automatic naming)
   - Click "Create Workspace"
   - Each workspace stores its own independent collection of cards

2. **Load a Workspace**:
   - Click "Load Workspace" on any existing workspace card
   - This takes you to the card shuffler with that workspace's cards

3. **Manage Workspaces**:
   - Click the ✏️ button to rename a workspace
   - Click the 🗑️ button to delete a workspace and ALL its cards
   - Click "Delete All Workspaces" to remove all workspaces and their cards

4. **Navigate Between Pages**:
   - Click "← Workspaces" at the top of the shuffler to return to the workspace selection page

### Adding Cards to Your Workspace

1. **Upload Image Cards**:
   - Click the "📷 Upload Images" button
   - Select one or multiple image files from your computer
   - The images will appear as cards in your deck

2. **Add Text Cards**:
   - Type your text in the input field
   - Click "➕ Add Text Card" or press Enter
   - The text will appear as a card in your deck

### Managing Your Deck

- **View Your Cards**: All cards are displayed in a grid at the bottom
- **Card Counter**: See how many cards are in your deck at any time
- **Select Cards**: Click on any card in the main grid to add it to the shuffle deck (appears as a small card in the purple section)
- **Selected Deck Display**: Selected cards appear at reduced size in a special purple section between the shuffle button and selection controls
- **Select All / Deselect All**: Use the buttons to quickly select or deselect all cards
- **Remove from Selection**: Click the ✕ button on cards in the purple selected deck section to remove them from the shuffle
- **Remove Individual Cards**: Click the ✕ button in the top-right corner of any card in the main grid to permanently delete it from your deck and local storage
- **Delete All Cards**: Click the "🗑️ Delete All Cards" button to permanently remove ALL cards from your deck and local storage (you'll receive a warning confirmation)

### Shuffling

1. **Select cards to shuffle**:
   - Click on cards in the main grid to add them to the shuffle deck
   - Selected cards appear at reduced size in the purple "Selected Cards to Shuffle" section
   - You can also use the "Select All" button

2. **Shuffle the selected deck**:
   - Click the "🔀 Shuffle Selected (X) 7x" button
   - You need at least 2 cards selected to shuffle
   - Watch the animation as your selected cards are randomized 7 times
   - Only the cards in the purple section will be shuffled

3. **Remove cards from shuffle deck**:
   - Click the ✕ button on any card in the purple section to remove it from the shuffle
   - Or use the "Deselect All" button to clear the entire selection

The shuffle uses the Fisher-Yates algorithm for true randomization, mimicking thorough physical card shuffling.

### Data Persistence

- **Workspace Storage**: Each workspace stores its cards independently in your browser's local storage
- **Automatic Saving**: All your cards are automatically saved to local storage when you add, remove, or modify them
- **Persistence**: Your decks will persist even if you close the browser or refresh the page
- **Browser Specific**: Each browser has its own storage, so cards won't sync between different browsers
- **Local Only**: Data is stored locally on your device only - nothing is sent to any server
- **Workspace Deletion**: Deleting a workspace permanently removes all associated cards from local storage

## Technical Details

### Technologies Used

- **React 18**: Modern React with hooks
- **Vite**: Fast build tool and development server
- **Local Storage API**: Browser-based data persistence
- **Fisher-Yates Algorithm**: Proven shuffling algorithm for true randomization

### Shuffle Algorithm

The app uses the Fisher-Yates shuffle algorithm, which provides uniform random distribution. The deck is shuffled 7 times to thoroughly randomize the cards, mimicking professional card shuffling techniques.

### Storage Limits

- Images are stored as base64-encoded data URLs
- Browser local storage typically has a limit of 5-10MB
- For best performance, use reasonably sized images (under 1MB each)
- If you reach storage limits, remove some cards before adding more

## Browser Compatibility

Works on all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## Troubleshooting

**Cards not saving?**
- Check that your browser allows local storage
- Make sure you're not in private/incognito mode
- Try clearing your browser cache and reloading

**Images not loading?**
- Ensure image files are in a supported format (JPG, PNG, GIF, etc.)
- Check that images aren't too large (keep under 1MB for best performance)

**Shuffle button disabled?**
- You need at least 2 cards in your deck to shuffle
- Wait for the current shuffle animation to complete

## License

MIT License - feel free to use and modify as needed.

## Support

For issues or questions, please create an issue in the repository.

---

Enjoy shuffling your cards! 🎴✨
