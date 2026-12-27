#!/usr/bin/env bash
# setup-server.sh — one-time setup of fatemehgholipor.com on the ParsPack VPS.
# After this, every push to github.com/asalsharifzade/gym-project goes live within ~1 minute.
set -e
DOMAIN=fatemehgholipor.com
EMAIL=fatemehgholipor.coach@gmail.com
REPO=git@github.com:asalsharifzade/gym-project.git
APP=/opt/gym

apt update
apt install -y nginx git curl rsync certbot python3-certbot-nginx nodejs npm
npm install -g n pm2 && n 22 && hash -r   # Node 22 (Vite 7 needs >=20.19)
mkdir -p $APP /var/www/gym /root/.ssh

# Read-only deploy key so the server can pull the private repo
[ -f /root/.ssh/gym_deploy ] || ssh-keygen -t ed25519 -N "" -f /root/.ssh/gym_deploy -C "fatemeh-server"
cat > /root/.ssh/config <<EOF
Host github.com
  IdentityFile /root/.ssh/gym_deploy
  StrictHostKeyChecking accept-new
EOF
chmod 600 /root/.ssh/config

# Deploy script: pull new commits, build, publish (run by cron every minute)
cat > $APP/deploy.sh <<EOF
#!/usr/bin/env bash
export PATH=/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin HOME=/root
exec 9>/tmp/gym-deploy.lock; flock -n 9 || exit 0
SRC=$APP/src; LOG=$APP/deploy.log; FORCE=
if [ ! -d \$SRC/.git ]; then git clone -q $REPO \$SRC >>\$LOG 2>&1 || exit 1; FORCE=1; fi
cd \$SRC
git fetch -q >>\$LOG 2>&1 || exit 1
git rev-parse -q @{u} >/dev/null 2>&1 || exit 0
[ "\$(git rev-parse HEAD)" = "\$(git rev-parse @{u})" ] && [ -z "\$FORCE" ] && exit 0
git reset -q --hard @{u}
echo "== \$(date) deploying \$(git rev-parse --short HEAD)" >>\$LOG
{
  if [ -f package.json ]; then npm install --no-audit --no-fund && npm run build --if-present; fi
  if [ -f package.json ] && grep -q '"start"' package.json; then
    PORT=3000 pm2 restart gym --update-env || PORT=3000 pm2 start npm --name gym -- start
    pm2 save
    ln -sfn /etc/nginx/gym-proxy.conf /etc/nginx/gym-mode.conf
  else
    OUT=.; for d in dist build; do [ -f \$d/index.html ] && OUT=\$d && break; done
    rsync -a --delete --exclude .git --exclude node_modules \$OUT/ /var/www/gym/
    ln -sfn /etc/nginx/gym-static.conf /etc/nginx/gym-mode.conf
  fi
  nginx -t && systemctl reload nginx
  echo "== done"
} >>\$LOG 2>&1
EOF
chmod +x $APP/deploy.sh

# Nginx: static files, or proxy to the Node app on port 3000 (chosen by deploy.sh)
cat > /etc/nginx/gym-static.conf <<'EOF'
root /var/www/gym;
index index.html;
location / { try_files $uri $uri/ /index.html; }
EOF
cat > /etc/nginx/gym-proxy.conf <<'EOF'
location / {
  proxy_pass http://127.0.0.1:3000;
  proxy_http_version 1.1;
  proxy_set_header Host $host;
  proxy_set_header X-Forwarded-Proto $scheme;
  proxy_set_header Upgrade $http_upgrade;
  proxy_set_header Connection "upgrade";
}
EOF
ln -sfn /etc/nginx/gym-static.conf /etc/nginx/gym-mode.conf
cat > /etc/nginx/sites-available/gym <<EOF
server {
  listen 80;
  server_name $DOMAIN www.$DOMAIN;
  client_max_body_size 20m;
  include /etc/nginx/gym-mode.conf;
}
EOF
ln -sfn /etc/nginx/sites-available/gym /etc/nginx/sites-enabled/gym
rm -f /etc/nginx/sites-enabled/default
[ -f /var/www/gym/index.html ] || echo '<h1 style="text-align:center;font-family:sans-serif">به‌زودی…</h1>' > /var/www/gym/index.html
nginx -t && systemctl reload nginx

# Auto-deploy every minute + keep the Node app alive after reboot
echo "* * * * * root $APP/deploy.sh" > /etc/cron.d/gym-deploy
pm2 startup systemd -u root --hp /root >/dev/null || true

# Free SSL (works once DNS points here; otherwise rerun this line later)
certbot --nginx -d $DOMAIN -d www.$DOMAIN --non-interactive --agree-tos -m $EMAIL --redirect || echo ">> SSL not issued yet (DNS not ready). Run later: certbot --nginx -d $DOMAIN -d www.$DOMAIN --redirect"

echo
echo "===== Add this key in GitHub: repo Settings > Deploy keys > Add (read-only) ====="
cat /root/.ssh/gym_deploy.pub
