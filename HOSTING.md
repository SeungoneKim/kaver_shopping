# Hosting Instructions for Naver Shopping Clone

This project is a **pure static website** (HTML + CSS + JavaScript) with no build step or server-side dependencies. You can host it anywhere that serves static files.

---

## Option A: GitHub Pages (Free, Instant Public URL)

GitHub Pages lets you host this site for free at `https://<your-username>.github.io/<repo-name>/`.

### Step-by-step

1. **Push this repository to GitHub** (if you haven't already):

   ```bash
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git branch -M main
   git push -u origin main
   ```

2. **Enable GitHub Pages**:

   - Go to your repository on GitHub: `https://github.com/<your-username>/<repo-name>`
   - Click **Settings** (top menu bar)
   - In the left sidebar, click **Pages**
   - Under **Source**, select **Deploy from a branch**
   - Under **Branch**, select `main` and folder `/ (root)`
   - Click **Save**

3. **Wait 1-2 minutes** for the deployment to complete.

4. **Access your site** at:
   ```
   https://<your-username>.github.io/<repo-name>/
   ```

### Troubleshooting GitHub Pages

- If the page shows a 404, wait a few more minutes and refresh. First deployments can take up to 5 minutes.
- Make sure `index.html` is at the **root** of the repository (not inside a subfolder).
- If you use a custom domain, add a `CNAME` file to the repository root with your domain name.

### Updating the Site

Any new commits pushed to the `main` branch will automatically redeploy:

```bash
git add .
git commit -m "Update site"
git push origin main
```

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
