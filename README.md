# Mint Luxe Auto

Luxury car dealership platform built with a modern stack.

## Project Structure
```
Mint Luxe Auto/
├─ backend/            # Express API (TS)
├─ frontend/           # React Vite app (TS)
├─ docker/             # Docker Compose for local dev
├─ .gitignore
├─ package.json        # Root workspace config
└─ README.md           # This file
```

## Development
```bash
# Install root dependencies (concurrently)
npm install

# Backend
cd backend && npm install && npm run dev

# Frontend
cd ../frontend && npm install && npm run dev
```

## Production
- Frontend → Vercel
- Backend → Render (Docker)
- Database → MySQL (Docker/hosted)
