# Aditya Dubey — Portfolio

Vibrant, 3D, responsive portfolio website. Built with HTML, CSS, vanilla JS & Three.js.

---

## 🚀 Netlify Pe Deploy Kaise Karein

### Method 1: Drag & Drop (SABSE FAST — 2 minute)

1. Saari files (`index.html`, `styles.css`, `script.js`, `netlify.toml`) ek folder me rakho
2. https://app.netlify.com/drop pe jao
3. Pura folder drag karke drop kar do
4. Bas! Live ho gaya — Netlify ek random URL dega jaise `radiant-tiger-123abc.netlify.app`

### Method 2: GitHub + Netlify (RECOMMENDED — auto updates)

1. **GitHub pe repo banao:**
   - github.com pe jao → New repository → naam do `aditya-portfolio` → Create
   - Saari files upload karo (ya `git push` se)

2. **Netlify pe connect karo:**
   - app.netlify.com pe login (GitHub se)
   - "Add new site" → "Import an existing project"
   - GitHub authorize karo, apna repo select karo
   - Build settings me kuch nahi badalna — bas "Deploy" dabao
   - 30 second me live!

3. **Auto-deploy chalu:** ab jab bhi GitHub pe push karoge, site khud update ho jayegi

### Method 3: Netlify CLI (developers ke liye)

```bash
npm install -g netlify-cli
cd aditya-portfolio
netlify deploy --prod
```

---

## 🎨 Custom Domain (optional)

Free `.netlify.app` domain pe site live hai. Apna domain chahiye:

1. Netlify dashboard → Domain settings → Add custom domain
2. Apna domain enter karo (e.g. `adityadubey.com`)
3. DNS me Netlify ke nameservers point karo (instructions wahin milengi)
4. Free SSL automatic mil jayega

---

## 📁 File Structure

```
aditya-portfolio/
├── index.html       ← main page
├── styles.css       ← saara styling
├── script.js        ← 3D background + animations
├── netlify.toml     ← Netlify config (caching, security)
└── README.md        ← yeh file
```

---

## ✏️ Kya Edit Kar Sakte Ho

- **Text/content:** `index.html` me
- **Colors:** `styles.css` ke top me `:root` variables (`--accent`, `--accent-2` etc.)
- **3D effects:** `script.js` — orbs ki count, colors, particle count

---

## 🔧 Local Pe Test Karne Ke Liye

Just `index.html` ko browser me open kar do. Sab kuch chal jayega.

(Ya: `python3 -m http.server 8000` chala ke `http://localhost:8000` pe dekho)

---

Built with ♥ — 2026
