#!/usr/bin/env bash
# Restore PostgreSQL and optionally Strapi uploads for twig.uz
# Usage: ./restore.sh [db-backup.sql.gz] [uploads-backup.tar.gz]
set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"
BACKUP_DIR="${BACKUP_DIR:-$PROJECT_ROOT/backups}"
POSTGRES_CONTAINER="${POSTGRES_CONTAINER:-twig_db}"
STRAPI_CONTAINER="${STRAPI_CONTAINER:-twig_strapi}"

source "${PROJECT_ROOT}/.env" 2>/dev/null || true
DB_USER="${DATABASE_USERNAME:-strapi}"
DB_NAME="${DATABASE_NAME:-strapi}"

if [ -n "$1" ]; then
  DB_FILE="$1"
else
  DB_FILE="$(ls -t "$BACKUP_DIR"/db-*.sql.gz 2>/dev/null | head -1)"
fi

if [ -z "$DB_FILE" ] || [ ! -f "$DB_FILE" ]; then
  echo "No database backup found. Usage: $0 [db-backup.sql.gz] [uploads-backup.tar.gz]"
  exit 1
fi

echo "Restoring DB from $DB_FILE"
gunzip -c "$DB_FILE" | docker exec -i "$POSTGRES_CONTAINER" psql -U "$DB_USER" "$DB_NAME"
echo "DB restore done."

if [ -n "$2" ]; then
  UPLOAD_FILE="$2"
elif [ -n "$1" ]; then
  UPLOAD_FILE=""
else
  UPLOAD_FILE="$(ls -t "$BACKUP_DIR"/uploads-*.tar.gz 2>/dev/null | head -1)"
fi

if [ -n "$UPLOAD_FILE" ] && [ -f "$UPLOAD_FILE" ]; then
  echo "Restoring uploads from $UPLOAD_FILE"
  docker run --rm --volumes-from "$STRAPI_CONTAINER" -v "$BACKUP_DIR:/backup" alpine sh -c "cd /app && tar xzf /backup/$(basename "$UPLOAD_FILE")"
  echo "Uploads restore done."
fi
