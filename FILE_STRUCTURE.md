# Project Structure Overview

## Complete Folder Structure

```
pesa-futsal-tournament/
│
├── public/
│   └── index.html                    # HTML entry point
│
├── src/
│   ├── components/                   # Reusable React components
│   │   ├── Header.jsx               # Navigation header
│   │   ├── Header.css               # Header styles
│   │   ├── Hero.jsx                 # Hero banner section
│   │   ├── Hero.css                 # Hero styles
│   │   ├── Statistics.jsx           # Tournament stats cards
│   │   ├── Statistics.css           # Stats styles
│   │   ├── Fixtures.jsx             # Match fixtures display
│   │   ├── Fixtures.css             # Fixtures styles
│   │   ├── Standings.jsx            # Tournament standings
│   │   ├── Standings.css            # Standings styles
│   │   ├── Sponsors.jsx             # Sponsors section
│   │   ├── Sponsors.css             # Sponsors styles
│   │   ├── Footer.jsx               # Footer with contact info
│   │   └── Footer.css               # Footer styles
│   │
│   ├── pages/                        # Full page components
│   │   ├── Home.jsx                 # Home page (all sections)
│   │   ├── Standings.jsx            # Dedicated standings page
│   │   ├── Gallery.jsx              # Gallery page
│   │   ├── Contact.jsx              # Contact form page
│   │   └── Pages.css                # Page styles
│   │
│   ├── data/                         # Data files
│   │   ├── standings.js             # Tournament standings data
│   │   └── fixtures.js              # Match fixtures data
│   │
│   ├── styles/                       # Global styles
│   │   └── index.css                # Global CSS & variables
│   │
│   ├── App.jsx                       # Main app with routing
│   └── index.jsx                     # React entry point
│
├── .gitignore                        # Git ignore file
├── package.json                      # Project dependencies
├── README.md                         # Project documentation
├── SETUP_GUIDE.md                    # Setup & deployment guide
└── FILE_STRUCTURE.md                 # This file

```

## File Descriptions

### Core Files

**package.json**
- Contains all project dependencies
- Run `npm install` to install all packages
- Scripts: `npm start` (dev), `npm build` (production)

**src/App.jsx**
- Main application component
- Sets up React Router for navigation
- Renders Header, pages, and Footer

**src/index.jsx**
- React entry point
- Mounts App component to DOM

**public/index.html**
- HTML template
- Where React renders the app

### Components (Reusable UI Elements)

**Header**
- Navigation bar with menu
- Logo and branding
- Responsive mobile menu
- 200 lines of code

**Hero**
- Main banner section
- Tournament title and description
- Call-to-action buttons
- SVG player illustration
- 100 lines of code

**Statistics**
- 4 stat cards (teams, matches, etc.)
- Icon displays
- Hover animations
- 50 lines of code

**Fixtures**
- Upcoming matches section
- Finished matches section
- Match cards with details
- Date, time, venue, score
- 100 lines of code

**Standings**
- Group tabs (A, B, C, D)
- Tournament standings table
- Team positions and stats
- Interactive tabs
- 80 lines of code

**Sponsors**
- Sponsor logo grid
- Hover effects
- Responsive layout
- 30 lines of code

**Footer**
- Contact information
- Social media links
- Quick navigation
- Copyright info
- 100 lines of code

### Pages (Full Page Components)

**Home**
- Combines all components
- Landing page layout
- ~20 lines of code

**Standings**
- Dedicated standings page
- Page header
- Full standings component
- ~30 lines of code

**Gallery**
- Image gallery grid
- Placeholder items
- ~40 lines of code

**Contact**
- Contact form
- Contact information
- Form validation
- Success message
- ~100 lines of code

### Data Files

**standings.js**
- GroupA, B, C, D standings
- Team names and statistics
- Each team has: position, played, won, draw, lost, GF, GA, GD, points
- ~100 lines

**fixtures.js**
- 6 sample matches
- Tournament stats
- Upcoming and finished matches
- Dates, times, venues, scores
- ~50 lines

### Styling

**src/styles/index.css**
- Global CSS variables
- Color scheme definition
- Typography settings
- Button styles
- Animation definitions
- Utility classes
- Responsive breakpoints
- ~300 lines

**Component CSS Files**
- Each component has its own CSS
- Responsive design built-in
- Smooth animations
- Dark theme with gold accents
- ~200 lines per file (avg)

---

## Key Features

### 🎨 Design
- Dark blue theme (#001f3f)
- Gold accents (#d4af37)
- Professional and modern
- Fully responsive

### 🎯 Functionality
- Tournament standings display
- Match fixtures tracking
- Contact form submission
- Gallery placeholder
- Social media links

### 📱 Responsive Design
- Desktop: 1024px+
- Tablet: 768-1023px
- Mobile: 480-767px
- Small Mobile: <480px

### ⚡ Performance
- CSS-only animations
- Minimal JavaScript
- Fast load times
- SEO friendly

### 🔧 Customization
- Easy data updates
- Color variable system
- Component-based architecture
- Reusable components

---

## Total Code Statistics

- **Total Components**: 7 (Header, Hero, Statistics, Fixtures, Standings, Sponsors, Footer)
- **Total Pages**: 4 (Home, Standings, Gallery, Contact)
- **Total CSS Files**: 13 (1 global + 12 component-specific)
- **Total Data Files**: 2 (standings, fixtures)
- **Total Lines of Code**: ~2000+ (including CSS)

---

## Dependencies Used

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.14.0",
  "lucide-react": "^0.263.1"
}
```

- **React**: UI library
- **React Router**: Navigation
- **Lucide React**: Icon library
- **react-scripts**: Build tools

---

## How to Use This Structure

1. **To add new sections**: Create a new component in `src/components/`
2. **To add new pages**: Create a new file in `src/pages/` and add route in `App.jsx`
3. **To update data**: Modify `src/data/standings.js` or `fixtures.js`
4. **To change colors**: Update CSS variables in `src/styles/index.css`
5. **To modify styling**: Edit component-specific CSS files

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm start

# 3. Open browser to http://localhost:3000

# 4. Make changes and see live updates

# 5. Build for production
npm run build
```

---

**Everything is organized, documented, and ready to use! 🚀**
