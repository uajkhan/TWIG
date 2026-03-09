#!/usr/bin/env bash
# Backup PostgreSQL and Strapi uploads for twig.uz
set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"
BACKUP_DIR="${BACKUP_DIR:-$PROJECT_ROOT/backups}"
TIMESTAMP="$(date +%Y%m%d-%H%M%S)"
POSTGRES_CONTAINER="${POSTGRES_CONTAINER:-twig_db}"
STRAPI_CONTAINER="${STRAPI_CONTAINER:-twig_strapi}"

mkdir -p "$BACKUP_DIR"
cd "$PROJECT_ROOT"

echo "Backing up to $BACKUP_DIR (timestamp: $TIMESTAMP)"

# Database backup (requires DATABASE_USERNAME and DATABASE_NAME from .env or defaults)
source "${PROJECT_ROOT}/.env" 2>/dev/null || true
DB_USER="${DATABASE_USERNAME:-strapi}"
DB_NAME="${DATABASE_NAME:-strapi}"

docker exec "$POSTGRES_CONTAINER" pg_dump -U "$DB_USER" "$DB_NAME" | gzip > "$BACKUP_DIR/db-$TIMESTAMP.sql.gz"
echo "  DB: db-$TIMESTAMP.sql.gz"

# Strapi uploads
UPLOAD_TAR="$BACKUP_DIR/uploads-$TIMESTAMP.tar.gz"
docker run --rm --volumes-from "$STRAPI_CONTAINER" -v "$BACKUP_DIR:/backup" alpine tar czf "/backup/uploads-$TIMESTAMP.tar.gz" -C /app public/uploads 2>/dev/null || \
  echo "  Uploads: skip (container not running or no volume)"

echo "Done. Backups in $BACKUP_DIR"
