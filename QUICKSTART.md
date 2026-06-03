# ⚡ Quick Start Guide - Get Running in 5 Minutes

## Step 1: Prepare Your Computer (1 min)

Make sure you have **Node.js** installed:

1. Download from https://nodejs.org/
2. Choose the LTS (Long Term Support) version
3. Install it
4. Open terminal/command prompt and verify:
   ```bash
   node --version
   npm --version
   ```

## Step 2: Extract Files (1 min)

1. Extract all the provided files to a folder
2. Name it something like: `pesa-futsal-tournament`

## Step 3: Install Dependencies (2 min)

1. Open terminal/command prompt
2. Navigate to your project folder:
   ```bash
   cd path/to/pesa-futsal-tournament
   ```
3. Run:
   ```bash
   npm install
   ```
   (This downloads all required packages - takes 1-2 minutes)

## Step 4: Start the Website (1 min)

1. In the same terminal, run:
   ```bash
   npm start
   ```

2. Your browser will automatically open with the website at `http://localhost:3000`

3. You should see:
   - Header with navigation ✓
   - Hero section with tournament info ✓
   - Tournament statistics ✓
   - Fixtures and standings ✓
   - Sponsors section ✓
   - Footer with contact info ✓

## 🎉 Done! Your Website is Running!

---

## What Next?

### View Different Pages
- Click "STANDINGS" to see tournament standings
- Click "CONTACT" to view contact form
- Click "HOME" to go back

### Make Changes & See Live Updates

Edit any file and save - the website updates automatically!

**Example**: Edit `src/components/Hero.jsx`
- Change text: `FUTSAL TOURNAMENT` to `SOCCER TOURNAMENT`
- Save the file
- Website updates instantly! ✨

### Edit Tournament Data

Edit `src/data/standings.js` to update team names and scores:
```javascript
{
  position: 1,
  team: "Your Team Name",  // Change this
  played: 16,               // Change this
  won: 15,                  // Change this
  // ... etc
}
```

Save and see updates instantly!

---

## Common Terminal Commands

| Command | What it does |
|---------|-------------|
| `npm start` | Starts website (Ctrl+C to stop) |
| `npm run build` | Creates production version |
| `npm install [package]` | Installs a new package |
| `cd [folder]` | Opens a folder |
| `dir` or `ls` | Lists files in folder |

---

## If Something Goes Wrong

### Website won't start
```bash
# Stop the running website (press Ctrl+C)
# Then try:
npm start
```

### Port 3000 already in use
```bash
# The website runs on port 3000
# If that's busy, stop other sites or:
# Use a different port:
PORT=3001 npm start
# Then go to http://localhost:3001
```

### npm install fails
```bash
# Clear cache and try again
npm cache clean --force
npm install
```

---

## Folder Organization

```
Your Project Folder/
├── src/              ← Edit these files (React components)
│   ├── components/   ← Headers, sections, etc.
│   ├── pages/        ← Full pages
│   ├── data/         ← Tournament data
│   └── styles/       ← CSS styles
├── public/           ← Website files
├── package.json      ← Project config (don't edit)
└── README.md         ← Documentation
```

---

## Customization Quick Tips

### Change Website Colors
Edit `src/styles/index.css`:
```css
:root {
  --primary-dark: #001f3f;    /* Dark blue */
  --accent-gold: #d4af37;     /* Gold */
  /* Change these colors */
}
```

### Change Website Title
Edit `public/index.html`:
```html
<title>PESA - Futsal Tournament</title>  ← Change this
```

### Update Contact Information
Edit `src/components/Footer.jsx` and find:
```jsx
<span>+977-1234-5678</span>         ← Your phone
<span>contact@pesa.org</span>       ← Your email
```

### Add Team Names
Edit `src/data/standings.js` and add team names in the groups

---

## Deploy Your Website (Optional)

### Deploy to Netlify (FREE & EASY)

1. Go to https://netlify.com
2. Sign up with GitHub or Email
3. Connect your project folder
4. Netlify automatically builds and deploys!
5. You get a free URL: `yoursite.netlify.app`

### Or Deploy to Vercel (Also FREE)

1. Go to https://vercel.com
2. Connect your project
3. One-click deployment!

---

## File Guide

| File | Purpose |
|------|---------|
| `src/App.jsx` | Main app file with routing |
| `src/components/Header.jsx` | Navigation bar |
| `src/components/Hero.jsx` | Main banner |
| `src/data/standings.js` | Tournament standings data |
| `src/data/fixtures.js` | Match fixtures data |
| `public/index.html` | Main HTML file |
| `package.json` | Project settings |

---

## Useful Resources

- **React Docs**: https://react.dev
- **Deployment Help**: https://create-react-app.dev
- **CSS Guide**: https://developer.mozilla.org/en-US/docs/Web/CSS
- **JavaScript**: https://developer.mozilla.org/en-US/docs/Web/JavaScript

---

## Stop & Restart

```bash
# To stop the website:
# Press Ctrl+C in terminal

# To start again:
npm start
```

---

## 🎯 You're All Set!

Your PESA Futsal Tournament website is ready to use!

- ✅ Website running locally
- ✅ All components working
- ✅ Data ready to update
- ✅ Fully responsive
- ✅ Ready to deploy

### Next Steps:
1. Customize with your data
2. Update colors/text
3. Test on different devices
4. Deploy to the internet

---

**Happy building! ⚽🚀**

For detailed help, see:
- `README.md` - Full documentation
- `SETUP_GUIDE.md` - Advanced setup
- `FILE_STRUCTURE.md` - Complete structure overview
