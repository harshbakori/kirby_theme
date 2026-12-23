# Kirby Theme

An **Apple Liquid Glass (Light & Dark)** UI theme for **Frappe / ERPNext (v15+)** Desk, featuring frosted glass surfaces, floating sidebars, bento-style form cards, staggered spring animations, and responsive mobile/tablet support.

## Features

- **Light & Dark Glass Modes:** Ambient mesh gradient canvas with frosted glass (`backdrop-filter: blur(20px) saturate(180%)`) cards, sidebars, modals, and dropdowns.
- **One-Click Theme Toggle:** Adds a `◐ Dark` / `☀ Light` switcher pill directly in the Desk header/sidebar, persisted in `localStorage`.
- **Staggered Spring Animations:** Smooth entrance animations on page/route changes, tab switches, form cards, list rows, and modals.
- **Tactile Hover Effects:** Subtle card lift with border glow, input focus/hover highlights, and pill button feedback.
- **Responsive Layout:** Floating glass desktop sidebars and clean off-canvas drawer behavior on tablet/mobile (`< 992px`), with horizontal touch scrolling for wide child tables.
- **Zero Core Modifications:** Pure CSS/JS theme via `app_include_css` and `app_include_js`—preserves 100% of ERPNext's standard and custom client scripts.

## Installation (Frappe Bench)

```bash
cd /path/to/your/frappe-bench

# 1. Get the app from GitHub
bench get-app https://github.com/harshbakori/kirby_theme.git

# 2. Install on your site
bench --site <your-site-name> install-app kirby_theme

# 3. Clear cache and restart
bench --site <your-site-name> clear-cache
bench restart
```

### Local Development / Editable Install

```bash
cd /path/to/your/frappe-bench
./env/bin/pip install --no-deps -e /path/to/kirby_theme
bench --site <your-site-name> install-app kirby_theme
bench --site <your-site-name> clear-cache
```

## Updating

```bash
cd /path/to/your/frappe-bench
bench update --apps kirby_theme
bench --site <your-site-name> clear-cache
bench restart
```

## Uninstall

```bash
bench --site <your-site-name> uninstall-app kirby_theme
bench remove-app kirby_theme
```

## License

MIT
