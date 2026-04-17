# Dockerized React + Strapi + PostgreSQL + Nginx

Production-ready full-stack setup with:

- `frontend`: React app
- `backend`: Strapi CMS
- `postgres`: PostgreSQL database
- `nginx`: reverse proxy entrypoint

## Project Structure

```text
.
├── backend/
├── frontend/
├── nginx/
├── docker-compose.yml
├── .env.example
└── README.md
```

## Quick Start

1. Copy environment templates:
   - `cp .env.example .env`
   - `cp backend/.env.example backend/.env` (optional for local backend-only workflows)
2. Set strong secret values in `.env`.
3. Build and run:
   - `docker compose up -d --build`
4. Access:
   - App: `http://localhost`
   - Strapi admin: `http://localhost/admin`
   - Strapi API: `http://localhost/api`

## Security Notes

- Never commit `.env` files or secrets.
- Rotate all default placeholders before deployment.
- Keep VPS firewall and SSH hardened before exposing port `80`.
