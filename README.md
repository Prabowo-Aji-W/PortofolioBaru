# Prabowo Aji Wicaksono — Data Portfolio

Personal portfolio website built with **React + Vite + Tailwind CSS**, with **Framer Motion** animations and **Lucide React** icons.
Single page with smooth-scrolling sections: Home, About, Skills, Projects, Experience, Certificates, Contact.

All content lives in `src/data/`. You rarely need to touch the components.

---

## 1. Installation

Requirements: **Node.js 18 or newer** (https://nodejs.org) and npm.

```bash
cd portfolio-web
npm install
```

## 2. Running the website

```bash
npm run dev       # development server, opens on http://localhost:5173
npm run build     # production build into the dist/ folder
npm run preview   # preview the production build locally
```

---

## 3. Project structure

```
portfolio-web/
├── public/
│   ├── favicon.svg
│   ├── images/
│   │   ├── profile/        ← profile.jpg
│   │   ├── projects/       ← project preview images
│   │   └── certificates/   ← certificate images
│   └── documents/          ← cv.pdf
├── src/
│   ├── data/               ← EDIT CONTENT HERE
│   │   ├── profile.js        name, summary, about text, stats, photo, CV, contact form
│   │   ├── socialLinks.js    email, GitHub, LinkedIn
│   │   ├── skills.js         skill categories
│   │   ├── projects.js       projects + filter categories
│   │   ├── experiences.js    education + organizational experience
│   │   └── certificates.js   certificates
│   ├── i18n/               ← interface text (English now, Indonesian later)
│   ├── components/
│   │   ├── layout/           Navbar, Footer, Background
│   │   ├── sections/         Hero, About, Skills, Projects, Experience, Certificates, Contact
│   │   └── ui/               Button, SmartImage, Placeholder, Lightbox, Reveal, ...
│   ├── hooks/              ← active-section tracking, scroll state
│   └── utils/              ← link/asset helpers, stat counters
└── README.md
```

**Rule of thumb:** a value set to `null` means "not available yet". The site then shows a tidy placeholder
or a disabled button ("Coming soon", "To be added") instead of a broken image or a dead link.
Nothing is shown that you did not write yourself.

Paths to files in `public/` are written **without a leading slash**, e.g. `'images/profile/profile.jpg'`.

---

## 4. Changing the profile photo

1. Save your photo as `public/images/profile/profile.jpg`
   (portrait 4:5, about 800×1000 px, under 300 KB; compress at https://squoosh.app if needed).
2. In `src/data/profile.js` set:
   ```js
   photo: 'images/profile/profile.jpg',
   ```

## 5. Adding a project image

1. Put the image in `public/images/projects/`, e.g. `kencana-travel.jpg` (16:10, e.g. 1200×750 px, `.jpg` or `.webp`).
2. In `src/data/projects.js`, on that project, set:
   ```js
   image: 'images/projects/kencana-travel.jpg',
   ```

### Adding or editing a project

Copy one object in the `projects` array of `src/data/projects.js` and change its fields:

```js
{
  id: 'my-new-project',                 // unique
  title: 'My New Project',
  description: 'One to three sentences.',
  categories: ['Data Analytics'],       // one or more of PROJECT_CATEGORIES
  tech: ['Python', 'Pandas'],
  image: null,                          // or 'images/projects/my-new-project.jpg'
  github: null,                         // or 'https://github.com/...'
  demo: null,                           // or 'https://...'
  featured: false,
},
```

The filter buttons (All, Data Analytics, Machine Learning, Data Engineering, Research) come from `PROJECT_CATEGORIES` in the same file.

## 6. Adding a certificate

1. Put the image in `public/images/certificates/` (4:3 landscape works best).
2. Add or edit an entry in `src/data/certificates.js`:
   ```js
   {
     id: 'bnsp-junior-technical-support',
     name: 'Junior Technical Support',
     issuer: 'BNSP (Badan Nasional Sertifikasi Profesi)',
     date: 'March 2025',                       // null shows "Date to be added"
     image: 'images/certificates/bnsp.jpg',    // null shows a placeholder
     url: null,                                // optional verification link
   },
   ```
   "View Certificate" opens the image in a lightbox (Esc or click outside to close).

## 7. Replacing the CV

1. Save your CV as `public/documents/cv.pdf`.
2. In `src/data/profile.js` set:
   ```js
   cv: 'documents/cv.pdf',
   ```
   Every "Download CV" button becomes active. To update the CV later, just replace the file.

## 8. Updating contact information

In `src/data/socialLinks.js`:

```js
export const socialLinks = [
  { id: 'github', label: 'GitHub', icon: 'github', url: 'https://github.com/your-username' },
  { id: 'linkedin', label: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/in/your-profile' },
];

export const email = 'yourname@example.com';
```

### Contact form

The form needs somewhere to deliver messages (`src/data/profile.js` → `contact`):

- **Easiest:** set only `email` above. The form opens the visitor's email app with the message filled in.
- **Direct delivery:** create a free form at https://formspree.io and set
  `contact: { formEndpoint: 'https://formspree.io/f/xxxxxxx' }`. Messages arrive in your inbox.

Until one of these is set, the form is shown disabled with a short note.

## 9. Other content

- **About text, summary, role:** `src/data/profile.js`.
- **Stats (Academic Projects, Technologies, ...):** `stats` in `profile.js`.
  `value: null` shows "—", `value: 'auto'` counts entries from the data files, `value: '5+'` shows exactly that.
- **Skills:** `src/data/skills.js`. An item can be `'Python'` or `{ name: 'Power BI', level: 'Basic' }`.
- **Experience:** `src/data/experiences.js`. `period` and `description` are shown only when filled in.

## 10. Adding Indonesian later

1. Copy `src/i18n/locales/en.js` to `src/i18n/locales/id.js` and translate the values.
2. Register it in `src/i18n/index.jsx`: `const locales = { en, id };`
3. Content in `src/data` can become `{ en: '...', id: '...' }` instead of a plain string; components already read it through `l(value)`.
4. Add a language switch that calls `setLang('id')` from `useI18n()`.

---

## 11. Deployment

`vite.config.js` uses `base: './'`, so the same build works at a domain root or in a sub-folder.

### Vercel (recommended)
1. Push the project to a GitHub repository.
2. On https://vercel.com → **Add New Project** → import the repository.
3. Framework preset: **Vite** (build `npm run build`, output `dist`). Deploy.

### Netlify
1. On https://app.netlify.com → **Add new site** → import from GitHub.
2. Build command `npm run build`, publish directory `dist`.
   (Or drag and drop the `dist/` folder onto Netlify after running `npm run build`.)

### GitHub Pages
1. `npm run build`
2. Publish the contents of `dist/`, e.g. with `npx gh-pages -d dist`,
   then in the repository: **Settings → Pages → Branch: gh-pages**.

After every content change: rebuild and redeploy (Vercel/Netlify do this automatically on each push).

---

Designed & Developed by Prabowo Aji Wicaksono.
