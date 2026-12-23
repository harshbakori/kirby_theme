# Kirby Theme

Modern Desk UI Theme for Frappe / ERPNext v15.

## Install into `/home/harsh/codes/ERP/myerp`

```bash
cd /home/harsh/codes/ERP/myerp
./env/bin/pip install -e /home/harsh/codes/ERP/kirby_theme
bench --site <your-site-name> install-app kirby_theme
bench build --app kirby_theme
bench restart
```
