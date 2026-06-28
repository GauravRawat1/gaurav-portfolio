# Gaurav Rawat — Data Analytics Portfolio

A premium, dark-mode portfolio website built with **React + Vite + Tailwind CSS**.

---

## 🗂 Project Structure

```
portfolio/
├── public/
│   ├── favicon.svg
│   └── assets/
│       └── resume.pdf          ← Place your resume here
├── src/
│   ├── components/             ← UI components (don't edit unless customizing design)
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── Certifications.jsx
│   │   ├── Education.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── BackToTop.jsx
│   │   └── LoadingScreen.jsx
│   ├── data/                   ← ✅ EDIT THESE FILES to update content
│   │   ├── profile.js          ← Name, bio, social links, about text
│   │   ├── projects.js         ← Your projects
│   │   ├── skills.js           ← Skills with proficiency levels
│   │   ├── certifications.js   ← Certificates
│   │   └── education.js        ← Education history
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

---

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run locally
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173)

### 3. Build for production
```bash
npm run build
```

---

## ✏️ How to Update Content

### Personal Info, Bio, Social Links
Edit `src/data/profile.js`:
```js
export const profile = {
  name: 'Your Name',
  tagline: 'Your tagline',
  about: ['Para 1', 'Para 2'],
  github: 'https://github.com/yourhandle',
  linkedin: 'https://linkedin.com/in/yourhandle',
  email: 'your@email.com',
  profileImage: '/assets/profile.jpg',  // or null for initials
}
```

### Add a New Project
Edit `src/data/projects.js` — copy-paste a project object and fill in:
```js
{
  id: 4,
  title: 'My New Project',
  description: 'What it does and what insights it produces.',
  image: '/assets/images/project4.png',
  technologies: ['Python', 'Pandas', 'Seaborn'],
  features: ['Feature 1', 'Feature 2'],
  metrics: { rows: '10K', accuracy: '94%' },
  github: 'https://github.com/GauravRawat1/project',
  demo: 'https://your-demo-url.com',
  status: 'completed',
}
```

### Update Skills
Edit `src/data/skills.js` — change `level` (0–100) or add new skills to any category.

### Add Certificates
Edit `src/data/certifications.js`:
```js
{
  id: 5,
  title: 'Certificate Name',
  platform: 'Platform / Issuer',
  date: '2025',
  credentialUrl: 'https://credential-link.com',
  badge: '🏆',
  description: 'What you learned.',
}
```

### Update Education
Edit `src/data/education.js` — fill in your real college, CGPA, and duration.

### Add Your Resume
Place `resume.pdf` at:
```
public/assets/resume.pdf
```

### Add Your Profile Photo
1. Place your photo at `public/assets/profile.jpg`
2. In `src/data/profile.js`, set:
   ```js
   profileImage: '/assets/profile.jpg',
   ```

### Add Project Screenshots
1. Place images in `public/assets/images/`
2. In `src/data/projects.js`, set:
   ```js
   image: '/assets/images/project1.png',
   ```

---

## 🌐 Deploy to GitHub Pages

### Option A: GitHub Pages (free)

1. Install the deploy tool:
   ```bash
   npm install --save-dev gh-pages
   ```

2. In `vite.config.js`, change `base` to your repo name:
   ```js
   base: '/your-repo-name/',
   ```

3. Add to `package.json` scripts:
   ```json
   "homepage": "https://GauravRawat1.github.io/your-repo-name",
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```

4. Deploy:
   ```bash
   npm run deploy
   ```

### Option B: Netlify (recommended — simpler)

1. Push your project to GitHub
2. Go to [netlify.com](https://netlify.com) → New Site from Git
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Done — live URL in seconds

### Option C: Vercel

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → Import Project
3. Framework: Vite — deploy automatically

---

## 🎨 Customization

### Change accent color (blue → purple, for example)
In `tailwind.config.js` and `src/index.css`, search for `blue-` and replace with `purple-`.

### Add a new section
1. Create `src/components/MySection.jsx`
2. Add a data file in `src/data/`
3. Import and add `<section id="mysection"><MySection /></section>` in `App.jsx`
4. Add `{ label: 'My Section', href: '#mysection' }` to `navLinks` in `Navbar.jsx`

---

## 📦 Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite | Build tool |
| Tailwind CSS | Styling |
| Framer Motion | Animations |
| Lucide React | Icons |
| gh-pages | Deployment |

---

## 📄 License
MIT — free to use and customize.
