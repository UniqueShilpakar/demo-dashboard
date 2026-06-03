# PESA Futsal Tournament Website

A modern, fully responsive React website for the Prabhat English Secondary School Futsal Tournament.

## 📁 Folder Structure

```
pesa-futsal-tournament/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Header.css
│   │   ├── Hero.jsx
│   │   ├── Hero.css
│   │   ├── Statistics.jsx
│   │   ├── Statistics.css
│   │   ├── Fixtures.jsx
│   │   ├── Fixtures.css
│   │   ├── Standings.jsx
│   │   ├── Standings.css
│   │   ├── Sponsors.jsx
│   │   ├── Sponsors.css
│   │   ├── Footer.jsx
│   │   └── Footer.css
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Standings.jsx
│   │   ├── Gallery.jsx
│   │   ├── Contact.jsx
│   │   └── Pages.css
│   ├── data/
│   │   ├── standings.js
│   │   └── fixtures.js
│   ├── styles/
│   │   └── index.css
│   ├── App.jsx
│   ├── index.jsx
│   └── App.css
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Navigate to the project directory:**
```bash
cd pesa-futsal-tournament
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the development server:**
```bash
npm start
```

4. **Open your browser:**
Navigate to `http://localhost:3000`

## 📦 Build for Production

```bash
npm run build
```

This creates a production-ready build in the `build/` folder.

## 🎨 Features

### Components
- **Header**: Navigation bar with logo and menu
- **Hero**: Eye-catching banner with tournament info
- **Statistics**: Tournament stats cards
- **Fixtures**: Upcoming and completed matches
- **Standings**: Group-wise tournament standings
- **Sponsors**: Sponsorship section
- **Footer**: Contact info and social links

### Pages
- **Home**: Main landing page with all sections
- **Standings**: Dedicated standings page with group tabs
- **Gallery**: Image gallery placeholder
- **Contact**: Contact form and information

## 🎯 Key Features

1. **Responsive Design**: Works perfectly on desktop, tablet, and mobile
2. **Dark Theme**: Professional dark blue color scheme with gold accents
3. **Smooth Animations**: Fade-in and slide-in animations
4. **Interactive Elements**: Hover effects and transitions
5. **Data Management**: Easy to update standings and fixtures
6. **SEO Friendly**: Semantic HTML and proper metadata
7. **Accessibility**: ARIA labels and semantic elements

## 📊 Data Files

### standings.js
Contains tournament standings data for all groups (A, B, C, D) with:
- Team names
- Matches played/won/drawn/lost
- Goals for/against
- Goal difference
- Points

### fixtures.js
Contains match fixtures with:
- Team names
- Date and time
- Venue
- Status (upcoming/finished)
- Scores

## 🎨 Color Scheme

```css
Primary Dark: #001f3f
Secondary Dark: #003d7a
Accent Gold: #d4af37
Accent Light: #f0ad00
White: #ffffff
Text Light: #e0e0e0
```

## 🛠️ Customization

### Update Tournament Data
Edit files in `src/data/` to update standings and fixtures.

### Change Colors
Modify CSS variables in `src/styles/index.css`:
```css
:root {
  --primary-dark: #001f3f;
  --accent-gold: #d4af37;
  /* ... other variables */
}
```

### Add New Pages
1. Create a new file in `src/pages/`
2. Add route in `App.jsx`
3. Update navigation in `Header.jsx`

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: 480px - 767px
- **Small Mobile**: Below 480px

## 🔧 Technologies Used

- **React 18**: UI library
- **React Router DOM**: Navigation and routing
- **Lucide React**: Icons
- **CSS3**: Styling and animations

## 📝 License

This project is open source and available under the MIT License.

## 👥 Contributing

Contributions are welcome! Feel free to fork this project and submit pull requests.

## 📧 Contact

For questions or support, contact the PESA tournament organizers at contact@pesa.org

---

**Happy coding! 🚀⚽**
