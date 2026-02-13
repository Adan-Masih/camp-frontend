# React + Tailwind Frontend for Campus Issues

This is a Vite + React frontend using Tailwind CSS that talks to the backend API at `/api/issues`.

Quick start

1. From `backend/frontend` install dependencies:

```bash
cd backend/frontend
npm install
```

2. Start the dev server:

```bash
npm run dev
```

3. Open the URL shown by Vite (default: http://localhost:5173). If your backend runs on a different origin (e.g. http://localhost:3001), the backend already enables CORS so cross-origin requests should work.

Notes
- To change the API base URL, edit `API_BASE` in `src/App.jsx`.
- Build for production with `npm run build` and serve the `dist` folder.
