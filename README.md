# M00957658 — After School Lessons Vue App

Vue 3 + Vite frontend for CST3144. Uses the native `fetch()` API for lessons, backend search, teachers, order checkout, and space updates.

## Run locally

```bash
npm ci
npm run dev
```

The Vite development proxy sends `/lessons`, `/orders`, and `/teachers` to your local Express API at `http://127.0.0.1:3000`.

## GitHub Pages

The production Vite base is `/after-school-VUE/` and the repository includes an Actions deployment workflow. Before publishing, create repository Actions variable `VITE_API_BASE_URL` with your actual live Render origin (e.g. `https://m00957658-after-school.onrender.com`, excluding `/lessons`). In GitHub repository Settings → Pages, choose GitHub Actions as the deployment source, then push and let the workflow publish `dist/`.

The main project README lists the required source and deployment links.
