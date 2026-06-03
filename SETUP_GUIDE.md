# PESA Futsal Tournament - Setup & Deployment Guide

## 📋 Quick Setup

### Step 1: Extract Files
Extract all the provided files to a folder on your computer.

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Start Development Server
```bash
npm start
```

The website will open at `http://localhost:3000`

---

## 📂 Directory Guide

### `/public`
- `index.html` - Main HTML file

### `/src`

#### `/components`
All React components and their styling:
- **Header**: Navigation and branding
- **Hero**: Main banner section
- **Statistics**: Tournament stats display
- **Fixtures**: Match schedule
- **Standings**: Group standings tables
- **Sponsors**: Sponsorship section
- **Footer**: Footer with contact info

#### `/pages`
Full page components:
- **Home**: Main landing page
- **Standings**: Dedicated standings page
- **Gallery**: Image gallery page
- **Contact**: Contact form page

#### `/data`
- `standings.js`: Tournament standings data
- `fixtures.js`: Match fixtures data

#### `/styles`
- `index.css`: Global styles and variables

### Root Files
- `App.jsx`: Main app component with routing
- `index.jsx`: React entry point
- `package.json`: Project dependencies

---

## 🎯 Customization Guide

### 1. Update Tournament Data

**Edit `src/data/standings.js`:**
```javascript
groupA: [
  {
    position: 1,
    team: "Your Team Name",
    played: 16,
    won: 15,
    // ... other fields
  }
]
```

**Edit `src/data/fixtures.js`:**
```javascript
{
  id: 1,
  teamA: "Team A Name",
  teamB: "Team B Name",
  date: "2025-06-15",
  time: "14:00",
  venue: "Venue Name",
  status: "upcoming",
  scoreA: null,
  scoreB: null
}
```

### 2. Change Logo and Branding

**Edit `src/components/Header.jsx`:**
```jsx
<span className="logo-text">YOUR TEXT</span>
```

### 3. Update Colors

**Edit `src/styles/index.css`:**
```css
:root {
  --primary-dark: #001f3f;      /* Main dark blue */
  --accent-gold: #d4af37;       /* Gold accent */
  --secondary-dark: #003d7a;    /* Secondary dark */
  /* ... customize colors */
}
```

### 4. Modify Contact Information

**Edit `src/components/Footer.jsx`:**
```jsx
<span>+977-1234-5678</span>
<span>contact@pesa.org</span>
```

### 5. Add Team Logos

Replace placeholder sponsor logos in `src/components/Sponsors.jsx` by adding image URLs.

---

## 🚀 Deployment

### Option 1: Deploy to Netlify (Recommended)

1. **Create a Netlify account** at https://netlify.com
2. **Build the project:**
   ```bash
   npm run build
   ```
3. **Drag & drop the `build` folder** to Netlify
4. **Your site is live!**

### Option 2: Deploy to Vercel

1. **Create a Vercel account** at https://vercel.com
2. **Connect your Git repository** or upload files
3. **Vercel automatically builds and deploys**

### Option 3: Deploy to GitHub Pages

1. **Add to package.json:**
   ```json
   "homepage": "https://yourusername.github.io/pesa-futsal"
   ```

2. **Install gh-pages:**
   ```bash
   npm install --save-dev gh-pages
   ```

3. **Add deploy scripts to package.json:**
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d build"
   ```

4. **Deploy:**
   ```bash
   npm run deploy
   ```

---

## 📱 Testing Responsive Design

Press `F12` in your browser and toggle device toolbar to test:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (480px - 767px)
- Small Mobile (<480px)

---

## 🔍 SEO Optimization

Edit `public/index.html` to update:
- `<title>`: Page title
- `<meta name="description">`: Page description
- Meta keywords and social sharing tags

---

## 🎨 Design Customization

### Typography
The site uses system fonts. To use Google Fonts, add to `public/index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@400;700&display=swap" rel="stylesheet">
```

Then update in `src/styles/index.css`:
```css
body {
  font-family: 'YourFont', sans-serif;
}
```

### Animations
Adjust animation timing in component CSS files:
```css
animation: fadeInUp 0.6s ease forwards;  /* Change 0.6s to your preferred duration */
```

---

## 🐛 Troubleshooting

### Port 3000 Already in Use
```bash
# On Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# On Mac/Linux
lsof -i :3000
kill -9 <PID>
```

### Dependencies Not Installing
```bash
# Clear npm cache
npm cache clean --force

# Reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
# Clear build folder
rm -rf build

# Rebuild
npm run build
```

---

## 📊 Performance Optimization

The site is already optimized with:
- CSS-only animations (faster than JavaScript)
- Minimal dependencies
- Responsive images and media queries
- Lazy loading support (can be added)

---

## 🔐 Security Notes

- Never commit sensitive data (API keys, passwords) to git
- Use environment variables for sensitive config
- Keep dependencies updated: `npm update`

---

## 📞 Support

For issues or questions:
1. Check the README.md file
2. Review component comments
3. Consult React documentation at https://react.dev

---

**Good luck with your tournament website! ⚽🏆**
