# Abhishek & Ankita — Engagement Invitation (साखरपुडा) 💍

A 1:1 pixel-and-behavior port of the reference invitation website into a modern Vite + React application, ready to deploy on Netlify or Vercel.

---

## 💎 Faithfulness to Reference

This port adheres strictly to the reference design and runtime:
- **Reference CSS**: Reuses the exact reference CSS (`kit.css` & `template.css`) with zero classes altered or renamed.
- **Reference DOM**: Reconstructs the 1:1 DOM structure across all active sections.
- **Interactive Ring Box Opening**: Features the original velvet midnight opening screen (`#gate`), 3D velvet ring box, interactive swipe/drag physics with lid opening, Web Audio synthesized sounds (`click` on drag start, crystal `chime` on diamond catch), canvas spark bursts, monogram reveal, and the "OPEN THE INVITATION" button.
- **Scratch-to-Reveal Gold Leaf Countdown**: Interactive gold leaf scratch canvas with metallic coin tool (`₹`) and dust particles that reveals the live countdown timer.
- **Quick Action Dock**: Bottom floating dock with direct RSVP, Events navigation, live Web Audio API synthesizer for background musicbox playback with animated equalizer bars (`.kit-eq`), and native Web Share API with clipboard fallback.
- **Dual Language Support**: Unobtrusive `EN | मराठी` toggle in the top corner that instantly switches all text, dates, numerals, and invitation card graphics between English and Marathi (*Noto Serif Devanagari*), persisting guest preference in `localStorage`.

---

## 📁 Source File Organization

```
d:\engagement\invite-app\
├── public\
│   ├── assets\
│   │   ├── brand\                # Favicon and ivory branding marks
│   │   ├── fonts\                # Offline web fonts
│   │   ├── img\                  # Local demo assets
│   │   ├── invite-en.png         # English invitation card graphic
│   │   └── invite-mr.png         # Marathi invitation card graphic
│   └── demo\
│       └── _kit\
│           ├── kit.js            # Core audio synth, countdown, sharing & RSVP engine
│           ├── open.js           # Canvas spark particles & drag physics engine
│           └── wed.js            # Wedding rituals & scratch-off shader
├── src\
│   ├── data\
│   │   └── invitation.js         # 🌟 SINGLE SOURCE OF TRUTH (EN, MR, and Config)
│   ├── components\
│   │   ├── LangToggle.jsx        # Top-corner language selector (EN | मराठी)
│   │   ├── Gate.jsx              # Velvet ring-box opening ritual screen
│   │   ├── Hero.jsx              # Hero with SVG interlocking gold rings & names
│   │   ├── InvitationCard.jsx    # Card section displaying your invitation graphics
│   │   ├── Countdown.jsx         # Live countdown with gold-leaf scratch card
│   │   ├── Events.jsx            # Event cards with calendar .ics download
│   │   ├── Venue.jsx             # Venue details with on-demand Google Maps iframe
│   │   ├── RSVP.jsx              # RSVP form with direct WhatsApp RSVP button
│   │   ├── Finale.jsx            # Closing typographic hero
│   │   ├── Footer.jsx            # Ganesha blessing and couple sign-off
│   │   └── Dock.jsx              # Bottom floating action dock
│   ├── styles\
│   │   ├── kit.css               # Reference base kit styles
│   │   └── template.css          # Reference luxury engagement theme styles
│   ├── App.jsx                   # Main orchestrator
│   └── main.jsx
├── index.html
├── vite.config.js
├── vercel.json
└── package.json
```

---

## 🛠️ Local Development & Testing

```powershell
cd d:\engagement\invite-app

# 1. Install packages
npm install

# 2. Start local development server
npm run dev

# 3. Build & preview production bundle
npm run build
npm run preview
```

---

## 🚀 How to Deploy to Netlify

Use `npm run build` as the build command and `dist` as the publish directory. The invitation is served at the site root (`/`), so keep Vite's `base` set to `/`. The GitHub repository name does not belong in the asset URLs on Netlify.

## 🚀 How to Deploy to Vercel

### Option 1: GitHub Integration (Recommended)
1. Initialize git and push the `invite-app` directory to GitHub:
   ```bash
   cd d:\engagement\invite-app
   git init
   git add .
   git commit -m "Abhishek & Ankita Engagement Invitation"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git push -u origin main
   ```
2. Log in to [vercel.com](https://vercel.com).
3. Click **"Add New..."** ➔ **"Project"** and import your repository.
4. Vercel automatically detects:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click **Deploy**. Your invitation will be live at `https://<your-project>.vercel.app`.

### Option 2: Vercel CLI
```bash
npm i -g vercel
cd d:\engagement\invite-app
vercel
```

---

## 📋 Placeholders Checklist to Fill

All editable text, telephone numbers, and links are located in one file:  
`src/data/invitation.js`

- [ ] **WhatsApp RSVP Number** (`config.rsvpWhatsApp`):  
  Replace `"91XXXXXXXXXX"` with your actual WhatsApp phone number with country code (no spaces, e.g. `"919876543210"`).
- [ ] **Google Maps Pin Link** (`config.mapsUrl`):  
  Update with your preferred Google Maps location link or short URL for *Manish Nagar Societies Function Hall*.
- [ ] **Background Song (Optional)** (`config.musicUrl`):  
  By default, the Web Audio API synthesized musicbox plays when music is toggled. If you wish to play a custom uploaded MP3 instead, place the file in `public/assets/music.mp3` and set `config.musicUrl = "/assets/music.mp3"`.
- [ ] **Family / Host Names (Optional)** (`config.hostFamilyNames`):  
  Add parent/host names if you wish to display them.
