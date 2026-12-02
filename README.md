# Dayanara's Janitorial Service – Website

Single-page landing site built with React + Vite. Hosted on GitHub Pages with a custom domain.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into /dist
```

## Where to edit things
| What | File |
|---|---|
| Phone, email, Facebook URL | `src/config.js` (`BUSINESS`) |
| Services text | `src/config.js` (`SERVICES`) |
| Quote form destination | `src/config.js` |
| Hero video | `public/videos/hero.mp4` (+ `public/images/hero-poster.jpg`) |
| Photos | `public/images/` |
| Logo | `public/logos/` and `src/components/Header.jsx` |
| Colors and styles | `src/styles.css` (`:root` variables) |

## Quote form
Submissions go to FormSubmit, which emails `dayanarasjan891@gmail.com`.
**First-time setup:** the first submission triggers an activation email from FormSubmit. Click the link once, then send a test request and confirm the email arrives.

## Publish on GitHub Pages (one-time setup)
1. Push this code to a GitHub repository. Pages is free on public repos; private repos need a paid GitHub plan.
2. In the repo, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Push to `main`. The workflow in `.github/workflows/deploy.yml` builds the site and publishes it. Watch progress under the **Actions** tab.
4. The site will be live at `https://<your-username>.github.io/<repo-name>/` once the first run finishes.

## Connect your custom domain
1. In **Settings → Pages → Custom domain**, enter your domain (for example `dayanarasjanitorial.com`) and save.
2. At your domain registrar, add DNS records:
   - For the apex domain (`dayanarasjanitorial.com`), add four `A` records pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, and `185.199.111.153`.
   - For `www`, add a `CNAME` record pointing to `<your-username>.github.io`.
3. Wait for DNS to propagate (often under an hour). Then, in Pages settings, check **Enforce HTTPS**.
4. Optional but recommended: create `public/CNAME` containing only your domain on one line, commit it, and push. This keeps the domain set after each deploy.

## Placeholders still to replace
- Phone number (`BUSINESS.phoneDisplay` and `phoneTel` in `src/config.js`)
- Facebook URL (`BUSINESS.facebookUrl`)
- Hero video and poster image
- Cleaning photos
- Logo file and favicon
- Customer reviews (not in this build yet)
