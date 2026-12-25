# Mubashir Yusuf: portfolio

Next.js (static export), TypeScript, Tailwind CSS, Motion and React Three Fiber, hosted on Netlify.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
npm run preview  # serve out/ on http://localhost:4173
```

## Editing content

All text lives in `data/`:

- `profile.ts`: contact details, hero, about, services, recommendations
- `projects.ts`: featured work (images go in `public/projects/`)
- `experience.ts`, `skills.ts`: timeline, education, skills
- `ui.ts`: section headings, button labels, form messages

Search for `TODO` in `data/` to find what is still missing.

## Contact form

Netlify registers the form from `public/__forms.html` when the site deploys. Turn on
**Forms > Enable form detection** in Netlify and add an email notification. If you add a field,
change both that file and `components/sections/ContactForm.tsx`.

## Previous version

The old Create React App site is in `legacy/`. Nothing in the new site uses it.
