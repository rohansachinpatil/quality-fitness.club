# Netlify Deployment Guide for Quality Fitness Club (QFC)

This Vite + React application is pre-configured for seamless deployment to **Netlify**.

---

## Option 1: Automatic Deployment via GitHub / Git (Recommended)

1. **Export or Push Code to GitHub / Git:**
   - Click the **Settings** or **Export** option in AI Studio to export the repository to GitHub or download as a `.zip` file and push to GitHub.

2. **Connect to Netlify:**
   - Go to [Netlify Dashboard](https://app.netlify.com/).
   - Click **Add new site** -> **Import an existing project**.
   - Select **GitHub** and authorize access to your repository.

3. **Build & Deploy Settings:**
   Netlify will automatically detect the configuration from `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`

4. **Deploy Site:**
   - Click **Deploy [site name]**.
   - Netlify will build and deploy your site in ~1 minute.

---

## Option 2: Drag & Drop Build Folder (`dist`)

1. **Build the Project locally:**
   ```bash
   npm run build
   ```
2. **Deploy to Netlify Drop:**
   - Go to [Netlify Drop](https://app.netlify.com/drop).
   - Drag and drop the generated `dist` folder directly into the Netlify Drop area.

---

## Included Netlify Configurations

- **`netlify.toml`**: Specifies build command (`npm run build`), publish directory (`dist`), and SPA redirect rules.
- **`public/_redirects`**: Ensures single-page app routing works smoothly when refreshing sub-pages (`/* /index.html 200`).
