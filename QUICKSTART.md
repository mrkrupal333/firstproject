# 🚀 Quick Start Guide

## Get Running in 3 Steps!

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

### Step 3: Open in Browser
Visit: `http://localhost:5173`

---

## 📁 Project Structure

```
valentine-proposal/
├── src/
│   ├── components/
│   │   ├── ProposalPage.jsx      # Main proposal page (question)
│   │   ├── ProposalPage.css      # Styles for proposal page
│   │   ├── YesPage.jsx            # Success page (after clicking Yes)
│   │   └── YesPage.css            # Styles for yes page
│   ├── assets/                    # Put your photos here! 📸
│   ├── styles/
│   │   └── index.css              # Global styles
│   ├── App.jsx                    # Main app with routes
│   └── main.jsx                   # Entry point
├── index.html
├── package.json
└── vite.config.js
```

---

## 🎯 How It Works

1. **First Page (Proposal)**:
   - Shows "Will You Be My Valentine?" question
   - "Yes" button that grows bigger
   - "No" button that runs away from cursor
   - Cute messages when trying to click "No"
   - Celebration animation on "Yes" click

2. **Second Page (Yes Page)**:
   - Confetti celebration
   - Romantic love letter
   - Space for your photos
   - Animated hearts and decorations

---

## ✏️ Quick Customizations

### Add Your Photos
1. Create `src/assets` folder if it doesn't exist
2. Add your photos (JPG, PNG, etc.)
3. Import in `YesPage.jsx`:
   ```javascript
   import myPhoto from '../assets/my-photo.jpg';
   ```
4. Replace placeholder with:
   ```jsx
   <img src={myPhoto} alt="Us" style={{width: '100%', borderRadius: '20px'}} />
   ```

### Change the Question
In `ProposalPage.jsx`, line ~67:
```javascript
Will You Be My Valentine?
```

### Edit Love Letter
In `YesPage.jsx`, update the paragraphs around lines 90-110

### Customize "No" Button Messages
In `ProposalPage.jsx`, lines ~13-20:
```javascript
const messages = [
  "Your custom message here!",
  // Add more messages
];
```

---

## 🎨 Color Scheme

The app uses a romantic pink/rose theme:
- Primary Pink: `#ff6b9d`
- Secondary Pink: `#ffc1e3`
- Accent Rose: `#ff8fab`
- Soft Peach: `#ffe5ec`

Change these in `src/styles/index.css`

---

## 📱 Testing on Mobile

1. Find your local IP address:
   - Windows: `ipconfig`
   - Mac/Linux: `ifconfig` or `ip addr`

2. Make sure your phone is on the same WiFi

3. Visit on phone: `http://YOUR-IP:5173`
   - Example: `http://192.168.1.5:5173`

---

## 🎁 Deployment Options

### Option 1: Vercel (Recommended - Easiest)
```bash
npm i -g vercel
npm run build
vercel
```

### Option 2: Netlify
1. `npm run build`
2. Go to https://netlify.com
3. Drag `dist` folder to deploy

### Option 3: GitHub Pages
1. Install gh-pages: `npm i -D gh-pages`
2. Add to package.json:
   ```json
   "homepage": "https://yourusername.github.io/valentine-proposal",
   "scripts": {
     "deploy": "npm run build && gh-pages -d dist"
   }
   ```
3. Run: `npm run deploy`

---

## ❓ Troubleshooting

### Port already in use?
```bash
# Kill process on port 5173
npx kill-port 5173
# Then try again
npm run dev
```

### Dependencies won't install?
```bash
# Clear npm cache
npm cache clean --force
# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json
# Reinstall
npm install
```

### Build fails?
Make sure you have Node.js 14+ installed:
```bash
node --version
```

---

## 💝 Tips for the Perfect Proposal

1. **Test Everything First** - Make sure it works smoothly
2. **Use Your Own Photos** - Makes it much more personal
3. **Customize the Text** - Write from your heart
4. **Test on Her Device** - If you know what phone/browser she uses
5. **Screen Record** - Capture her reaction!
6. **Have Fun!** - The playfulness makes it memorable

---

## 🆘 Need Help?

- Check the main README.md for detailed info
- Make sure all dependencies are installed
- Verify Node.js version is 14 or higher
- Clear browser cache if styling looks wrong

---

Made with 💖 for your special someone!

Good luck! 🎉
