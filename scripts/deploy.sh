#!/usr/bin/env bash
# Build and (optionally) run production stack for twig.uz
# Usage: ./deploy.sh [up]
#   deploy.sh     - build production images only
#   deploy.sh up  - build and start with docker-compose (production compose file if present)
set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"

cd "$PROJECT_ROOT"

export NODE_ENV=production

# Build production images
echo "Building backend production image..."
docker build -f backend/Dockerfile.prod -t twig-strapi:prod ./backend

echo "Building frontend production image..."
docker build -f frontend/Dockerfile.prod -t twig-frontend:prod \
  --build-arg REACT_APP_STRAPI_URL="${REACT_APP_STRAPI_URL:-/api}" \
  ./frontend

if [ "${1:-}" = "up" ]; then
  echo "Starting production stack..."
  if [ -f docker-compose.prod.yaml ]; then
    docker compose -f docker-compose.prod.yaml up -d
  else
    echo "Set NODE_ENV=production and run: docker compose up -d"
    echo "Or create docker-compose.prod.yaml for a production override."
  fi
fi

echo "Deploy build complete."
