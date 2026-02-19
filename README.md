# 3D Chair Configurator

Interactive 3D product configurator built with React, Three.js, and TypeScript.

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173

## 📦 Build for Production

```bash
npm run build
```

Creates `dist/` folder ready for deployment.

## 🌐 Deploy to GitHub Pages

1. **Create a new repo on GitHub:**
   - Name: `configurator`
   - Initialize empty (no README)

2. **Push this code:**

   ```bash
   git init
   git add .
   git commit -m "Initial configurator"
   git branch -M main
   git remote add origin https://github.com/kenpopaul/configurator.git
   git push -u origin main
   ```

3. **Build and deploy:**

   ```bash
   npm run build
   git add dist -f
   git commit -m "Deploy"
   git subtree push --prefix dist origin gh-pages
   ```

4. **Enable GitHub Pages:**
   - Go to repo Settings → Pages
   - Source: `gh-pages` branch
   - Save

5. **Your configurator will be live at:**
   `https://YOUR_USERNAME.github.io/configurator/`

## 🔄 Update After Changes

```bash
npm run build
git add dist -f
git commit -m "Update configurator"
git subtree push --prefix dist origin gh-pages
```

## ✨ Features

- 🪑 Real-time 3D chair rendering
- 🎨 Material customization (wood, metal, fabric, colors)
- 💰 Dynamic pricing
- 📥 Export configuration as JSON
- 🌓 Dark mode toggle
- 📱 Fully responsive
- 🖱️ Interactive controls (rotate, zoom, pan)

## 🛠️ Tech Stack

- React 18
- TypeScript
- Three.js
- React Three Fiber
- React Three Drei
- Tailwind CSS
- Vite

## 🎮 Controls

- **Rotate:** Click and drag
- **Zoom:** Scroll wheel
- **Pan:** Right-click and drag

## 📝 License

Built by Paul Nix - https://paulnix.co.uk
