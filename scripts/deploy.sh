#!/bin/bash
# ══════════════════════════════════════════════════════
# Bold Edit LLP — Application Deploy Script
# Run on VPS as the 'boldedit' user
# ══════════════════════════════════════════════════════

set -e

APP_DIR="/var/www/boldedit/app"
REPO_URL="https://github.com/YOUR_GITHUB_USERNAME/boldedit.git"  # <-- CHANGE THIS
JAR_NAME="boldedit-0.0.1-SNAPSHOT.jar"

echo "==========================================="
echo " Bold Edit LLP — Deploying Application"
echo "==========================================="

# Pull latest code
if [ -d "$APP_DIR" ]; then
    echo "[1/4] Pulling latest code..."
    cd "$APP_DIR"
    git pull origin main
else
    echo "[1/4] Cloning repository..."
    git clone "$REPO_URL" "$APP_DIR"
    cd "$APP_DIR"
fi

# Build with Maven
echo "[2/4] Building with Maven..."
cd "$APP_DIR/boldedit"
mvn clean package -DskipTests -Pprod

# Move JAR to deployment folder
echo "[3/4] Moving JAR..."
mkdir -p /var/www/boldedit/release
cp target/$JAR_NAME /var/www/boldedit/release/$JAR_NAME

# Restart service
echo "[4/4] Restarting application service..."
sudo systemctl restart boldedit

echo ""
echo "==========================================="
echo " Deployment Complete!"
echo " Status: $(systemctl is-active boldedit)"
echo "==========================================="
