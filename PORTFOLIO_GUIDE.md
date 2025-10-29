# Portfolio Website Guide

## 🎨 Design Features

### Color Scheme
- Primary gradients: Blue (#6366f1) to Purple (#8b5cf6) to Pink
- Dark theme: Gray-900 background with Gray-800 sections
- Accent colors: Purple, Blue, Green, Orange for different sections

### Animations
All sections include:
- Fade-in animations on scroll
- Slide-up effects for content
- Hover effects on cards and buttons
- Scale transformations on interactive elements
- Staggered animations for list items

## 📱 Sections Overview

### 1. Navigation Bar
- Sticky navigation that changes appearance on scroll
- Smooth scrolling to sections
- Responsive mobile menu (hidden on small screens)
- Gradient logo text

### 2. Hero Section
- Animated blob background elements
- Large gradient text for name
- Call-to-action buttons with hover effects
- Scroll indicator at bottom

### 3. About Section
- Two-column layout (mobile stacks)
- Education card with purple border
- Key strengths grid with emojis
- Bio text with spacing

### 4. Skills Section
- 4 skill category cards
- Each card has:
  - Gradient icon background
  - Category title
  - List of skills with hover effects
- Responsive grid layout

### 5. Projects Section
- 4 project cards in grid
- Each card includes:
  - Gradient border on hover
  - Technology badges
  - Hover scale effect
  - Color-coded icons

### 6. Internships Section
- Timeline-style layout
- Each internship shows:
  - Period badge with gradient
  - Company name in purple
  - Description text
  - Hover slide animation

### 7. Contact Section
- Contact cards for email and phone
- Social media icons (GitHub, LinkedIn)
- Gradient backgrounds on hover
- Footer with copyright

## 🚀 How to Use

1. **Install dependencies**: `npm install`
2. **Run development**: `npm run dev`
3. **Build production**: `npm run build`

## ✏️ Customization

### Update Personal Information
Edit the following files:
- `src/components/About.jsx` - Education (line 40)
- `src/components/Contact.jsx` - Contact details (lines 4-5)
- `src/components/Internships.jsx` - Internship details
- `src/components/Projects.jsx` - Project details

### Change Colors
Update gradient classes in components:
- `from-blue-500 to-purple-600` - Main gradients
- `from-purple-500 to-pink-500` - Accent gradients
- Modify in `tailwind.config.js` for global changes

### Add More Sections
1. Create new component in `src/components/`
2. Import in `src/App.jsx`
3. Add to navigation in `src/components/Navbar.jsx`
4. Add section ID for smooth scrolling

## 📦 Technologies Used

- **React** - UI framework
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React Icons** - Icons
- **Vite** - Build tool

## 🌟 Key Features

✅ Fully responsive design
✅ Smooth scroll navigation
✅ Animated on-scroll effects
✅ Hover interactions
✅ Gradient color schemes
✅ Modern glassmorphism effects
✅ Performance optimized
✅ SEO friendly structure



