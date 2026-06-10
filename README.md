# Youth Fitness — Premium Gym Website
**Location:** No.127 D Bricklin Road, Purasaiwalkam, Chennai

A production-ready React + Vite website for Youth Fitness Unisex Gym, featuring the 2001 Mr. India Champion founder.

---

## 🖥️ Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start dev server (opens at http://localhost:5173)
npm run dev
```

---

## 📦 Build for Production

```bash
npm run build
# Output in /dist folder — ready for deployment
```

---

## 🚀 Deployment

### Vercel (Recommended — Free)
1. Push this folder to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Framework preset: **Vite**
5. Click **Deploy** — done!

### Netlify
1. Push to GitHub, or drag-and-drop the `/dist` folder to [netlify.com/drop](https://app.netlify.com/drop)
2. If connecting via GitHub: set Build Command to `npm run build`, Publish Directory to `dist`
3. Click **Deploy**

### GitHub Pages
```bash
npm install --save-dev gh-pages
```
Add to `package.json` scripts:
```json
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```
Then run: `npm run deploy`

---

## 📁 Project Structure

```
/
├── public/
│   ├── logo.jpeg          ← Youth Fitness brand logo
│   ├── owner1.jpeg        ← Founder (competition pose)
│   ├── owner2.jpeg        ← Founder (portrait)
│   ├── gym1.jpeg          ← Gym interior (boxing zone)
│   ├── gym2.jpeg          ← Gym floor (wide shot)
│   ├── gym3.jpeg          ← Equipment area
│   ├── gym4.jpeg          ← Training zone
│   └── team.jpeg          ← Training team photo
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Founder.jsx
│   │   ├── Programs.jsx
│   │   ├── Facilities.jsx
│   │   ├── Gallery.jsx
│   │   ├── Membership.jsx
│   │   ├── Testimonials.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   └── WhatsAppFloat.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

---

## ✏️ Customization

### Update Membership Prices
Edit `src/components/Membership.jsx` — find the `plans` array and change the `price` values.

### Update Phone/WhatsApp
Search for `9884852999` across all component files and replace with the new number.

### Add/Replace Gallery Images
Drop new images in `/public/` and update `src/components/Gallery.jsx`.

### Change Colors
Primary orange is `#FF6B00`. Update in `tailwind.config.js` and `src/index.css`.

---

## 📱 WhatsApp Integration

All WhatsApp links use the format:
`https://wa.me/919884852999?text=<encoded_message>`

Pre-filled message: *"Hello Youth Fitness, I would like to know more about membership plans."*

---

## 🔍 SEO Keywords Included
- Gym in Purasaiwalkam
- Best Gym in Chennai
- Bodybuilding Gym Chennai
- Personal Training Chennai
- Fitness Center Chennai
- Weight Loss Gym Chennai
- Youth Fitness Chennai

---

Built with React 18, Vite 5, Tailwind CSS 3, Framer Motion 11.
