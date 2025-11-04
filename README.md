# THe_PROJECT_AUCTION+

A full‑stack auction marketplace with a Node/Express backend and a React (Create React App) frontend. Includes MySQL for data storage and Supabase for certain client features.

## Tech stack
- Backend: Node.js, Express, Multer, MySQL
- Frontend: React (CRA), TailwindCSS, MUI, React Router
- Integrations: Supabase (client SDK)

## Monorepo structure
```
.
├─ back/               # Node/Express API
├─ front/              # React app (Create React App)
└─ public/ & assets    # Client static assets inside front/
```

## Prerequisites
- Node.js 18+
- npm 8+
- MySQL server

## Quick start
1) Clone the repo
```bash
git clone <your-repo-url>
cd THe_PROJECT_AUCTION+
```

2) Install dependencies
```bash
# Backend
cd back
npm install

# Frontend
cd ../front
npm install
```

3) Environment variables
- Backend: copy `back/env.example` to `back/.env` and adjust values
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=db
PORT=5000
```
- Frontend: copy `front/env.example` to `front/.env` and set Supabase keys
```
REACT_APP_SUPABASE_URL=your_supabase_project_url
REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4) Run the apps
```bash
# Backend (from ./back)
node index.js

# Frontend (from ./front)
npm start
```

The frontend starts on `http://localhost:3000` by default. Set `PORT` in `back/.env` if you need a different API port.

## Scripts
- Frontend
  - `npm start` – start CRA dev server
  - `npm run build` – build production bundle
  - `npm test` – run tests
- Backend
  - Start with `node index.js` (or add a script in `back/package.json` if you prefer)

## MySQL configuration
The backend currently uses a simple connection (see `back/connection.js`). Configure your credentials in `back/.env` as shown above and consider refactoring `connection.js` to read from environment variables for production.

## Uploads
Runtime uploads are stored in `back/upload/`. This path is git‑ignored so it won’t bloat the repository.

## Contributing
- Open a Pull Request with a clear description of changes
- Keep code readable and formatted consistently

## License
Add a license (e.g., MIT) if you plan to open source.


