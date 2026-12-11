#!/bin/bash
# ══════════════════════════════════════════════════════
# Bold Edit LLP — Automated Database + Uploads Backup
# Schedule with cron: 0 2 * * * /var/www/boldedit/scripts/backup.sh
# ══════════════════════════════════════════════════════

BACKUP_DIR="/var/www/boldedit/backups"
DATE=$(date +%Y-%m-%d_%H-%M-%S)
DB_NAME="${DB_NAME:-boldedit_db}"
DB_USER="${DB_USERNAME:-root}"
DB_PASS="${DB_PASSWORD}"

mkdir -p "$BACKUP_DIR/db"
mkdir -p "$BACKUP_DIR/uploads"

# Database backup
echo "Backing up database..."
mysqldump -u"$DB_USER" -p"$DB_PASS" "$DB_NAME" | gzip > "$BACKUP_DIR/db/db_$DATE.sql.gz"

# Uploads backup
echo "Backing up uploads..."
tar -czf "$BACKUP_DIR/uploads/uploads_$DATE.tar.gz" /var/www/boldedit/uploads/

# Delete backups older than 14 days
find "$BACKUP_DIR/db" -name "*.sql.gz" -mtime +14 -delete
find "$BACKUP_DIR/uploads" -name "*.tar.gz" -mtime +14 -delete

echo "Backup complete: $DATE"
