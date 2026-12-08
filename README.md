# Ashtanga Yoga In Rishikesh

Next.js (App Router) · SCSS · Bootstrap 5 · FontAwesome + Lucide React · `next/font/google`

## Setup

```bash
npm install next@latest react@latest react-dom@latest bootstrap sass \
  @fortawesome/fontawesome-svg-core @fortawesome/free-solid-svg-icons \
  @fortawesome/free-brands-svg-icons @fortawesome/react-fontawesome lucide-react
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Structure

```
src/
  app/
    layout.jsx          # fonts, SEO metadata, Preloader/Header/main/Footer
    page.jsx            # Home (all sections)
    about-school/ yoga-teachers/ food-and-stay/ gallery/
    contact-us/ payment/ 100-hour-yoga-teacher-training-in-rishikesh/
    sitemap.js robots.js not-found.jsx error.jsx
  components/           # one folder per section (Header, Footer, Hero, ...)
  styles/
    _variables.scss     # colour + font tokens
    globals.scss        # Bootstrap (themed) + global styles
```

## Notes

- Fonts (Cormorant, Montserrat) are self-hosted at build time via `next/font/google`; the build machine needs internet access to fetch them.
- Update the site URL in `src/app/layout.jsx` (`SITE_URL`), plus the phone, email and address in Header/Footer.
- For a hero photo, add `public/images/hero.jpg` and follow the comment in `Hero.module.scss`.
