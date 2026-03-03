# Xininx Website — Apache Setup Guide

## File Structure

```
xininx/
├── index.html              ← Main homepage
├── css/
│   ├── theme.css           ← CSS variables (light/dark theme tokens)
│   └── main.css            ← All layout, components, animations
├── js/
│   └── main.js             ← All interactivity (theme, nav, downloads, etc.)
└── pages/
    ├── download.html       ← Dedicated download page (with OS auto-detection)
    ├── docs.html           ← (stub — add your own content)
    ├── forge.html          ← (stub — add your own content)
    ├── learn.html          ← (stub — add your own content)
    ├── community.html      ← (stub — add your own content)
    ├── blog.html           ← (stub — add your own content)
    ├── playground.html     ← (stub — add your own content)
    ├── changelog.html      ← (stub — add your own content)
    ├── showcase.html       ← (stub — add your own content)
    ├── benchmarks.html     ← (stub — add your own content)
    ├── extensions.html     ← (stub — add your own content)
    ├── security.html       ← (stub — add your own content)
    └── jobs.html           ← (stub — add your own content)
```

## Apache Setup

1. **Copy the entire `xininx/` folder** to your Apache web root:
   ```bash
   cp -r xininx/ /var/www/html/
   # or to a subdirectory:
   cp -r xininx/ /var/www/html/xininx/
   ```

2. **Enable mod_rewrite** (optional, for clean URLs):
   ```bash
   sudo a2enmod rewrite
   sudo systemctl restart apache2
   ```

3. **No PHP required** — the site is pure HTML/CSS/JS.
   PHP can optionally be used for:
   - Actual download tracking (log file names + IPs)
   - Contact/newsletter form submission
   - Dynamic package registry data

4. **Optional: Add an `.htaccess`** for clean URLs:
   ```apache
   RewriteEngine On
   RewriteCond %{REQUEST_FILENAME} !-f
   RewriteCond %{REQUEST_FILENAME} !-d
   RewriteRule ^(.*)$ /index.html [QSA,L]
   ```

## Features Included

- ✅ **Default Light Theme** (dark/light toggle, saved to localStorage)
- ✅ **All code blocks always visible** — syntax tokens use hardcoded colors on dark backgrounds, never theme-dependent
- ✅ **Fully responsive** — mobile, tablet, desktop
- ✅ **Download OS auto-detection** on download.html (detects Windows/Mac/Linux from browser)
- ✅ **Animated stat counters** on scroll
- ✅ **Scroll-reveal animations** for all major sections
- ✅ **Download toast notification** with progress bar simulation
- ✅ **Quick install copy button**
- ✅ **Search modal** (Ctrl+K or Cmd+K)
- ✅ **Sticky navbar** with scroll shadow
- ✅ **Announcement bar** (dismissable)
- ✅ **Scroll to top button**
- ✅ **Typewriter terminal animation** in hero
- ✅ **Ticker/marquee bar** with stats
- ✅ **Mega dropdown navigation**
- ✅ **Mobile hamburger drawer**
- ✅ **Version history table** with status badges
- ✅ **OS-specific download panels** with multiple format options
- ✅ **Forge package manager section** with tabbed terminal
- ✅ **Tabbed code examples** (Basics, Async, Types, Error Handling)
- ✅ **SVG favicon** (inline data URI, no external file needed)

## Creating Stub Pages

For each stub page, create a minimal HTML file like this:

```html
<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>PAGE TITLE — Xininx</title>
  <link rel="stylesheet" href="../css/theme.css" />
  <link rel="stylesheet" href="../css/main.css" />
</head>
<body>
  <!-- Copy the navbar from index.html, change href="index.html" to href="../index.html" -->
  <!-- Add your content here -->
  <script src="../js/main.js"></script>
</body>
</html>
```

## PHP Download Tracking (Optional)

Create `pages/track.php`:
```php
<?php
$file = $_GET['file'] ?? '';
$allowed = ['xininx-3.2.0-linux-x64.tar.gz', 'xininx-3.2.0-windows-x64.exe', ...];
if (in_array($file, $allowed)) {
    // Log download
    file_put_contents('downloads.log', date('Y-m-d H:i:s') . " | $file | " . $_SERVER['REMOTE_ADDR'] . "\n", FILE_APPEND);
    // Redirect to actual file
    header("Location: /dist/$file");
}
```
