# Hosting Instructions for Naver Shopping Clone

This project is a **pure static website** (HTML + CSS + JavaScript) with no build step or server-side dependencies. You can host it anywhere that serves static files.

---

## Option A: GitHub Pages (Free, Instant Public URL)

This repo is configured to auto-deploy via **GitHub Actions** to:

**https://seungonekim.github.io/kaver_shopping/**

### How it works

A GitHub Actions workflow (`.github/workflows/deploy.yml`) automatically deploys the site whenever you push to `main` or `claude/clone-naver-shopping-I5xkl`.

### One-time setup (required)

Since `seungonekim.github.io` is already used by another repo, this project deploys as a **project site** at `/kaver_shopping/`.

1. Go to your repository: **https://github.com/SeungoneKim/kaver_shopping**
2. Click **Settings** (top menu bar)
3. In the left sidebar, click **Pages**
4. Under **Build and deployment > Source**, select **GitHub Actions**
5. That's it — the workflow will handle the rest on the next push

### First deployment

After enabling GitHub Actions as the source, the workflow will trigger automatically. Wait 1-2 minutes and visit:

```
https://seungonekim.github.io/kaver_shopping/
```

### Updating the Site

Any new commits pushed will automatically redeploy:

```bash
git add .
git commit -m "Update site"
git push
```

### Troubleshooting

- If you see a 404, make sure you selected **GitHub Actions** (not "Deploy from a branch") as the source in Settings > Pages.
- First deployments can take up to 5 minutes. Refresh and wait.
- Check the **Actions** tab in your repo to see deployment status.

---

## Option B: Local Server (For Development / Private Use)

Since the site uses `https://picsum.photos` for images, you need a local HTTP server (opening `index.html` directly in a browser via `file://` may have CORS issues with some features).

### Method 1: Python (Recommended — pre-installed on most systems)

**Python 3** (most Linux/macOS systems):

```bash
# Navigate to the project directory
cd /path/to/kaver_shopping

# Start a local server on port 8000
python3 -m http.server 8000
```

**Python 2** (older systems):

```bash
cd /path/to/kaver_shopping
python -m SimpleHTTPServer 8000
```

Then open your browser and visit:
```
http://localhost:8000
```

### Method 2: Node.js (if you have Node installed)

**Using npx (no install needed):**

```bash
cd /path/to/kaver_shopping
npx serve .
```

**Or install `http-server` globally:**

```bash
npm install -g http-server
cd /path/to/kaver_shopping
http-server -p 8000
```

Then open:
```
http://localhost:8000
```

### Method 3: PHP (if you have PHP installed)

```bash
cd /path/to/kaver_shopping
php -S localhost:8000
```

Then open:
```
http://localhost:8000
```

### Method 4: VS Code Live Server Extension

If you use Visual Studio Code:

1. Install the **Live Server** extension (by Ritwick Dey)
2. Open the project folder in VS Code
3. Right-click `index.html` and select **Open with Live Server**
4. The site will open automatically in your default browser (usually at `http://127.0.0.1:5500`)

This method also provides **live reload** — changes to files are reflected immediately without refreshing.

---

## Making the Site Accessible on Your Local Network

If you want other devices (phone, tablet) on the same WiFi to see the site:

1. Find your local IP address:
   ```bash
   # macOS
   ipconfig getifaddr en0

   # Linux
   hostname -I

   # Windows
   ipconfig
   ```

2. Start the server bound to all interfaces:
   ```bash
   # Python
   python3 -m http.server 8000 --bind 0.0.0.0

   # Node.js http-server
   http-server -a 0.0.0.0 -p 8000
   ```

3. On your other devices, open:
   ```
   http://<your-local-ip>:8000
   ```

---

## Project Structure

```
kaver_shopping/
├── index.html          # Main HTML page
├── css/
│   └── style.css       # All styles
├── js/
│   └── main.js         # Interactivity, data, dynamic rendering
├── images/             # (empty — images loaded from picsum.photos)
├── README.md           # Project overview
└── HOSTING.md          # This file — hosting instructions
```

## Notes

- **No build step required.** This is plain HTML/CSS/JS.
- **No npm install needed.** There are zero dependencies.
- **Images** are loaded from `https://picsum.photos` (random placeholder images). An internet connection is required for images to load.
- The site is **fully responsive** and works on desktop, tablet, and mobile screens.
