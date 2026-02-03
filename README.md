# 💖 Valentine's Day Proposal App

A beautiful, romantic React application to ask that special someone to be your Valentine! Features playful interactions, smooth animations, and a loving design.

## ✨ Features

- **Interactive Proposal Page**: 
  - The "No" button runs away when your girlfriend tries to hover on it
  - The "Yes" button grows bigger with each dodge attempt
  - Cute messages appear when she tries to click "No"
  - Celebration hearts animation when "Yes" is clicked

- **Romantic Yes Page**:
  - Confetti celebration
  - Love letter with customizable content
  - Photo placeholder for your memories
  - Animated floating hearts
  - Beautiful gradient backgrounds

- **Modern UI/UX**:
  - Smooth Framer Motion animations
  - Responsive design for all devices
  - Custom romantic color palette
  - Lovely fonts (Pacifico & Quicksand)
  - Glassmorphism effects

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd valentine-proposal
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## 📸 Adding Your Photos

1. Create an `assets` folder inside `src`:
```bash
mkdir src/assets
```

2. Add your photos to the `src/assets` folder

3. Import and use them in `YesPage.jsx`:
```jsx
import yourPhoto from '../assets/your-photo.jpg';

// Replace the photo placeholder with:
<img src={yourPhoto} alt="Our memories" className="love-photo" />
```

## 🎨 Customization

### Change Colors
Edit the CSS variables in `src/styles/index.css`:
```css
:root {
  --primary-pink: #ff6b9d;
  --secondary-pink: #ffc1e3;
  /* Add your custom colors */
}
```

### Modify Messages
In `ProposalPage.jsx`, update the `messages` array:
```javascript
const messages = [
  "Your custom message 1",
  "Your custom message 2",
  // Add more messages
];
```

### Update Love Letter Content
Edit the text in `YesPage.jsx` to personalize your message.

## 📦 Building for Production

```bash
npm run build
```

The built files will be in the `dist` folder, ready to deploy!

## 🌐 Deployment

You can deploy this app to:
- **Vercel**: `npm i -g vercel && vercel`
- **Netlify**: Drag and drop the `dist` folder
- **GitHub Pages**: Use `gh-pages` package

## 🛠️ Tech Stack

- **React** - UI library
- **Vite** - Build tool
- **React Router** - Navigation
- **Framer Motion** - Animations
- **React Confetti** - Celebration effects

## 💝 Tips for Best Results

1. Test on mobile devices for responsiveness
2. Add personal photos for a more intimate touch
3. Customize the love letter with your own words
4. Consider recording her reaction! 📹

## 📱 Mobile Responsive

The app is fully responsive and works beautifully on:
- Desktop computers
- Tablets
- Mobile phones

## ❤️ Made with Love

This project was created with love to help you express your feelings in a creative and memorable way!

Good luck! 💕🎉
