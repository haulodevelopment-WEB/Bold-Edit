#!/bin/bash
# ══════════════════════════════════════════════════════
# Bold Edit LLP — VPS Server Setup Script
# Run as root on fresh Ubuntu 22.04 VPS
# ══════════════════════════════════════════════════════

set -e

echo "=========================================="
echo " Bold Edit LLP — VPS Initial Setup"
echo "=========================================="

# 1. Update system
apt update && apt upgrade -y

# 2. Install Java 21
apt install -y wget gnupg
wget -q https://packages.adoptium.net/artifactory/api/gpg/key/public | gpg --dearmor > /usr/share/keyrings/adoptium.gpg
echo "deb [signed-by=/usr/share/keyrings/adoptium.gpg] https://packages.adoptium.net/artifactory/deb jammy main" > /etc/apt/sources.list.d/adoptium.list
apt update
apt install -y temurin-21-jdk
java -version

# 3. Install Maven
apt install -y maven
mvn -version

# 4. Install MySQL 8
apt install -y mysql-server
systemctl enable mysql
systemctl start mysql

# 5. Install Nginx
apt install -y nginx
systemctl enable nginx
systemctl start nginx

# 6. Install Git
apt install -y git

# 7. Install Certbot (SSL)
apt install -y certbot python3-certbot-nginx

# 8. Install UFW (Firewall)
apt install -y ufw
ufw default deny incoming
ufw default allow outgoing
ufw allow OpenSSH
ufw allow 'Nginx Full'
ufw --force enable
ufw status

# 9. Install Fail2Ban
apt install -y fail2ban
systemctl enable fail2ban
systemctl start fail2ban

# 10. Create application user (non-root)
if ! id "boldedit" &>/dev/null; then
    useradd -m -s /bin/bash boldedit
    echo "User 'boldedit' created."
fi

# 11. Create directories
mkdir -p /var/www/boldedit/uploads/{brands,portfolio,services,thumbnails}
mkdir -p /var/log/boldedit
chown -R boldedit:boldedit /var/www/boldedit
chown -R boldedit:boldedit /var/log/boldedit
chmod -R 755 /var/www/boldedit/uploads

echo ""
echo "=========================================="
echo " Setup Complete!"
echo " Next: run deploy.sh to deploy the app"
echo "=========================================="
