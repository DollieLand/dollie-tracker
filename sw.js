<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<script>
try {
  if (localStorage.getItem('dollieland_theme_mode') === 'dark') document.documentElement.dataset.theme = 'dark';
} catch (_) {}
</script>
<link rel="preconnect" href="https://dollieland.pythonanywhere.com" crossorigin>
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
<meta name="format-detection" content="telephone=no, date=no, address=no, email=no">
<title>DollieLand — Мои заказы</title>
<script src="https://telegram.org/js/telegram-web-app.js"></script>
<link rel="manifest" href="manifest.webmanifest?v=20261004-1">
<meta name="theme-color" content="#FFF9FB" id="dl-theme-color">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="DollieLand">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<link rel="icon" type="image/png" sizes="32x32" href="icons/favicon-32.png">
<script src="pwa.js?v=20261218-1"></script>
<script>
  window.__dlInstallPrompt = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    window.__dlInstallPrompt = e;
  });
</script>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Fraunces:ital,wght@1,500;1,600&display=swap" media="print" onload="this.media='all'">
<style>
  :root {
    --bg: #FFF9FB; --surface: #FFFFFF; --surface-soft: #FDF1F5;
    --pink-soft: #FCE5ED; --pink: #F2B3C7; --pink-accent: #E78EAD;
    --text: #392C31; --text-secondary: #907D84; --border: #F1E3E7;
    --shadow-soft: 0 8px 24px rgba(57, 44, 49, 0.06);
    --shadow-card: 0 10px 28px rgba(231, 142, 173, 0.15);
    --shadow-nav: 0 -6px 24px rgba(57, 44, 49, 0.06);
    --r-xl: 26px; --r-lg: 20px; --r-md: 14px; --r-pill: 999px;
    --tg-vh: 100vh;
    --safe-t: env(safe-area-inset-top, 0px);
    --safe-b: env(safe-area-inset-bottom, 0px);
    --nav-h: 60px;
    --star: #F5A623;
  }
  html[data-theme="dark"] {
    --bg: #1C1417; --surface: #241A1E; --surface-soft: #2E2226;
    --pink-soft: #3A2C31; --pink: #4A363D; --pink-accent: #F2A8C4;
    --text: #F5E9EC; --text-secondary: #B79CA5; --border: #3A2C31;
    --shadow-soft: 0 8px 24px rgba(0, 0, 0, 0.28);
    --shadow-card: 0 10px 28px rgba(242, 168, 196, 0.12);
    --shadow-nav: 0 -6px 24px rgba(0, 0, 0, 0.3);
  }
  html[data-theme="dark"] .bottom-nav { background: var(--surface); }
  html[data-theme="dark"] .icon-btn { background: var(--surface); }

  * { margin: 0; padding: 0; box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
  html {
    background: var(--bg);
    scroll-padding-bottom: calc(var(--nav-h) + var(--safe-b) + 12px);
    min-height: 100%;
    width: 100%;
    scrollbar-width: none;
    -ms-overflow-style: none;
  }
  html::-webkit-scrollbar { width: 0; height: 0; display: none; }
  html, body {
    background: var(--bg);
    width: 100%; max-width: 100%;
    overflow-x: hidden;
    overflow-y: auto;
    overscroll-behavior-x: none;
    scrollbar-width: none;
    -ms-overflow-style: none;
  }
  html::-webkit-scrollbar,
  body::-webkit-scrollbar {
    width: 0;
    height: 0;
    display: none;
  }
  body {
    font-family: 'Manrope', -apple-system, system-ui, sans-serif;
    background: var(--bg); color: var(--text);
    min-height: var(--tg-vh, 100vh);
    overflow-x: hidden;
    overflow-y: auto;
    scrollbar-width: none;
    -ms-overflow-style: none;
    -webkit-font-smoothing: antialiased;
  }
  button, input, textarea, select { font-family: inherit; }
  button { border: none; background: none; cursor: pointer; -webkit-appearance: none; color: inherit; }
  a { color: inherit; text-decoration: none; }
  button:focus-visible, a:focus-visible, input:focus-visible, textarea:focus-visible {
    outline: 2px solid var(--pink-accent); outline-offset: 2px;
  }
  .icon { width: 22px; height: 22px; stroke: currentColor; fill: none; flex-shrink: 0; }
  .icon.filled { fill: currentColor; stroke: currentColor; }

  #preloader {
    position: fixed; inset: 0; z-index: 9999;
    background: var(--bg);
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    gap: 24px;
    transition: opacity 0.45s ease, visibility 0.45s ease;
  }
  #preloader.hidden { opacity: 0; visibility: hidden; pointer-events: none; }
  .preloader-logo {
    font-family: 'Fraunces', serif; font-style: italic; font-weight: 600;
    font-size: 34px; color: var(--pink-accent); letter-spacing: 0.5px;
    animation: preloader-pulse 1.6s ease-in-out infinite;
  }
  @keyframes preloader-pulse {
    0%, 100% { opacity: 0.5; transform: scale(0.97); }
    50% { opacity: 1; transform: scale(1); }
  }
  .preloader-spinner { width: 44px; height: 44px; position: relative; }
  .preloader-spinner::before, .preloader-spinner::after {
    content: ''; position: absolute; inset: 0; border-radius: 50%; border: 2.5px solid transparent;
  }
  .preloader-spinner::before {
    border-top-color: var(--pink-accent); border-right-color: var(--pink-accent);
    animation: spin 1s linear infinite;
  }
  .preloader-spinner::after {
    inset: 7px; border-bottom-color: var(--pink); border-left-color: var(--pink);
    animation: spin 1.5s linear infinite reverse;
  }
  .preloader-text {
    font-size: 13px; color: var(--text-secondary); font-weight: 600;
    letter-spacing: 0.3px;
    animation: preloader-pulse 2s ease-in-out infinite;
  }
  .preloader-hearts { display: flex; gap: 8px; margin-top: -8px; }
  .preloader-hearts svg { width: 10px; height: 10px; color: var(--pink-accent); animation: preloader-heart 1.4s ease-in-out infinite; }
  .preloader-hearts svg:nth-child(2) { animation-delay: 0.15s; }
  .preloader-hearts svg:nth-child(3) { animation-delay: 0.3s; }
  @keyframes preloader-heart {
    0%, 100% { opacity: 0.3; transform: scale(0.85); }
    50% { opacity: 1; transform: scale(1); }
  }

  .app {
    max-width: 480px; margin: 0 auto;
    padding-bottom: calc(var(--nav-h) + var(--safe-b) + 20px);
    position: relative; z-index: 1;
  }
  .tab-screen {
    display: none;
    padding: calc(var(--safe-t) + 14px) 18px 12px;
    background: transparent;
  }
  .tab-screen.active { display: block; }

  .app-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 18px; }
  .brand {
    font-family: 'Fraunces', serif; font-style: italic; font-weight: 600;
    font-size: 23px; color: var(--pink-accent); letter-spacing: 0.2px;
  }
  .icon-btn {
    width: 44px; height: 44px; border-radius: var(--r-pill);
    background: var(--surface); display: flex; align-items: center; justify-content: center;
    box-shadow: var(--shadow-soft); color: var(--text);
    transition: transform 0.15s ease; position: relative;
  }
  .icon-btn:active { transform: scale(0.93); }
  .icon-btn .dot {
    position: absolute; top: 10px; right: 10px; width: 8px; height: 8px;
    border-radius: 50%; background: var(--pink-accent); border: 2px solid var(--surface);
  }
  .greeting h1 { font-size: 21px; font-weight: 700; letter-spacing: -0.2px; }
  .greeting p { font-size: 13.5px; color: var(--text-secondary); margin-top: 2px; margin-bottom: 18px; }

  .btn {
    display: inline-flex; align-items: center; justify-content: center; gap: 6px;
    padding: 13px 22px; border-radius: var(--r-pill);
    font-size: 14px; font-weight: 700;
    transition: transform 0.15s ease, opacity 0.15s ease;
    min-height: 46px;
  }
  .btn:active { transform: scale(0.97); }
  .btn-block { width: 100%; margin-top: 10px; }
  .btn-primary { background: var(--pink-accent); color: #FFFFFF; box-shadow: 0 8px 20px rgba(231,142,173,0.35); }
  .btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }
  .btn-secondary { background: var(--surface); color: var(--text); border: 1px solid var(--border); }
  .btn-tertiary { background: transparent; color: var(--pink-accent); min-height: 40px; }

  .pill-btn {
    display: inline-flex; align-items: center; gap: 6px;
    background: var(--surface); border: 1px solid var(--border);
    padding: 9px 16px; border-radius: var(--r-pill);
    font-size: 12.5px; font-weight: 600; color: var(--text);
    box-shadow: var(--shadow-soft);
    white-space: nowrap;
  }
  .pill-btn .icon { width: 15px; height: 15px; }
  .pill-btn:active { transform: scale(0.96); }
  .pill-btn:disabled { opacity: 0.6; }
  .pill-btn.spinning .icon { animation: spin 0.8s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }

  .dollie-card {
    background: linear-gradient(150deg, var(--surface-soft) 0%, var(--bg) 60%, var(--surface) 100%);
    border: 1px solid var(--border); border-radius: var(--r-xl);
    padding: 18px 20px; box-shadow: 0 8px 30px rgba(231, 142, 173, 0.08);
    margin-bottom: 4px; width: 100%; text-align: left;
    transition: transform 0.15s ease; position: relative; overflow: hidden; color: var(--text);
  }
  .dollie-card:active { transform: scale(0.98); }
  .dollie-card-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }
  .dollie-card-top .dollie-label { font-size: 12px; font-weight: 700; color: var(--pink-accent); letter-spacing: 0.4px; text-transform: uppercase; }
  .dollie-card-top .icon { color: var(--pink-accent); width: 18px; height: 18px; }
  .dollie-balance-row { display: flex; align-items: baseline; gap: 6px; }
  .dollie-balance-num { font-size: 32px; font-weight: 800; color: var(--text); line-height: 1; font-variant-numeric: tabular-nums; }
  .dollie-balance-unit { font-size: 12px; font-weight: 600; color: var(--text-secondary); letter-spacing: 0.3px; text-transform: uppercase; }
  .dollie-value-rub { font-size: 12.5px; color: var(--text-secondary); margin-top: 4px; }
  .dollie-history-link {
    display: inline-flex; align-items: center; gap: 4px;
    font-size: 12.5px; font-weight: 700; color: var(--pink-accent);
    margin-top: 10px; background: none; border: none; padding: 0;
  }
  .dollie-history-link .icon { width: 14px; height: 14px; }
  .dollie-card.compact { padding: 16px 18px; margin-bottom: 14px; }
  .dollie-card.compact .dollie-balance-num { font-size: 26px; }

  .dollie-sheet-page { display: none; }
  .dollie-sheet-page.active { display: block; }
  .dollie-subtitle { font-size: 13px; color: var(--text-secondary); margin: 8px 0 16px; }

  .dollie-hero {
    background: linear-gradient(160deg, var(--surface-soft) 0%, var(--surface) 55%, var(--surface) 100%);
    border: 1px solid var(--border); border-radius: 24px;
    padding: 26px 24px 22px; text-align: center;
    position: relative; overflow: hidden; margin-bottom: 22px;
  }
  .dollie-hero::before { content: ''; position: absolute; top: -30px; right: -30px; width: 140px; height: 140px; border: 1.5px solid var(--pink-accent); border-radius: 50%; opacity: 0.08; }
  .dollie-hero::after { content: ''; position: absolute; bottom: -46px; left: -20px; width: 110px; height: 110px; border: 1.5px solid var(--pink-accent); border-radius: 50%; opacity: 0.06; }
  .dollie-hero-eyebrow {
    display: inline-flex; align-items: center; gap: 5px;
    font-size: 11.5px; font-weight: 700; color: var(--pink-accent);
    letter-spacing: 0.6px; text-transform: uppercase;
    position: relative; z-index: 1;
  }
  .dollie-hero-eyebrow .icon { width: 13px; height: 13px; }
  .dollie-hero-num { font-size: 52px; font-weight: 800; color: var(--text); line-height: 1; margin-top: 14px; letter-spacing: -1px; font-variant-numeric: tabular-nums; position: relative; z-index: 1; }
  .dollie-hero-unit { font-size: 13px; font-weight: 700; color: var(--text-secondary); letter-spacing: 2px; text-transform: uppercase; margin-top: 2px; position: relative; z-index: 1; }
  .dollie-hero-rub { font-size: 13.5px; color: var(--text-secondary); margin-top: 10px; position: relative; z-index: 1; }
  .dollie-hero-footer { display: flex; justify-content: center; margin-top: 18px; position: relative; z-index: 1; }
  .text-link {
    display: inline-flex; align-items: center; gap: 4px;
    font-size: 12.5px; font-weight: 700; color: var(--pink-accent);
    background: none; border: none; padding: 0; cursor: pointer;
  }
  .text-link .icon { width: 13px; height: 13px; }

  .dollie-section { margin-bottom: 24px; }
  .dollie-section-title { font-size: 14.5px; font-weight: 700; color: var(--text); margin: 0 0 12px; }
  .dollie-section-title.with-link { display: flex; justify-content: space-between; align-items: center; }

  .howitworks-card {
    flex: 0 0 auto; scroll-snap-align: start; width: 148px;
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 18px; padding: 16px 14px;
  }
  .howitworks-index { font-size: 11px; font-weight: 700; color: var(--pink-accent); letter-spacing: 0.5px; }
  .howitworks-title { font-size: 13.5px; font-weight: 700; color: var(--text); margin-top: 8px; }
  .howitworks-desc { font-size: 11.5px; color: var(--text-secondary); margin-top: 3px; line-height: 1.4; }

  .scroll-row {
    display: flex; gap: 12px; overflow-x: auto;
    scroll-snap-type: x mandatory; -webkit-overflow-scrolling: touch;
    padding: 2px 2px 6px; scrollbar-width: none;
  }
  .scroll-row::-webkit-scrollbar { display: none; }

  .reward-row {
    display: flex; align-items: center; gap: 12px;
    padding: 12px 2px; border-bottom: 1px solid var(--border);
    width: 100%; text-align: left; background: none;
    border-left: none; border-right: none; border-top: none;
    color: var(--text);
  }
  .reward-row:last-child { border-bottom: none; }
  .reward-row-done { opacity: 0.65; }
  .reward-icon {
    width: 38px; height: 38px; border-radius: var(--r-pill);
    background: var(--pink-soft); color: var(--pink-accent);
    display: flex; align-items: center; justify-content: center; flex-shrink: 0;
  }
  .reward-icon .icon { width: 17px; height: 17px; }
  .reward-icon-done { background: var(--border); color: var(--text-secondary); }
  .reward-main { flex: 1; min-width: 0; }
  .reward-title { font-size: 13.5px; font-weight: 700; color: var(--text); }
  .reward-subtitle { font-size: 11.5px; color: var(--text-secondary); margin-top: 1px; }
  .reward-amount { font-size: 13.5px; font-weight: 800; color: var(--pink-accent); flex-shrink: 0; padding-left: 8px; white-space: nowrap; }

  .tx-row {
    display: flex; align-items: center; gap: 12px;
    padding: 12px 2px; border-bottom: 1px solid var(--border);
    width: 100%; text-align: left; background: none;
    border-left: none; border-right: none; border-top: none;
    color: var(--text);
  }
  .tx-row:last-child { border-bottom: none; }
  .tx-icon { width: 38px; height: 38px; border-radius: var(--r-pill); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .tx-icon .icon { width: 16px; height: 16px; }
  .tx-icon.pos { background: var(--pink-soft); color: var(--pink-accent); }
  .tx-icon.neg { background: var(--border); color: var(--text-secondary); }
  .tx-main { flex: 1; min-width: 0; }
  .tx-title { font-size: 13.5px; font-weight: 700; color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .tx-subtitle { font-size: 11.5px; color: var(--text-secondary); margin-top: 1px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .tx-side { text-align: right; flex-shrink: 0; padding-left: 6px; }
  .tx-amount { font-size: 14px; font-weight: 800; font-variant-numeric: tabular-nums; }
  .tx-amount.pos { color: var(--pink-accent); }
  .tx-amount.neg { color: var(--text-secondary); }
  .tx-date { font-size: 10.5px; color: var(--text-secondary); margin-top: 2px; }
  .tx-load-more { margin-top: 14px; }

  .dollie-filters { display: flex; gap: 8px; margin-bottom: 14px; }
  .dollie-filter-pill {
    padding: 7px 14px; border-radius: var(--r-pill);
    border: 1px solid var(--border); background: var(--surface);
    font-size: 12.5px; font-weight: 600; color: var(--text-secondary);
  }
  .dollie-filter-pill.active { background: var(--pink-accent); border-color: var(--pink-accent); color: #FFFFFF; }
  .dollie-back-btn {
    display: inline-flex; align-items: center; gap: 4px;
    font-size: 12.5px; font-weight: 700; color: var(--pink-accent);
    background: none; border: none; padding: 4px 0; margin-bottom: 10px;
  }
  .dollie-back-btn .icon { width: 15px; height: 15px; transform: rotate(180deg); }
  .dollie-history-balance-line { font-size: 13px; color: var(--text-secondary); margin-bottom: 16px; }
  .dollie-history-balance-line b { color: var(--text); font-weight: 700; }
  .tx-detail-amount { text-align: center; padding: 6px 0 18px; }
  .tx-detail-amount .num { font-size: 34px; font-weight: 800; font-variant-numeric: tabular-nums; }
  .tx-detail-amount .num.pos { color: var(--pink-accent); }
  .tx-detail-amount .num.neg { color: var(--text); }
  .tx-detail-amount .sub { font-size: 12.5px; color: var(--text-secondary); margin-top: 4px; }

  .banner-row { scroll-snap-type: x mandatory; margin-bottom: 8px; }
  .banner-card {
    flex: 0 0 auto; scroll-snap-align: start;
    width: calc(100% - 44px); max-width: 340px; min-height: 152px;
    background: linear-gradient(150deg, var(--surface-soft) 0%, var(--surface) 100%);
    border: 1px solid var(--border); border-radius: 22px;
    overflow: hidden; display: flex; text-align: left; color: var(--text);
  }
  .banner-card-text { flex: 1; min-width: 0; padding: 18px 16px; display: flex; flex-direction: column; justify-content: space-between; }
  .banner-eyebrow { font-size: 10.5px; font-weight: 700; color: var(--pink-accent); letter-spacing: 0.6px; text-transform: uppercase; }
  .banner-title { font-size: 16px; font-weight: 800; color: var(--text); margin-top: 6px; line-height: 1.25; }
  .banner-subtitle { font-size: 12px; color: var(--text-secondary); margin-top: 4px; line-height: 1.35;
    display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .banner-cta { display: inline-flex; align-items: center; gap: 4px; font-size: 12.5px; font-weight: 700; color: var(--pink-accent); margin-top: 10px; }
  .banner-cta .icon { width: 13px; height: 13px; }
  .banner-image-wrap { width: 108px; flex-shrink: 0; position: relative; background: var(--pink-soft); }
  .banner-image-wrap img { width: 100%; height: 100%; object-fit: cover; display: block; opacity: 0; transition: opacity 0.25s ease; }
  .banner-image-wrap img.loaded { opacity: 1; }
  .banner-dots { display: flex; justify-content: center; gap: 6px; margin-bottom: 18px; }
  .banner-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--border); transition: all 0.2s ease; }
  .banner-dot.active { background: var(--pink-accent); width: 16px; border-radius: 3px; }
  .banner-placeholder { width: 100%; text-align: center; padding: 22px 16px; color: var(--text-secondary); background: var(--pink-soft); border-radius: 20px; font-size: 12.5px; margin-bottom: 18px; }

  .orders-summary-card {
    display: flex; align-items: center; gap: 12px;
    background: var(--surface); border: 1px solid var(--border);
    border-radius: var(--r-lg); padding: 14px 16px; width: 100%;
    text-align: left; box-shadow: var(--shadow-soft); margin-bottom: 14px;
  }
  .orders-summary-icon {
    width: 38px; height: 38px; border-radius: 999px; background: var(--pink-soft);
    display: flex; align-items: center; justify-content: center; color: var(--pink-accent); flex-shrink: 0;
  }
  .orders-summary-text { flex: 1; font-size: 13.5px; font-weight: 600; color: var(--text); }

  .screen-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; gap: 8px; flex-wrap: nowrap; }
  .screen-header h1 { font-size: 20px; font-weight: 700; letter-spacing: -0.2px; color: var(--text); flex-shrink: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .screen-header-actions { display: flex; gap: 6px; flex-shrink: 0; }
  .order-card {
    background: var(--surface); border-radius: var(--r-lg);
    padding: 16px; margin-bottom: 12px; box-shadow: var(--shadow-soft);
    width: 100%; text-align: left; color: var(--text);
    min-height: 110px;
  }
  .order-card:active { transform: scale(0.98); }
  .order-card-top { display: flex; align-items: center; gap: 12px; margin-bottom: 10px; }
  .order-thumb {
    width: 44px; height: 44px; border-radius: var(--r-md); background: var(--pink-soft);
    display: flex; align-items: center; justify-content: center; color: var(--pink-accent); flex-shrink: 0;
  }
  .order-info { flex: 1; min-width: 0; }
  .order-title { font-size: 14.5px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: var(--text); }
  .order-id { font-size: 11.5px; color: var(--text-secondary); margin-top: 1px; }
  .order-chevron { color: var(--text-secondary); flex-shrink: 0; }
  .order-status-line { display: flex; align-items: center; gap: 6px; font-size: 12.5px; font-weight: 700; color: var(--pink-accent); margin-bottom: 8px; }
  .order-status-line .icon { width: 15px; height: 15px; }
  .order-meta { font-size: 11px; color: var(--text-secondary); margin-top: 8px; }
  .progress-bar-track { height: 6px; border-radius: 3px; background: var(--border); overflow: hidden; }
  .progress-bar-fill { height: 100%; background: var(--pink-accent); border-radius: 3px; transition: width 0.3s ease; }

  .timeline { margin: 16px 0 6px; }
  .timeline-step { display: flex; gap: 12px; position: relative; padding-bottom: 20px; }
  .timeline-step:last-child { padding-bottom: 0; }
  .timeline-step::before { content: ''; position: absolute; left: 10px; top: 22px; bottom: -2px; width: 2px; background: var(--border); }
  .timeline-step:last-child::before { display: none; }
  .timeline-dot {
    width: 22px; height: 22px; border-radius: var(--r-pill); background: var(--border);
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0; color: #FFFFFF; z-index: 1;
  }
  .timeline-step.done .timeline-dot { background: var(--pink-accent); }
  .timeline-step.current .timeline-dot { background: var(--pink-accent); box-shadow: 0 0 0 4px var(--pink-soft); }
  .timeline-step.done .timeline-dot .icon, .timeline-step.current .timeline-dot .icon { width: 12px; height: 12px; }
  .timeline-body { padding-top: 1px; }
  .timeline-label { font-size: 13.5px; font-weight: 600; color: var(--text-secondary); }
  .timeline-step.done .timeline-label, .timeline-step.current .timeline-label { color: var(--text); }
  .timeline-date { font-size: 11.5px; color: var(--text-secondary); margin-top: 2px; }

  .info-row {
    display: flex; align-items: center; gap: 8px;
    font-size: 13px; color: var(--text-secondary);
    padding: 10px 0; border-top: 1px solid var(--border);
  }
  .info-row .icon { width: 17px; height: 17px; color: var(--pink-accent); flex-shrink: 0; }
  .info-row b { color: var(--text); }

  .skeleton-card { background: var(--surface); border-radius: var(--r-lg); padding: 16px; margin-bottom: 12px; box-shadow: var(--shadow-soft); min-height: 110px; }
  .skeleton-row { display: flex; gap: 12px; align-items: center; margin-bottom: 10px; }
  .skeleton-thumb { width: 44px; height: 44px; border-radius: var(--r-md); flex-shrink: 0; }
  .skeleton-thumb, .skeleton-line {
    background: linear-gradient(90deg, var(--pink-soft) 25%, var(--surface-soft) 37%, var(--pink-soft) 63%);
    background-size: 400% 100%;
    animation: shimmer 1.4s ease infinite;
  }
  .skeleton-line { height: 10px; border-radius: 6px; margin-bottom: 8px; }
  .skeleton-line:last-child { margin-bottom: 0; }
  .skeleton-line.w-40 { width: 40%; } .skeleton-line.w-70 { width: 70%; }
  .skeleton-bar { height: 6px; border-radius: 3px; width: 100%; }
  @keyframes shimmer { 0% { background-position: 100% 50%; } 100% { background-position: 0 50%; } }

  .empty-state { text-align: center; padding: 30px 16px 8px; }
  .empty-illustration { width: 96px; height: 96px; margin-bottom: 4px; }
  .empty-state h3 { font-size: 15.5px; font-weight: 700; margin-top: 8px; color: var(--text); }
  .empty-state p { font-size: 13px; color: var(--text-secondary); line-height: 1.55; margin: 6px auto 16px; max-width: 280px; }

  .profile-card { display: flex; align-items: center; gap: 14px; background: var(--surface); border-radius: var(--r-lg); padding: 16px; box-shadow: var(--shadow-soft); margin-bottom: 14px; }
  .profile-card .avatar { overflow: hidden; }
  .profile-card .avatar img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .avatar { width: 52px; height: 52px; border-radius: var(--r-pill); background: var(--pink-soft); display: flex; align-items: center; justify-content: center; color: var(--pink-accent); flex-shrink: 0; }
  .avatar.big { width: 58px; height: 58px; margin: 0 auto 10px; }
  .profile-name { font-size: 15.5px; font-weight: 700; color: var(--text); }
  .profile-sub { font-size: 12px; color: var(--text-secondary); margin-top: 2px; }
  .stat-row { display: flex; gap: 10px; margin-bottom: 18px; }
  .stat-box { flex: 1; background: var(--surface); border-radius: var(--r-md); padding: 14px; box-shadow: var(--shadow-soft); text-align: center; }
  .stat-box .num { font-size: 20px; font-weight: 800; color: var(--pink-accent); }
  .stat-box .label { font-size: 11px; color: var(--text-secondary); margin-top: 2px; }
  .menu-list { background: var(--surface); border-radius: var(--r-lg); box-shadow: var(--shadow-soft); overflow: hidden; margin-bottom: 12px; }
  .menu-item {
    width: 100%; display: flex; align-items: center; gap: 12px;
    padding: 15px 16px; font-size: 14px; font-weight: 600; color: var(--text);
    border-bottom: 1px solid var(--border); min-height: 50px;
  }
  .menu-item:last-child { border-bottom: none; }
  .menu-item .icon { color: var(--pink-accent); width: 20px; height: 20px; }
  .menu-item span.label { flex: 1; text-align: left; }
  .menu-item .icon.chev { color: var(--text-secondary); width: 18px; height: 18px; }
  .menu-item .badge { font-size: 10.5px; font-weight: 700; color: var(--text-secondary); background: var(--bg); padding: 3px 8px; border-radius: var(--r-pill); }

  .help-item { background: var(--surface); border-radius: var(--r-md); margin-bottom: 8px; overflow: hidden; box-shadow: var(--shadow-soft); }
  .help-item-head { width: 100%; display: flex; align-items: center; gap: 12px; padding: 14px 16px; font-size: 13.5px; font-weight: 700; min-height: 48px; color: var(--text); }
  .help-item-head .icon { color: var(--pink-accent); }
  .help-item-head span.label { flex: 1; text-align: left; }
  .help-item-head .icon.chev { color: var(--text-secondary); transition: transform 0.2s ease; }
  .help-item.open .help-item-head .icon.chev { transform: rotate(180deg); }
  .help-item-body { display: none; padding: 0 16px 14px; font-size: 13px; color: var(--text-secondary); line-height: 1.6; }
  .help-item.open .help-item-body { display: block; }

  .referral-stepper { margin-bottom: 22px; }
  .referral-step { display: flex; gap: 14px; position: relative; padding-bottom: 18px; }
  .referral-step:last-child { padding-bottom: 0; }
  .referral-step::before { content: ''; position: absolute; left: 13px; top: 30px; bottom: -2px; width: 2px; background: var(--border); }
  .referral-step:last-child::before { display: none; }
  .referral-step-num {
    width: 26px; height: 26px; border-radius: var(--r-pill);
    background: var(--pink-soft); color: var(--pink-accent);
    display: flex; align-items: center; justify-content: center;
    font-size: 11px; font-weight: 800; flex-shrink: 0; z-index: 1;
  }
  .referral-step-text { font-size: 13px; color: var(--text-secondary); line-height: 1.5; padding-top: 3px; }
  .referral-step-text b { color: var(--pink-accent); }
  .referral-stats-row { display: flex; gap: 10px; }
  .referral-stat-box { flex: 1; background: var(--surface); border: 1px solid var(--border); border-radius: var(--r-md); padding: 14px; text-align: center; }
  .referral-stat-box .num { font-size: 20px; font-weight: 800; color: var(--pink-accent); }
  .referral-stat-box .label { font-size: 10.5px; color: var(--text-secondary); margin-top: 3px; }

  .reviews-stat-card {
    background: linear-gradient(145deg, var(--surface) 0%, var(--surface-soft) 100%);
    border: 1px solid var(--border); border-radius: var(--r-xl);
    padding: 18px; box-shadow: var(--shadow-card); margin-bottom: 14px;
  }
  .reviews-rating-head { display: flex; align-items: center; gap: 14px; }
  .reviews-average { font-size: 34px; line-height: 1; font-weight: 800; letter-spacing: -1px; }
  .reviews-stars { display: flex; gap: 2px; color: var(--star); }
  .reviews-stars .icon { width: 15px; height: 15px; fill: currentColor; stroke: currentColor; }
  .reviews-total { margin-top: 5px; font-size: 11.5px; color: var(--text-secondary); }
  .rating-bars { flex: 1; display: grid; gap: 5px; }
  .rating-bar-row { display: grid; grid-template-columns: 28px 1fr 25px; align-items: center; gap: 7px; font-size: 10.5px; color: var(--text-secondary); }
  .rating-track { height: 5px; border-radius: 999px; background: var(--border); overflow: hidden; }
  .rating-fill { height: 100%; border-radius: 999px; background: var(--pink-accent); transition: width .35s ease; }

  .reviews-photos-block {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: var(--r-lg); padding: 14px; margin-bottom: 14px;
    box-shadow: var(--shadow-soft);
  }
  .reviews-photos-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; gap: 8px; flex-wrap: wrap; }
  .reviews-photos-title { font-size: 13.5px; font-weight: 700; color: var(--text); display: flex; align-items: center; gap: 6px; }
  .reviews-photos-title .icon { width: 15px; height: 15px; color: var(--pink-accent); }

  .reviews-photos-grid {
    display: flex;
    gap: 6px;
    overflow-x: auto;
    overflow-y: hidden;
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;
    padding-bottom: 4px;
    scrollbar-width: none;
    touch-action: pan-x;
  }
  .reviews-photos-grid::-webkit-scrollbar { display: none; }
  .reviews-photo-cell {
    flex: 0 0 auto;
    width: 88px; height: 88px;
    position: relative; border-radius: 10px; overflow: hidden;
    background: var(--surface-soft); cursor: pointer; padding: 0;
    scroll-snap-align: start;
  }
  .reviews-photo-cell img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .reviews-photos-all-btn {
    display: inline-flex; align-items: center; gap: 4px;
    font-size: 12px; font-weight: 700; color: var(--pink-accent);
    background: none; border: none; padding: 0;
  }
  .reviews-photos-all-btn .icon { width: 12px; height: 12px; }

  .reviews-toolbar { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin: 18px 0 10px; flex-wrap: wrap; }
  .reviews-toolbar-title { font-size: 14.5px; font-weight: 700; }
  .review-sort-btn { max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .review-sort-btn .icon { width: 14px; height: 14px; }

  .review-cta {
    width: 100%; display: flex; align-items: center; gap: 14px;
    padding: 14px 16px; background: var(--surface); border: 1px solid var(--border);
    border-radius: var(--r-lg); box-shadow: var(--shadow-soft); margin-bottom: 14px; text-align: left;
  }
  .review-cta .review-cta-icon { width: 40px; height: 40px; border-radius: 14px; background: var(--pink-soft); display: flex; align-items: center; justify-content: center; color: var(--pink-accent); flex-shrink: 0; }
  .review-cta .review-cta-icon .icon { width: 20px; height: 20px; }
  .review-cta-main {
    flex: 1; min-width: 0; display: flex; flex-direction: column;
    align-items: flex-start; gap: 8px;
  }
  .review-cta-title {
    display: block; font-size: 13.5px; font-weight: 800; line-height: 1.25;
  }
  .review-cta-sub {
    display: block; width: 100%; font-size: 11.5px; color: var(--text-secondary);
    line-height: 1.4; margin: 0; white-space: normal; overflow-wrap: anywhere;
  }

  .review-card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: var(--r-lg); padding: 15px; margin-bottom: 10px;
    box-shadow: var(--shadow-soft); overflow: hidden;
  }
  .review-card-head { display: flex; align-items: center; gap: 10px; }

  .review-author-hit {
    flex: 1; min-width: 0;
    display: flex; align-items: center; gap: 10px;
    padding: 4px 6px 4px 0;
    margin: -4px 0;
    background: none; border: none;
    text-align: left; color: inherit;
    border-radius: 12px;
    transition: background 0.15s ease;
    cursor: pointer;
  }
  .review-author-hit:active { background: var(--surface-soft); }
  .review-author-hit.is-static { cursor: default; }
  .review-author-hit.is-static:active { background: none; }

  .review-avatar { width: 36px; height: 36px; border-radius: 50%; background: var(--pink-soft); display: flex; align-items: center; justify-content: center; color: var(--pink-accent); flex-shrink: 0; overflow: hidden; }
  .review-avatar .icon { width: 18px; height: 18px; }
  .review-avatar img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .review-avatar.letter { font-weight: 800; font-size: 15px; color: var(--pink-accent); }

  .review-author { flex: 1; min-width: 0; }
  .review-author-name { font-size: 13px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .review-author-user { display: block; font-size: 10.5px; color: var(--text-secondary); margin-top: 2px; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .review-profile-link { display: inline-flex; align-items: center; justify-content: flex-start; gap: 3px; margin-top: 5px; padding: 0; border: 0; background: transparent; color: var(--pink-accent); font-size: 10.5px; font-weight: 700; line-height: 14px; vertical-align: middle; white-space: nowrap; }
  .review-author-chevron { color: currentColor; width: 12px; height: 12px; flex: 0 0 12px; margin: 0; display: block; position: relative; top: 1px; }
  .review-author-chevron-wrap { display: inline-flex; align-items: center; justify-content: center; gap: 3px; max-width: 100%; }

  .review-date { font-size: 10.5px; color: var(--text-secondary); align-self: flex-start; white-space: nowrap; }

  .review-rating { display: flex; gap: 2px; margin: 10px 0 7px; color: var(--star); }
  .review-rating .icon { width: 14px; height: 14px; fill: currentColor; stroke: currentColor; }
  .review-rating .icon.off { opacity: 0.25; fill: none; }

  .review-text {
    font-size: 13px; line-height: 1.55; color: var(--text);
    white-space: pre-wrap; overflow-wrap: anywhere; word-break: break-word;
    display: block; max-width: 100%;
  }
  .review-text.clamped {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 4;
    line-clamp: 4;
    overflow: hidden;
    max-height: 6.2em;
  }
  .review-text.expanded {
    display: block !important;
    -webkit-line-clamp: unset !important;
    line-clamp: unset !important;
    max-height: none !important;
    overflow: visible !important;
  }
  .review-read-more {
    display: inline-flex; align-items: center;
    color: var(--pink-accent); font-size: 12px; font-weight: 700;
    margin-top: 7px; background: none; border: none; padding: 0;
    cursor: pointer; line-height: 1.4;
  }
  .review-read-more:active { opacity: .72; }

  .review-order-meta { font-size: 10.5px; color: var(--text-secondary); margin-top: 10px; }

  .review-photos {
    display: flex;
    gap: 6px;
    overflow-x: auto;
    overflow-y: hidden;
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;
    padding-bottom: 4px;
    margin-top: 11px;
    scrollbar-width: none;
    touch-action: pan-x;
  }
  .review-photos::-webkit-scrollbar { display: none; }
  .review-photo-thumb {
    flex: 0 0 auto;
    width: 96px; height: 96px;
    position: relative;
    border-radius: 12px;
    overflow: hidden;
    background: var(--surface-soft);
    cursor: pointer;
    padding: 0;
    scroll-snap-align: start;
  }
  .review-photo-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .review-photo-more {
    position: absolute; inset: 0;
    display: flex; align-items: center; justify-content: center;
    background: rgba(30, 20, 24, .48);
    color: white; font-size: 15px; font-weight: 800;
  }
  @media (max-width: 360px) {
    .review-photo-thumb { width: 80px; height: 80px; }
    .reviews-photo-cell { width: 76px; height: 76px; }
  }

  .review-sort-sheet-list { display: grid; gap: 8px; }
  .review-sort-option {
    width: 100%; display: flex; align-items: center; gap: 12px;
    padding: 14px 15px; background: var(--surface); border: 1px solid var(--border);
    border-radius: 14px; text-align: left; font-size: 13.5px; font-weight: 600;
  }
  .review-sort-option.selected { border-color: var(--pink-accent); background: var(--surface-soft); }
  .review-sort-option .sort-icon {
    width: 34px; height: 34px; border-radius: 10px;
    background: var(--pink-soft); color: var(--pink-accent);
    display: flex; align-items: center; justify-content: center; flex-shrink: 0;
  }
  .review-sort-option .sort-icon .icon { width: 16px; height: 16px; }
  .review-sort-option .check { margin-left: auto; color: var(--pink-accent); }
  .review-sort-option .check .icon { width: 18px; height: 18px; }

  .review-order-pick { width: 100%; text-align: left; background: var(--surface); border: 1px solid var(--border); border-radius: var(--r-md); padding: 13px 15px; margin-bottom: 8px; color: var(--text); }
  .review-order-pick-title { font-size: 13.5px; font-weight: 700; }
  .review-order-pick-meta { font-size: 10.5px; color: var(--text-secondary); margin-top: 3px; }

  .review-star-row { display: flex; justify-content: center; gap: 6px; margin: 8px 0 18px; }
  .review-star-btn {
    width: 48px; height: 48px; display: flex; align-items: center; justify-content: center;
    color: var(--border); border-radius: 14px;
    transition: transform .12s ease, background .15s ease, color .15s ease;
  }
  .review-star-btn .icon { width: 29px; height: 29px; transition: fill 0.15s ease, stroke 0.15s ease, transform 0.15s ease; pointer-events: none; }
  .review-star-btn.active { color: var(--star); background: var(--surface-soft); }
  .review-star-btn.active .icon { fill: currentColor; stroke: currentColor; }
  .review-star-btn:active { transform: scale(.92); }
  .review-rating-hint { text-align: center; font-size: 11.5px; color: var(--text-secondary); margin: -10px 0 13px; }

  #sheet-review .sheet-content {
    padding-bottom: max(18px, calc(18px + var(--safe-b)));
  }
  #sheet-review .sheet-header {
    position: sticky; top: 0; z-index: 3;
    background: var(--surface);
    padding-bottom: 10px;
  }
  #sheet-review .sheet-content > .dollie-subtitle {
    margin-bottom: 14px !important;
  }
  .review-textarea {
    width: 100%; height: 168px; min-height: 168px; max-height: 168px;
    box-sizing: border-box;
    border: 1px solid var(--border); border-radius: 17px;
    padding: 15px 15px 16px; font-size: 14px; line-height: 1.55;
    resize: none; outline: none; color: var(--text); background: var(--surface);
    display: block; overflow-y: auto; overflow-x: hidden;
    -webkit-appearance: none; appearance: none;
    -webkit-user-select: text; user-select: text;
    -webkit-touch-callout: default;
    touch-action: pan-y;
    caret-color: var(--pink-accent);
    transition: border-color .15s ease, box-shadow .15s ease;
    scrollbar-width: thin;
    overscroll-behavior: contain;
  }
  .review-textarea::placeholder { color: var(--text-secondary); opacity: .82; }
  .review-textarea:focus { border-color: var(--pink-accent); box-shadow: 0 0 0 3px var(--pink-soft); }
  @media (max-width: 380px) {
    .review-textarea { height: 154px; min-height: 154px; max-height: 154px; font-size: 13.5px; }
  }
  .review-char-count { text-align: right; font-size: 10.5px; color: var(--text-secondary); margin-top: 5px; }

  .review-photo-picker { margin-top: 12px; }
  .review-photo-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 7px; margin-top: 9px; }
  .review-upload-tile, .review-upload-preview { position: relative; aspect-ratio: 1; border-radius: 13px; overflow: hidden; }
  .review-upload-tile {
    border: 1px dashed var(--pink-accent); background: var(--surface-soft);
    display: flex; align-items: center; justify-content: center; flex-direction: column;
    gap: 3px; color: var(--pink-accent); font-size: 10px; font-weight: 700; cursor: pointer;
  }
  .review-upload-tile .icon { width: 19px; height: 19px; }
  .review-upload-preview { background: var(--surface-soft); }
  .review-upload-preview img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .review-photo-remove { position: absolute; top: 4px; right: 4px; width: 24px; height: 24px; border-radius: 50%; background: rgba(30,20,24,.72); color: white; display: flex; align-items: center; justify-content: center; padding: 0; }
  .review-photo-remove .icon { width: 12px; height: 12px; }
  .review-photo-move { position: absolute; bottom: 4px; left: 4px; display: flex; gap: 3px; }
  .review-photo-move button { width: 23px; height: 23px; border-radius: 7px; background: rgba(30,20,24,.68); color: white; display: flex; align-items: center; justify-content: center; padding: 0; }
  .review-photo-move button[disabled] { opacity: 0.4; }
  .review-photo-move .icon { width: 11px; height: 11px; }

  .review-anon { margin-top: 14px; padding: 12px 13px; background: var(--surface-soft); border-radius: 14px; }
  .review-anon-title { font-size: 12px; font-weight: 700; margin-bottom: 8px; }
  .review-anon-options { display: grid; gap: 7px; }
  .review-anon-option { display: flex; align-items: center; gap: 9px; font-size: 12px; color: var(--text); }
  .review-anon-option input { accent-color: var(--pink-accent); width: 17px; height: 17px; }
  .review-form-note { font-size: 10.5px; color: var(--text-secondary); line-height: 1.45; margin-top: 8px; }
  .review-publish-btn { margin-top: 15px; }

  .review-skeleton { background: var(--surface); border-radius: var(--r-lg); padding: 15px; margin-bottom: 10px; box-shadow: var(--shadow-soft); }
  .review-skeleton .sk-line { height: 9px; border-radius: 6px; margin-bottom: 8px;
    background: linear-gradient(90deg, var(--pink-soft) 25%, var(--surface-soft) 37%, var(--pink-soft) 63%);
    background-size: 400% 100%; animation: shimmer 1.4s ease infinite; }
  .review-skeleton .sk-line:last-child { margin-bottom: 0; }
  .review-skeleton .w35{width:35%} .review-skeleton .w55{width:55%} .review-skeleton .w90{width:90%}

  .review-prompt-overlay {
    position: fixed; inset: 0; background: rgba(57,44,49,.38);
    display: flex; align-items: flex-end; justify-content: center;
    padding: 18px; opacity: 0; pointer-events: none;
    transition: opacity .22s ease; z-index: 80;
  }
  .review-prompt-overlay.open { opacity: 1; pointer-events: auto; }
  .review-prompt-card {
    width: min(480px, 100%); background: var(--surface);
    border: 1px solid var(--border); border-radius: 28px;
    padding: 22px 19px calc(19px + var(--safe-b));
    box-shadow: 0 -10px 45px rgba(57,44,49,.18);
    transform: translateY(18px); transition: transform .28s cubic-bezier(.22,1,.36,1);
  }
  .review-prompt-overlay.open .review-prompt-card { transform: translateY(0); }
  .review-prompt-icon { width: 58px; height: 58px; border-radius: 20px; background: var(--pink-soft); color: var(--pink-accent); display: flex; align-items: center; justify-content: center; margin-bottom: 13px; }
  .review-prompt-icon .icon { width: 27px; height: 27px; }
  .review-prompt-card h2 { font-size: 20px; letter-spacing: -.3px; margin-bottom: 5px; }
  .review-prompt-order { font-size: 12px; color: var(--text-secondary); margin-bottom: 13px; }
  .review-prompt-card p { font-size: 13px; line-height: 1.55; color: var(--text-secondary); }
  .review-prompt-reward { display: flex; align-items: center; gap: 8px; margin: 15px 0; padding: 11px 12px; border-radius: 13px; background: var(--surface-soft); font-size: 12.5px; font-weight: 700; color: var(--text); }
  .review-prompt-reward .icon { width: 18px; height: 18px; color: var(--pink-accent); }
  .review-prompt-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }

  .photo-lightbox {
    position: fixed; inset: 0; background: rgba(10,8,10,.97);
    display: flex; flex-direction: column;
    opacity: 0; pointer-events: none; transition: opacity .2s ease;
    z-index: 90;
  }
  .photo-lightbox.open { opacity: 1; pointer-events: auto; }
  .photo-lightbox-top {
    display: flex; align-items: center; justify-content: space-between;
    padding: calc(var(--safe-t) + 12px) 14px 8px;
    color: #fff; flex-shrink: 0;
  }
  .photo-lightbox-close {
    width: 40px; height: 40px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    color: white; background: rgba(255,255,255,.14);
    backdrop-filter: blur(8px);
  }
  .photo-lightbox-close .icon { width: 20px; height: 20px; }
  .photo-lightbox-counter {
    font-size: 12.5px; font-weight: 700; color: rgba(255,255,255,.85);
    background: rgba(255,255,255,.12); padding: 6px 12px; border-radius: 999px;
  }
  .photo-lightbox-viewport {
    flex: 1; position: relative; overflow: hidden;
    touch-action: pan-y; user-select: none;
  }
  .photo-lightbox-track {
    position: absolute; inset: 0;
    display: flex; align-items: center;
    transition: transform 0.32s cubic-bezier(.22,1,.36,1);
    will-change: transform;
  }
  .photo-lightbox-track.dragging { transition: none; }
  .photo-lightbox-slide {
    flex: 0 0 100%; height: 100%;
    display: flex; align-items: center; justify-content: center;
    padding: 0 8px;
  }
  .photo-lightbox-slide img {
    max-width: 100%; max-height: 100%; object-fit: contain;
    user-select: none; -webkit-user-drag: none; pointer-events: none;
  }
  .photo-lightbox-bottom {
    flex-shrink: 0;
    padding: 12px 18px calc(var(--safe-b) + 14px);
    background: linear-gradient(to top, rgba(10,8,10,.98), rgba(10,8,10,.6));
    color: #fff;
    max-height: 34vh; overflow-y: auto;
  }
  .photo-lightbox-author { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
  .photo-lightbox-author .avatar-mini { width: 30px; height: 30px; border-radius: 50%; background: rgba(255,255,255,.14); color: #fff; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .photo-lightbox-author .avatar-mini .icon { width: 15px; height: 15px; }
  .photo-lightbox-author-name { font-size: 12.5px; font-weight: 700; }
  .photo-lightbox-author-user { font-size: 10.5px; color: rgba(255,255,255,.65); }
  .photo-lightbox-stars { display: flex; gap: 2px; color: var(--star); margin-bottom: 6px; }
  .photo-lightbox-stars .icon { width: 13px; height: 13px; fill: currentColor; stroke: currentColor; }
  .photo-lightbox-stars .icon.off { opacity: 0.3; fill: none; }
  .photo-lightbox-text {
    font-size: 12.5px; line-height: 1.5; color: rgba(255,255,255,.88);
    white-space: pre-wrap; overflow-wrap: anywhere;
    display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .photo-lightbox-text.expanded { -webkit-line-clamp: unset; display: block; }
  .photo-lightbox-text-toggle { color: var(--pink-accent); font-size: 11.5px; font-weight: 700; margin-top: 4px; background: none; border: none; padding: 0; }
  .photo-lightbox-order-meta { font-size: 10.5px; color: rgba(255,255,255,.55); margin-top: 8px; }

  .my-reviews-list { display: grid; gap: 10px; }
  .my-review-item { background: var(--surface); border: 1px solid var(--border); border-radius: var(--r-md); padding: 13px 14px; }
  .my-review-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 6px; }
  .my-review-title { font-size: 13px; font-weight: 700; }
  .my-review-date { font-size: 10.5px; color: var(--text-secondary); }
  .my-review-stars { display: flex; gap: 2px; color: var(--star); margin-bottom: 6px; }
  .my-review-stars .icon { width: 13px; height: 13px; fill: currentColor; stroke: currentColor; }
  .my-review-stars .icon.off { opacity: 0.3; fill: none; }
  .my-review-text { font-size: 12.5px; line-height: 1.5; color: var(--text); white-space: pre-wrap; overflow-wrap: anywhere; }
  .my-review-photos { display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px; margin-top: 9px; }
  .my-review-photos img { width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 8px; display: block; cursor: pointer; }

  .orders-sort-list { display: grid; gap: 8px; }

  .theme-option-row {
    width: 100%; display: flex; align-items: center; gap: 12px;
    padding: 14px 16px; font-size: 14px; font-weight: 600; color: var(--text);
    background: var(--surface); border-radius: var(--r-md);
    box-shadow: var(--shadow-soft); margin-bottom: 8px; min-height: 50px;
  }
  .theme-option-row .icon { color: var(--pink-accent); width: 20px; height: 20px; }
  .theme-option-row .label-wrap { flex: 1; text-align: left; }
  .theme-option-row .label-wrap .title { font-size: 14px; font-weight: 700; }
  .theme-option-row .label-wrap .desc { font-size: 11.5px; color: var(--text-secondary); margin-top: 1px; font-weight: 500; }
  .theme-option-row .check-dot { width: 20px; height: 20px; border-radius: 50%; border: 2px solid var(--border); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .theme-option-row.selected .check-dot { background: var(--pink-accent); border-color: var(--pink-accent); color: #FFFFFF; }
  .theme-option-row.selected .check-dot .icon { width: 12px; height: 12px; color: #FFFFFF; }

  .privacy-card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: var(--r-lg); padding: 16px; margin-bottom: 14px;
    box-shadow: var(--shadow-soft);
  }
  .privacy-row { display: flex; align-items: center; gap: 12px; }
  .privacy-row-text { flex: 1; min-width: 0; }
  .privacy-row-title { font-size: 14px; font-weight: 700; }
  .privacy-row-desc { font-size: 11.5px; color: var(--text-secondary); margin-top: 3px; line-height: 1.45; }
  .toggle-switch {
    position: relative; width: 48px; height: 28px; border-radius: 999px;
    background: var(--border); flex-shrink: 0; cursor: pointer;
    transition: background 0.2s ease;
  }
  .toggle-switch.on { background: var(--pink-accent); }
  .toggle-switch::after {
    content: ''; position: absolute; top: 3px; left: 3px;
    width: 22px; height: 22px; border-radius: 50%; background: #fff;
    box-shadow: 0 2px 6px rgba(0,0,0,.18);
    transition: transform 0.2s cubic-bezier(.22,1,.36,1);
  }
  .toggle-switch.on::after { transform: translateX(20px); }
  .toggle-switch.busy { opacity: 0.6; pointer-events: none; }
  .privacy-preview-label { font-size: 11.5px; font-weight: 700; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.5px; margin: 4px 0 10px; }
  .privacy-preview {
    background: var(--surface-soft); border-radius: var(--r-md);
    padding: 14px; display: flex; align-items: center; gap: 12px;
  }
  .privacy-preview .avatar { width: 46px; height: 46px; }
  .privacy-preview-main { flex: 1; min-width: 0; }
  .privacy-preview-name { font-size: 14px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .privacy-preview-stats { font-size: 11.5px; color: var(--text-secondary); margin-top: 3px; }
  .privacy-preview-rating { display: inline-flex; align-items: center; gap: 3px; color: var(--star); font-size: 11.5px; font-weight: 700; margin-top: 4px; }
  .privacy-preview-rating .icon { width: 12px; height: 12px; fill: currentColor; stroke: currentColor; }

  .profile-hero {
    position: relative;
    text-align: center;
    padding: 2px 0 18px;
  }
  .profile-hero::before {
    content: ''; position: absolute; left: 50%; top: 0; transform: translateX(-50%);
    width: 92px; height: 92px; border-radius: 50%;
    background: var(--pink-soft); opacity: .72; filter: blur(18px); z-index: -1;
  }
  .profile-hero-avatar {
    width: 84px; height: 84px; border-radius: 50%;
    background: var(--pink-soft); color: var(--pink-accent);
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 13px;
    font-family: 'Fraunces', serif; font-style: italic; font-weight: 600;
    font-size: 36px; overflow: hidden;
    border: 3px solid var(--surface);
    box-shadow: 0 7px 22px rgba(57,44,49,0.10);
  }
  .profile-hero-avatar img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .profile-hero-avatar .icon { width: 40px; height: 40px; }
  .profile-hero-name {
    font-family: 'Fraunces', serif; font-style: italic; font-weight: 600;
    font-size: 23px; color: var(--text); letter-spacing: 0.1px;
    overflow-wrap: anywhere; line-height: 1.15;
  }
  .profile-hero-username {
    display: inline-flex; align-items: center; justify-content: center;
    font-size: 12px; color: var(--text-secondary); margin-top: 5px;
    max-width: 100%; overflow-wrap: anywhere;
  }
  .profile-hero-username-label { font-size: 11px; color: var(--text-secondary); margin-top: 5px; opacity: .78; }
  .profile-orders { margin: 0 0 23px; }
  .profile-member-since { display:flex; align-items:center; justify-content:center; gap:7px; margin:12px 0 4px; padding:9px 12px; border:1px solid var(--border); border-radius:12px; background:var(--surface-soft); color:var(--text-secondary); font-size:11px; font-weight:700; }
  .profile-member-since .icon { width:14px; height:14px; color:var(--pink-accent); flex:0 0 14px; }
  .profile-orders-title { display:flex; align-items:center; justify-content:space-between; margin:0 0 10px; font-size:15px; font-weight:800; }
  .profile-orders-title::after { content:'История'; font-size:10px; font-weight:700; color:var(--text-secondary); background:var(--surface-soft); border:1px solid var(--border); padding:5px 9px; border-radius:999px; }
  .profile-order-list { display:grid; gap:9px; }
  .profile-order-card { display:flex; align-items:center; gap:11px; padding:12px 13px; background:linear-gradient(180deg,var(--surface),var(--surface-soft)); border:1px solid var(--border); border-radius:15px; box-shadow:0 8px 22px rgba(30,20,28,.075),0 2px 6px rgba(30,20,28,.035); }
  .profile-order-icon { width:34px; height:34px; flex:0 0 34px; display:flex; align-items:center; justify-content:center; border-radius:11px; background:var(--pink-soft); color:var(--pink-accent); }
  .profile-order-icon .icon { width:17px; height:17px; }
  .profile-order-main { min-width:0; flex:1; }
  .profile-order-meta { display:flex; align-items:center; gap:7px; flex-wrap:wrap; font-size:10.5px; color:var(--text-secondary); margin-bottom:3px; }
  .profile-order-number { font-weight:800; color:var(--text); }
  .profile-order-date { color:var(--text-secondary); }
  .profile-order-title { font-size:12.5px; line-height:1.35; font-weight:700; color:var(--text); overflow-wrap:anywhere; }
  .profile-order-title.muted { color:var(--text-secondary); font-weight:600; }

  .profile-stats {
    display: flex; justify-content: center; gap: 0;
    margin: 17px auto 23px; max-width: 360px;
    background: var(--surface-soft); border: 1px solid var(--border); border-radius: 18px;
    padding: 15px 5px;
  }
  .profile-stat { flex: 1; text-align: center; position: relative; }
  .profile-stat + .profile-stat::before {
    content: ''; position: absolute; left: 0; top: 15%; bottom: 15%;
    width: 1px; background: var(--border);
  }
  .profile-stat-num { font-size: 20px; font-weight: 800; color: var(--text); font-variant-numeric: tabular-nums; }
  .profile-stat-num.accent { color: var(--pink-accent); }
  .profile-stat-label { font-size: 10.5px; color: var(--text-secondary); margin-top: 3px; letter-spacing: 0.2px; }
  .profile-stat-rating { display: inline-flex; align-items: center; gap: 3px; font-size: 20px; font-weight: 800; color: var(--pink-accent); }
  .profile-stat-rating .icon { width: 15px; height: 15px; fill: currentColor; stroke: currentColor; }

  .profile-reviews-title {
    display: flex; align-items: center; justify-content: space-between;
    font-size: 15px; font-weight: 800; color: var(--text);
    margin: 7px 0 12px; padding: 11px 13px;
    border-radius: 16px;
    background: linear-gradient(180deg, var(--surface), var(--surface-soft));
    border: 1px solid var(--border);
    box-shadow: 0 7px 22px rgba(30, 20, 28, .07), 0 2px 6px rgba(30, 20, 28, .04);
  }
  .profile-reviews-title::after {
    content: 'Публичные'; font-size: 10px; font-weight: 700; color: var(--pink-accent);
    background: var(--pink-soft); border: 1px solid rgba(255, 105, 155, .16);
    padding: 5px 9px; border-radius: 999px;
  }
  .profile-review-list { display: grid; gap: 12px; padding-bottom: 14px; }
  .profile-review-list .review-card {
    box-shadow: 0 10px 28px rgba(30, 20, 28, .09), 0 2px 7px rgba(30, 20, 28, .045);
    padding: 16px; border-color: rgba(30, 20, 28, .08);
    background: linear-gradient(180deg, var(--surface), var(--surface-soft));
  }
  .profile-review-list .review-card:active { transform: translateY(1px); }
  .profile-review-list .review-rating { margin-top: 2px; margin-bottom: 9px; }

  @media (max-width: 360px) {
    .profile-hero-avatar { width: 76px; height: 76px; font-size: 32px; }
    .profile-hero-name { font-size: 21px; }
    .profile-stat-num { font-size: 18px; }
  }

  .seasonal-banner {
    border-radius: var(--r-xl); padding: 18px 20px;
    margin-bottom: 18px; color: #FFFFFF;
    background: linear-gradient(140deg, var(--pink-accent), var(--pink));
    position: relative; overflow: hidden;
  }
  .seasonal-banner-eyebrow { font-size: 11px; font-weight: 700; letter-spacing: 0.4px; text-transform: uppercase; opacity: 0.85; }
  .seasonal-banner-title { font-size: 17px; font-weight: 800; margin-top: 6px; }
  .seasonal-banner-subtitle { font-size: 12.5px; margin-top: 4px; opacity: 0.9; }

  #theme-decorations { position: fixed; inset: 0; pointer-events: none; z-index: 0; overflow: hidden; contain: strict; }
  #theme-decorations .deco-item { position: absolute; opacity: 0.85; will-change: transform; }
  #theme-decorations .custom-theme-deco { position:absolute; object-fit:contain; pointer-events:none; will-change:transform; transform-origin:center; }

  @keyframes deco-fall { from { transform: translateY(-10vh); } to { transform: translateY(110vh); } }
  @keyframes deco-twinkle { 0%, 100% { opacity: 0.25; } 50% { opacity: 0.75; } }
  @keyframes deco-sway { 0%, 100% { transform: translateX(-8px); } 50% { transform: translateX(8px); } }
  @keyframes deco-fly {
    0% { transform: translateX(0) translateY(0); }
    50% { transform: translateX(60vw) translateY(-30px); }
    100% { transform: translateX(120vw) translateY(10px); }
  }

  .contact-card { text-align: center; padding: 6px 0 4px; }
  .contact-name { font-size: 16.5px; font-weight: 700; color: var(--text); }
  .contact-desc { font-size: 12.5px; color: var(--text-secondary); margin-top: 4px; line-height: 1.5; }

  .bottom-nav {
    position: fixed; left: 0; right: 0; bottom: 0;
    max-width: 480px; margin: 0 auto;
    height: calc(var(--nav-h) + var(--safe-b));
    padding-bottom: var(--safe-b);
    background: #fff8fb;
    border-radius: 24px 24px 0 0; box-shadow: var(--shadow-nav);
    display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); z-index: 46;
    transform: translate3d(0, var(--nav-shift, 0px), 0);
    font-family: -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
  }
  .nav-item {
    flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center;
    gap: 4px; color: var(--text-secondary); font-size: clamp(10px, 2.85vw, 12px);
    font-weight: 550; line-height: 14px; min-height: 44px; min-width: 0;
    white-space: nowrap; touch-action: manipulation;
  }
  .nav-item .icon { width: 22px; height: 22px; }
  .nav-item.active { color: var(--pink-accent); }

  .sheet-overlay {
    position: fixed; inset: 0; background: rgba(57,44,49,0.32);
    opacity: 0; pointer-events: none; transition: opacity 0.25s ease; z-index: 50;
  }
  .sheet-overlay.open { opacity: 1; pointer-events: auto; }

  .bottom-sheet {
    position: fixed; left: 0; right: 0; bottom: 0;
    max-width: 480px; margin: 0 auto;
    height: auto; max-height: calc(var(--tg-vh, 100vh) * 0.92);
    background: var(--surface);
    border-radius: 26px 26px 0 0;
    box-shadow: 0 -12px 40px rgba(57,44,49,0.16);
    transform: translateY(100%);
    transition: transform 0.36s cubic-bezier(.22,1,.36,1), max-height 0.36s cubic-bezier(.22,1,.36,1);
    z-index: 51;
    padding-bottom: calc(80px + var(--safe-b));
    overflow-y: auto; -webkit-overflow-scrolling: touch;
    display: none; overscroll-behavior: contain; color: var(--text);
  }
  .bottom-sheet.open { display: block; transform: translateY(0); }
  .bottom-sheet.expanded { max-height: calc(var(--tg-vh, 100vh) - var(--safe-t) - 14px); }
  .bottom-sheet.dragging { transition: none; }
  .sheet-handle-area { padding: 8px 0 2px; touch-action: none; cursor: grab; }
  .sheet-handle { width: 36px; height: 4px; background: var(--border); border-radius: 4px; margin: 6px auto 4px; }
  .sheet-content { padding: 8px 20px 4px; }
  .sheet-content h2 { font-size: 17.5px; font-weight: 700; margin-bottom: 14px; color: var(--text); }

  .sheet-header {
    display: flex; align-items: flex-start; justify-content: space-between;
    gap: 10px; margin-bottom: 14px;
  }
  .sheet-header h2 { margin-bottom: 0; flex: 1; min-width: 0; }
  .sheet-close-btn {
    width: 36px; height: 36px; border-radius: 50%;
    background: var(--bg); color: var(--text-secondary);
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0; transition: transform 0.15s ease, background 0.15s ease;
  }
  .sheet-close-btn:active { transform: scale(0.92); background: var(--surface-soft); }
  .sheet-close-btn .icon { width: 18px; height: 18px; }

  .toast {
    position: fixed; bottom: calc(var(--nav-h) + var(--safe-b) + 14px); left: 50%;
    transform: translateX(-50%) translateY(80px);
    background: var(--text); border-radius: var(--r-pill); padding: 12px 22px;
    font-size: 13px; font-weight: 600; color: #FFFFFF;
    box-shadow: 0 10px 28px rgba(57,44,49,0.25);
    z-index: 100; transition: transform 0.3s ease, opacity 0.3s ease;
    max-width: calc(100vw - 40px); text-align: center;
    opacity: 0; pointer-events: none;
  }
  .toast.show { transform: translateX(-50%) translateY(0); opacity: 1; }

  a[x-apple-data-detectors], a[href^="tel:"], a[href^="mailto:"], a[href^="date:"], a[href^="address:"], .app a {
    color: inherit !important; text-decoration: none !important;
    -webkit-text-fill-color: inherit !important;
  }

  @media (max-width: 360px) {
    .screen-header h1 { font-size: 18px; }
    .reviews-average { font-size: 30px; }
    .dollie-hero-num { font-size: 44px; }
    .banner-image-wrap { width: 88px; }
  }

  @media (prefers-reduced-motion: reduce) {
    * { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }
  }

  .review-author-name-row {
    display:flex; align-items:center; gap:4px; min-width:0; width:100%;}
  .review-author-name-row .review-author-name {
    min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;
  }
  .review-author-user-inline {
    margin-left:0; flex:0 0 auto; font-size:11px; line-height:1.2;
    color:var(--text-secondary); white-space:nowrap;
  }
  .review-author-name-row { display:flex; align-items:baseline; gap:4px; min-width:0; }
  .review-author-name { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
  .review-author-user-inline { flex:0 0 auto; color:var(--text-secondary); font-size:11px; line-height:1.2; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }

  .consent-gate {
    position: fixed; inset: 0; z-index: 9998;
    background: var(--bg);
    display: none; align-items: center; justify-content: center;
    padding: 24px 20px calc(24px + var(--safe-b));
    overflow-y: auto;
  }
  .consent-gate.open { display: flex; }
  .consent-card {
    width: 100%; max-width: 400px; margin: auto;
    background: var(--surface); border: 1px solid var(--border); border-radius: 28px;
    padding: 28px 22px; box-shadow: var(--shadow-card); text-align: center;
  }
  .consent-icon {
    width: 60px; height: 60px; border-radius: 20px; background: var(--pink-soft); color: var(--pink-accent);
    display: flex; align-items: center; justify-content: center; margin: 0 auto 16px;
  }
  .consent-icon .icon { width: 28px; height: 28px; }
  .consent-card h2 {
    font-family: 'Fraunces', serif; font-style: italic; font-weight: 600;
    font-size: 21px; margin-bottom: 10px; color: var(--text);
  }
  .consent-text { font-size: 13.5px; color: var(--text-secondary); line-height: 1.55; margin-bottom: 18px; }
  .consent-links { display: grid; gap: 8px; margin-bottom: 20px; text-align: left; }
  .consent-link {
    display: flex; align-items: center; gap: 10px;
    padding: 13px 14px; background: var(--surface-soft); border: 1px solid var(--border); border-radius: 14px;
    font-size: 13px; font-weight: 700; color: var(--text);
    transition: transform 0.15s ease;
  }
  .consent-link:active { transform: scale(0.98); }
  .consent-link .icon { color: var(--pink-accent); width: 18px; height: 18px; flex-shrink: 0; }
  .consent-link .link-label { flex: 1; min-width: 0; }
  .consent-link .chev { color: var(--text-secondary); width: 16px; height: 16px; flex-shrink: 0; }
  .consent-footnote { font-size: 10.5px; color: var(--text-secondary); line-height: 1.5; margin-top: 14px; }

  /* ============ КАТАЛОГ ============ */
  .catalog-intro { font-size: 13px; color: var(--text-secondary); margin: -6px 0 16px; line-height: 1.5; }
  .catalog-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; align-items: stretch; margin: 0 -10px; }
  .catalog-card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: var(--r-lg); box-shadow: var(--shadow-soft);
    overflow: hidden; color: var(--text);
    display: flex; flex-direction: column; min-width: 0;
  }
  .catalog-card-body { padding: 10px 11px 12px; display: flex; flex-direction: column; flex: 1; min-width: 0; }
  .catalog-card-title { font-size: 13.5px; font-weight: 800; line-height: 1.3; overflow-wrap: anywhere;
    display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .catalog-price { font-size: 16px; font-weight: 800; color: var(--pink-accent); margin-top: 4px; font-variant-numeric: tabular-nums; }
  .catalog-weight { font-size: 11px; color: var(--text-secondary); margin-top: 4px; line-height: 1.35; }
  .catalog-weight b { color: var(--text); font-weight: 700; white-space: nowrap; }
  .catalog-short { font-size: 11.5px; color: var(--text-secondary); line-height: 1.4; margin-top: 6px; overflow-wrap: anywhere;
    display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .catalog-actions { display: grid; gap: 6px; margin-top: auto; padding-top: 10px; }
  .catalog-actions .btn { padding: 8px 6px; font-size: 12px; min-height: 36px; width: 100%; }
  @media (max-width: 380px) { .catalog-grid { margin: 0 -12px; gap: 6px; } .catalog-card-body { padding: 9px 9px 10px; } }

  /* Галерея фото (листается свайпом) */
  .cat-gallery { position: relative; background: var(--pink-soft); overflow: hidden; }
  .cat-gallery.card { aspect-ratio: 1 / 1; }
  .cat-gallery.detail { aspect-ratio: 1 / 1; border-radius: var(--r-lg); margin-bottom: 14px; }
  .cat-gallery-track {
    display: flex; height: 100%; overflow-x: auto; overflow-y: hidden;
    scroll-snap-type: x mandatory; -webkit-overflow-scrolling: touch; scrollbar-width: none;
  }
  .cat-gallery-track::-webkit-scrollbar { display: none; }
  .cat-slide { flex: 0 0 100%; height: 100%; scroll-snap-align: start; padding: 0; display: block; }
  .cat-slide img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .cat-gallery-empty { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; color: var(--pink-accent); }
  .cat-gallery-empty .icon { width: 34px; height: 34px; }
  .cat-dots { position: absolute; left: 0; right: 0; bottom: 8px; display: flex; justify-content: center; gap: 5px; pointer-events: none; }
  .cat-dot { width: 6px; height: 6px; border-radius: 50%; background: rgba(255,255,255,.65); box-shadow: 0 0 0 1px rgba(57,44,49,.12); transition: all .2s ease; }
  .cat-dot.active { background: #fff; width: 14px; border-radius: 3px; }
  .cat-counter { position: absolute; top: 10px; right: 10px; background: rgba(30,20,24,.55); color: #fff; font-size: 11.5px; font-weight: 700; padding: 4px 9px; border-radius: 999px; pointer-events: none; }
  .cat-gallery.card .cat-counter { top: 7px; right: 7px; font-size: 10px; padding: 3px 7px; }

  .catalog-detail-price { font-size: 24px; font-weight: 800; color: var(--pink-accent); margin: 2px 0 12px; font-variant-numeric: tabular-nums; }
  .catalog-desc { font-size: 13.5px; line-height: 1.65; color: var(--text); white-space: pre-wrap; overflow-wrap: anywhere; margin-bottom: 8px; }
  .catalog-desc-collapsed { display:block; max-height: calc(1.65em * 4); overflow:hidden; position:relative; }
  .catalog-desc-expanded { display:block; max-height:none; overflow:visible; }
  .catalog-desc-toggle { display:inline-flex; align-items:center; gap:6px; padding:6px 0; min-height:34px; margin:0 0 12px; font-size:12.5px; font-weight:800; color:var(--pink-accent); cursor:pointer; touch-action:manipulation; }
  .catalog-size-picker { margin: 8px 0 16px; }
  .catalog-size-options { display:grid; grid-template-columns:repeat(auto-fit,minmax(58px,1fr)); gap:8px; }
  .catalog-size-option { min-height:46px; padding:10px 8px; border:1px solid var(--border); border-radius:14px; background:var(--surface); color:var(--text); font-size:14px; font-weight:800; box-shadow:var(--shadow-soft); transition:background .15s,border-color .15s,transform .15s; }
  .catalog-size-option:active { transform:scale(.97); }
  .catalog-size-option.selected { background:var(--pink-soft); border-color:var(--pink-accent); color:var(--pink-accent); box-shadow:0 0 0 2px color-mix(in srgb,var(--pink-accent) 16%,transparent); }
  .catalog-size-option[aria-pressed="true"]::after { content:' ✓'; }
  .catalog-size-help { margin-top:8px; font-size:11.5px; line-height:1.45; color:var(--text-secondary); }
  .catalog-weight-note { font-size: 11.5px; color: var(--text-secondary); line-height: 1.45; background: var(--surface-soft); border-radius: var(--r-md); padding: 10px 12px; margin: 10px 0; display: flex; gap: 8px; align-items: flex-start; }
  .catalog-weight-note .icon { width: 16px; height: 16px; color: var(--pink-accent); margin-top: 1px; }
  .weight-faq { margin-top: 4px; border: 1px solid var(--border); box-shadow: none; }
  .weight-faq .help-item-body p { margin: 0 0 9px; }
  .weight-faq .help-item-body p:last-child { margin-bottom: 0; }
  .weight-faq-important { background: var(--pink-soft); color: var(--text); border-radius: 12px; padding: 9px 11px; }
  .weight-faq-important b { color: var(--pink-accent); }
  .weight-faq h4 { font-size: 13px; font-weight: 800; color: var(--text); margin: 12px 0 6px; }

  .catalog-req-product { display: flex; gap: 12px; align-items: center; background: var(--surface-soft); border: 1px solid var(--border); border-radius: var(--r-lg); padding: 10px; margin-bottom: 16px; }
  .catalog-req-thumb { width: 56px; height: 56px; border-radius: var(--r-md); background: var(--pink-soft); overflow: hidden; flex-shrink: 0; display: flex; align-items: center; justify-content: center; color: var(--pink-accent); }
  .catalog-req-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .catalog-req-name { font-size: 13.5px; font-weight: 700; overflow-wrap: anywhere; }
  .catalog-req-price { font-size: 12.5px; color: var(--pink-accent); font-weight: 800; margin-top: 2px; }
  .qty-stepper { display: inline-flex; align-items: center; gap: 4px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--r-pill); padding: 4px; margin-bottom: 16px; }
  .qty-stepper button { width: 38px; height: 38px; border-radius: 50%; background: var(--pink-soft); color: var(--pink-accent); display: flex; align-items: center; justify-content: center; font-size: 20px; font-weight: 700; }
  .qty-stepper button:disabled { opacity: .4; }
  .qty-stepper .qty-val { min-width: 40px; text-align: center; font-size: 16px; font-weight: 800; font-variant-numeric: tabular-nums; }
  .catalog-req-textarea { height: 120px; min-height: 120px; max-height: 120px; }

  /* ============ ФОРТУНА ============ */
  .dl-ico { display: block; flex-shrink: 0; }

  /* Вход: карточка на главной, значок в шапке */
  .fortune-entry .orders-summary-text { display: flex; flex-direction: column; gap: 2px; }
  .fortune-entry .orders-summary-icon { position: relative; background: var(--surface-soft); }
  .fortune-entry .orders-summary-icon .dl-ico { width: 30px; height: 30px; }
  .fortune-entry .orders-summary-icon .dot { position: absolute; top: 0; right: 0; width: 9px; height: 9px; border-radius: 50%; background: var(--pink-accent); border: 2px solid var(--surface); }
  .fortune-entry-title { font-size: 13.5px; font-weight: 700; color: var(--text); }
  .fortune-entry-sub { font-size: 11.5px; font-weight: 600; color: var(--text-secondary); }
  .fortune-entry-sub.ready { color: var(--pink-accent); }
  .app-header-actions { display: flex; align-items: center; gap: 8px; }
  .icon-btn.fortune-btn.ready { color: var(--pink-accent); }
  .icon-btn.fortune-btn.ready .icon { animation: fortune-wiggle 2.8s ease-in-out infinite; transform-origin: 50% 55%; }
  @keyframes fortune-wiggle { 0%, 62%, 100% { transform: rotate(0); } 72% { transform: rotate(-40deg); } 82% { transform: rotate(28deg); } 92% { transform: rotate(-8deg); } }

  /* Экран */
  .fortune-back { margin-bottom: 4px; }
  .screen-header.fortune-title { display: flex; align-items: center; justify-content: flex-start; gap: 10px; }
  .fortune-title .dl-ico { width: 34px; height: 34px; }
  .fortune-title h1 { font-family: 'Fraunces', serif; font-style: italic; font-weight: 600; font-size: 25px; color: var(--text); }
  .fortune-subtitle { font-size: 13.5px; color: var(--text-secondary); margin: -6px 0 16px; line-height: 1.5; }
  .fortune-stage {
    background: radial-gradient(120% 70% at 50% 0%, var(--surface-soft) 0%, var(--surface) 70%);
    border: 1px solid var(--border); border-radius: var(--r-xl);
    padding: 26px 18px 20px; text-align: center; box-shadow: var(--shadow-card);
    position: relative; overflow: hidden;
  }
  .fortune-stage::before, .fortune-stage::after { content: ''; position: absolute; border-radius: 50%; border: 1.5px solid var(--pink-accent); pointer-events: none; }
  .fortune-stage::before { width: 170px; height: 170px; top: -70px; right: -60px; opacity: .08; }
  .fortune-stage::after { width: 120px; height: 120px; bottom: -50px; left: -40px; opacity: .07; }

  /* FortuneWheel: 4 слоя одного размера — обод (статичный), ротор, центр-кнопка, указатель */
  .fw { position: relative; width: min(318px, 82vw); aspect-ratio: 1; margin: 2px auto 20px; }
  .fw-layer { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
  .fw-rotor { transform: rotate(0deg); will-change: transform; }
  .fw-rotor text { font-family: 'Manrope', sans-serif; font-weight: 800; }
  .fw-bulb { transition: opacity .2s ease; }
  .fw.spinning .fw-bulb.odd { animation: fw-blink .42s steps(2, jump-none) infinite; }
  .fw.spinning .fw-bulb.even { animation: fw-blink .42s steps(2, jump-none) infinite reverse; }
  @keyframes fw-blink { from { opacity: 1; } to { opacity: .25; } }
  .fw-center {
    position: absolute; left: 50%; top: 50%; width: 27%; aspect-ratio: 1; transform: translate(-50%, -50%);
    border-radius: 50%; padding: 0; z-index: 3; transition: transform .15s ease, filter .2s ease;
  }
  .fw-center svg { width: 100%; height: 100%; display: block; }
  .fw-center:not(:disabled):active { transform: translate(-50%, -50%) scale(.93); }
  .fw-center:not(:disabled) { cursor: pointer; animation: fw-breathe 2.4s ease-in-out infinite; }
  .fw-center:disabled { cursor: default; }
  @keyframes fw-breathe { 0%, 100% { filter: drop-shadow(0 0 0 rgba(231,142,173,0)); } 50% { filter: drop-shadow(0 0 10px rgba(231,142,173,.55)); } }
  .fw-pointer { position: absolute; left: 50%; top: -4.5%; width: 12.5%; transform: translateX(-50%); transform-origin: 50% 30%; z-index: 4;
    filter: drop-shadow(0 4px 6px rgba(180,88,124,.35)); }
  .fw.spinning .fw-pointer { animation: fw-tick .16s ease-in-out infinite alternate; }
  @keyframes fw-tick { from { transform: translateX(-50%) rotate(-7deg); } to { transform: translateX(-50%) rotate(5deg); } }

  .fortune-spin-btn { margin-top: 2px; min-height: 52px; font-size: 15px; letter-spacing: .3px; }
  .fortune-spin-btn .icon { width: 19px; height: 19px; }
  .fortune-spin-btn:disabled { background: var(--surface-soft); color: var(--text-secondary); box-shadow: none; border: 1px solid var(--border); opacity: 1; }
  .fortune-hint { font-size: 11.5px; color: var(--text-secondary); margin-top: 10px; line-height: 1.45; }
  .fortune-attempt-info { display: flex; align-items: flex-start; gap: 7px; margin-top: 9px; padding: 8px 10px; border: 1px solid var(--border); background: var(--surface-soft); border-radius: 10px; color: var(--text-secondary); font-size: 11px; line-height: 1.4; text-align: left; }
  .fortune-attempt-info .info-dot { flex: 0 0 16px; width: 16px; height: 16px; border-radius: 50%; background: var(--surface); border: 1px solid var(--border); display: inline-flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 800; color: var(--text-secondary); margin-top: 1px; }
  .fortune-attempt-info b { color: var(--text); }
  .fortune-used { font-size: 13px; font-weight: 700; color: var(--text); margin-bottom: 8px; }
  .fortune-today-prize { display: inline-flex; align-items: center; gap: 8px; background: var(--pink-soft); color: var(--text);
    font-size: 13px; font-weight: 700; padding: 6px 14px 6px 6px; border-radius: var(--r-pill); margin: 0 0 12px; }
  .fortune-today-prize .dl-ico { width: 26px; height: 26px; }
  .fortune-countdown { font-size: 12px; color: var(--pink-accent); font-weight: 700; margin-top: 8px; font-variant-numeric: tabular-nums; }

  /* Награды */
  .fortune-prizes { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
  .fortune-prize { background: var(--surface); border: 1px solid var(--border); border-radius: var(--r-md); padding: 12px 6px 10px;
    text-align: center; box-shadow: var(--shadow-soft); display: flex; flex-direction: column; align-items: center; }
  .fortune-prize .dl-ico { width: 40px; height: 40px; }
  .fortune-prize .t { font-size: 11.5px; font-weight: 700; color: var(--text); margin-top: 6px; }
  .fortune-prize.rare { background: linear-gradient(160deg, var(--surface-soft), var(--surface)); }
  .fortune-rules-link { display: flex; justify-content: center; margin-top: 16px; }

  /* Окно результата */
  .fortune-result { text-align: center; padding: 2px 0 6px; }
  .fortune-result-art { position: relative; width: 132px; height: 132px; margin: 0 auto 12px; display: flex; align-items: center; justify-content: center; }
  .fortune-result-art .dl-ico { width: 104px; height: 104px; position: relative; z-index: 1; animation: fortune-pop .6s cubic-bezier(.22,1.5,.36,1) both; }
  .fortune-result-art::before { content: ''; position: absolute; inset: 0; border-radius: 50%;
    background: radial-gradient(circle, var(--pink-soft) 0%, transparent 70%); }
  .fortune-result-art.gold::before { background: radial-gradient(circle, rgba(251,227,166,.95) 0%, rgba(251,227,166,0) 70%); animation: fr-glow 1.8s ease-in-out infinite; }
  .fortune-result-art.gold::after { content: ''; position: absolute; inset: -10px; border-radius: 50%;
    background: conic-gradient(from 0deg, transparent 0 8%, rgba(245,214,137,.55) 10%, transparent 13% 33%, rgba(245,214,137,.55) 35%, transparent 38% 58%, rgba(245,214,137,.55) 60%, transparent 63% 83%, rgba(245,214,137,.55) 85%, transparent 88%);
    -webkit-mask: radial-gradient(circle, transparent 45%, #000 46%); mask: radial-gradient(circle, transparent 45%, #000 46%);
    animation: spin 9s linear infinite; }
  .fortune-result-art.doll::before { animation: fr-glow 2.2s ease-in-out infinite; }
  @keyframes fr-glow { 0%, 100% { transform: scale(.9); opacity: .75; } 50% { transform: scale(1.08); opacity: 1; } }
  @keyframes fortune-pop { from { transform: scale(.3) rotate(-12deg); opacity: 0; } to { transform: scale(1) rotate(0); opacity: 1; } }
  .fortune-result h3 { font-family: 'Fraunces', serif; font-style: italic; font-weight: 600; font-size: 24px; color: var(--text); }
  .fortune-result-amount { margin: 6px 0 4px; font-size: 34px; font-weight: 800; color: var(--pink-accent); font-variant-numeric: tabular-nums; }
  .fortune-result-amount.gold { color: #C99231; }
  .fortune-result .lead { font-size: 13.5px; color: var(--text-secondary); line-height: 1.5; }
  .fortune-result-balance { font-size: 12.5px; color: var(--text-secondary); margin-top: 2px; }
  .fortune-result-balance b { color: var(--text); }
  .fortune-result-note { font-size: 12.5px; color: var(--text-secondary); line-height: 1.5; background: var(--surface-soft); border-radius: var(--r-md); padding: 11px 13px; margin-top: 12px; }

  /* Предложение при входе */
  .fortune-offer { text-align: center; padding: 0 0 6px; }
  .fortune-offer-art { width: 96px; height: 96px; margin: 0 auto 10px; animation: fortune-pop .55s cubic-bezier(.22,1.5,.36,1) both; }
  .fortune-offer-art .dl-ico { width: 100%; height: 100%; animation: spin 14s linear infinite; }
  .fortune-offer h3 { font-family: 'Fraunces', serif; font-style: italic; font-weight: 600; font-size: 22px; color: var(--text); }
  .fortune-offer p { font-size: 13.5px; color: var(--text-secondary); line-height: 1.5; margin: 6px auto 4px; max-width: 300px; }
  .fortune-offer-prizes { display: flex; justify-content: center; gap: 4px; margin: 12px 0 2px; }
  .fortune-offer-prizes .dl-ico { width: 38px; height: 38px; }

  /* Правила */
  .fortune-rules p { font-size: 13px; color: var(--text-secondary); line-height: 1.55; margin-bottom: 9px; }
  .fortune-rules h4 { font-size: 13.5px; font-weight: 800; color: var(--text); margin: 14px 0 6px; }
  .fortune-odds { width: 100%; border-collapse: collapse; font-size: 13px; }
  .fortune-odds td { padding: 7px 2px; border-bottom: 1px solid var(--border); vertical-align: middle; }
  .fortune-odds td .row { display: flex; align-items: center; gap: 10px; color: var(--text); font-weight: 600; }
  .fortune-odds td .dl-ico { width: 28px; height: 28px; }
  .fortune-odds td:last-child { text-align: right; font-weight: 700; color: var(--text); font-variant-numeric: tabular-nums; }

  /* ================= HALLOWEEN THEME ================= */
  html[data-seasonal-theme="halloween"] {
    --halloween-orange: #FF7A00;
    --halloween-orange-bright: #FF9500;
    --halloween-purple: #7B3FF2;
    --halloween-purple-bright: #A05CFF;
    --halloween-green: #A6E22E;
    --halloween-cream: #FFF7E8;
  }
  html[data-seasonal-theme="halloween"] body {
    background:
      radial-gradient(circle at 90% 0%, rgba(123,63,242,.10), transparent 24%),
      radial-gradient(circle at 8% 18%, rgba(255,122,0,.10), transparent 25%),
      var(--bg);
  }
  html[data-seasonal-theme="halloween"] .app-header,
  html[data-seasonal-theme="halloween"] .bottom-nav {
    border-color: rgba(255,122,0,.18);
  }
  html[data-seasonal-theme="halloween"] .seasonal-banner {
    background: linear-gradient(135deg, #FF7A00 0%, #E84A00 42%, #7B3FF2 100%);
    color: #FFF7E8;
    border: 1px solid rgba(255,255,255,.18);
    box-shadow: 0 12px 30px rgba(255,122,0,.22), 0 8px 24px rgba(123,63,242,.16);
    position: relative;
    overflow: hidden;
  }
  html[data-seasonal-theme="halloween"] .seasonal-banner::after {
    content: '';
    position: absolute; width: 110px; height: 110px; right: -24px; top: -30px;
    border: 2px solid rgba(255,247,232,.32); border-radius: 50%;
    box-shadow: -24px 28px 0 -8px rgba(255,247,232,.14);
  }
  html[data-seasonal-theme="halloween"] .seasonal-banner { position:relative; overflow:visible; }
  html[data-seasonal-theme="halloween"] .seasonal-banner-title { color: #FFF7E8; padding-right:clamp(92px, 15vw, 170px); }
  html[data-seasonal-theme="halloween"] .seasonal-banner-subtitle { color: rgba(255,247,232,.84); }
  html[data-seasonal-theme="halloween"] .dollie-card,
  html[data-seasonal-theme="halloween"] .orders-summary-card,
  html[data-seasonal-theme="halloween"] .card,
  html[data-seasonal-theme="halloween"] .panel {
    box-shadow: 0 12px 30px rgba(255,122,0,.08), 0 8px 24px rgba(123,63,242,.07);
  }
  html[data-seasonal-theme="halloween"] .dollie-card {
    position:relative;
    overflow:hidden;
    background: linear-gradient(145deg, var(--surface) 0%, var(--surface-soft) 62%, rgba(123,63,242,.10) 100%);
    border-color: rgba(255,122,0,.24);
  }
  html[data-seasonal-theme="halloween"] .dollie-card .dollie-card-top,
  html[data-seasonal-theme="halloween"] .dollie-card .dollie-balance-row,
  html[data-seasonal-theme="halloween"] .dollie-card .dollie-value-rub,
  html[data-seasonal-theme="halloween"] .dollie-card .dollie-history-link { position:relative; z-index:2; }
  html[data-seasonal-theme="halloween"] .btn-primary,
  html[data-seasonal-theme="halloween"] .dollie-filter-pill.active {
    background: linear-gradient(135deg, #FF7A00, #E84A00);
    border-color: #FF7A00;
    box-shadow: 0 9px 22px rgba(255,122,0,.28);
  }
  html[data-seasonal-theme="halloween"] .fortune-entry {
    background: linear-gradient(135deg, rgba(255,122,0,.10), rgba(123,63,242,.12));
    border-color: rgba(123,63,242,.25);
  }
  html[data-seasonal-theme="halloween"] .fortune-entry-title { color: var(--halloween-orange); }
  html[data-seasonal-theme="halloween"] .fortune-entry-sub { color: var(--text-secondary); }
  html[data-seasonal-theme="halloween"] .fortune-entry .orders-summary-icon {
    background: linear-gradient(135deg, #FF7A00, #7B3FF2);
    box-shadow: 0 8px 20px rgba(123,63,242,.20);
  }
  html[data-seasonal-theme="halloween"] .theme-option-row.selected,
  html[data-seasonal-theme="halloween"] .settings-row:active,
  html[data-seasonal-theme="halloween"] .orders-summary-card:active,
  html[data-seasonal-theme="halloween"] .dollie-card:active { background: var(--surface-soft); }
  html[data-seasonal-theme="halloween"] .bottom-nav-item.active { color: var(--halloween-orange); }
  html[data-seasonal-theme="halloween"] .bottom-nav-item.active::before { background: rgba(255,122,0,.12); }
  html[data-seasonal-theme="halloween"] .theme-decorations { pointer-events:none; }
  #theme-decorations { pointer-events:none; }
  .halloween-web { position:fixed; z-index:1; pointer-events:none; color:#17120F; opacity:.55; }
  .halloween-web-a { top:-8px; right:-8px; width:150px; height:150px; }
  .halloween-moon { position:fixed; top:72px; right:22px; width:58px; height:58px; z-index:1; opacity:.9; pointer-events:none; filter:drop-shadow(0 5px 16px rgba(255,122,0,.25)); }
  .halloween-star { position:fixed; z-index:1; pointer-events:none; animation:halloween-twinkle 2.8s ease-in-out infinite; opacity:.85; }
  .halloween-star svg { fill:var(--halloween-orange-bright); }
  /* Halloween: мышь живёт рядом с заголовком баннера, тыква — внутри Dollie Club */
  .halloween-bat { position:absolute; z-index:4; pointer-events:none; width:clamp(150px, 23vw, 245px); height:auto; right:-72px; top:50%; transform:translateY(-54%); opacity:.96; }
  .halloween-bat img { width:100%; height:auto; display:block; object-fit:contain; filter:drop-shadow(0 5px 10px rgba(123,63,242,.32)); transform-origin:50% 54%; animation:halloween-bat-wings .62s ease-in-out infinite; }
  .halloween-pumpkin { position:absolute; z-index:4; pointer-events:none; width:54px; height:54px; right:7px; bottom:3px; overflow:visible; border-radius:0; opacity:.72; }
  .halloween-pumpkin img { width:100%; height:100%; display:block; object-fit:cover; object-position:center; filter:drop-shadow(0 0 3px rgba(255,122,0,.22)) drop-shadow(0 0 7px rgba(255,149,0,.12)); animation:halloween-pumpkin-shine 3.1s ease-in-out infinite; transform-origin:center bottom; }
  .halloween-pumpkin::after { content:""; position:absolute; width:9px; height:16px; right:15px; top:12px; border-radius:50%; background:rgba(255,255,255,.62); filter:blur(3px); opacity:.22; transform:rotate(25deg); animation:halloween-pumpkin-sparkle 2.7s ease-in-out infinite; pointer-events:none; }
  @keyframes halloween-pumpkin-shine { 0%,100% { transform:scale(1,1); filter:drop-shadow(0 0 3px rgba(255,122,0,.20)) drop-shadow(0 0 7px rgba(255,149,0,.10)); } 48% { transform:scale(1.015,1); filter:drop-shadow(0 0 5px rgba(255,122,0,.34)) drop-shadow(0 0 10px rgba(255,149,0,.16)); } 58% { transform:scale(1.035,.985); } 68% { transform:scale(1.012,1); } }
  @keyframes halloween-pumpkin-sparkle { 0%,100% { opacity:.12; transform:translate(2px,2px) rotate(25deg) scale(.8); } 45% { opacity:.72; transform:translate(-2px,-1px) rotate(25deg) scale(1.08); } 60% { opacity:.22; } }
  @keyframes halloween-bat-wings {
    0% { transform:scaleY(1) scaleX(1) rotate(0deg); }
    18% { transform:scaleY(.93) scaleX(1.025) rotate(-1deg); }
    32% { transform:scaleY(.78) scaleX(1.055) rotate(1deg); }
    45% { transform:scaleY(.88) scaleX(1.035) rotate(-.5deg); }
    58% { transform:scaleY(1.03) scaleX(.985) rotate(0deg); }
    100% { transform:scaleY(1) scaleX(1) rotate(0deg); }
  }

  /* Загруженный администратором Halloween-декор */
  .custom-theme-deco-wrap {
    position:absolute; width:var(--deco-size,120px); height:var(--deco-size,120px);
    left:var(--deco-x,50%); top:var(--deco-y,50%);
    transform:translate(-50%,-50%); pointer-events:none; z-index:3;
    will-change:transform, filter; transform-origin:center;
  }
  .custom-theme-deco-wrap .custom-theme-deco {
    width:100%; height:100%; object-fit:contain; display:block;
    transform:rotate(var(--deco-rotation,0deg)); transform-origin:center;
    will-change:transform;
  }
  html[data-seasonal-theme="halloween"] .custom-theme-deco-wrap[data-custom-element="pumpkin"] {
    animation:halloween-custom-pumpkin-glow 3.2s ease-in-out infinite;
  }
  html[data-seasonal-theme="halloween"] .custom-theme-deco-wrap[data-custom-element="pumpkin"] .custom-theme-deco {
    filter:drop-shadow(0 0 7px rgba(255,122,0,.45)) drop-shadow(0 0 18px rgba(255,149,0,.24));
  }
  html[data-seasonal-theme="halloween"] .custom-theme-deco-wrap[data-custom-element="bat"] {
    animation:none;
  }
  html[data-seasonal-theme="halloween"] .custom-theme-deco-wrap[data-custom-element="bat"] .custom-theme-deco {
    animation:none;
    filter:drop-shadow(0 0 5px rgba(123,63,242,.28));
    transform-origin:50% 54%;
  }
  @keyframes halloween-twinkle { 0%,100%{transform:scale(.8);opacity:.45} 50%{transform:scale(1.15);opacity:1} }
  @keyframes halloween-float { 0%,100%{transform:translateY(0) rotate(-2deg)} 50%{transform:translateY(-5px) rotate(2deg)} }
  @keyframes halloween-custom-pumpkin-glow {
    0%,100% { transform:translate(-50%,-50%) translateY(0) scale(1); filter:drop-shadow(0 0 6px rgba(255,122,0,.38)) drop-shadow(0 0 15px rgba(255,149,0,.18)); }
    50% { transform:translate(-50%,-50%) translateY(-4px) scale(1.025); filter:drop-shadow(0 0 11px rgba(255,122,0,.62)) drop-shadow(0 0 26px rgba(255,149,0,.30)); }
  }
  @keyframes halloween-custom-bat-fly {
    0%,100% { transform:translate(-50%,-50%) translate3d(0,0,0) rotate(-2deg); }
    25% { transform:translate(-50%,-50%) translate3d(5px,-4px,0) rotate(1deg); }
    50% { transform:translate(-50%,-50%) translate3d(0,-8px,0) rotate(3deg); }
    75% { transform:translate(-50%,-50%) translate3d(-5px,-4px,0) rotate(0deg); }
  }
  @keyframes halloween-custom-bat-wings {
    0% { transform:rotate(var(--deco-rotation,0deg)) scaleY(1) scaleX(1); }
    18% { transform:rotate(calc(var(--deco-rotation,0deg) - 1deg)) scaleY(.93) scaleX(1.025); }
    32% { transform:rotate(calc(var(--deco-rotation,0deg) + 1deg)) scaleY(.78) scaleX(1.055); }
    45% { transform:rotate(calc(var(--deco-rotation,0deg) - .5deg)) scaleY(.88) scaleX(1.035); }
    58% { transform:rotate(var(--deco-rotation,0deg)) scaleY(1.03) scaleX(.985); }
    100% { transform:rotate(var(--deco-rotation,0deg)) scaleY(1) scaleX(1); }
  }
  @media (prefers-reduced-motion: reduce) {
    .halloween-star,.halloween-pumpkin,.halloween-bat,
    .halloween-pumpkin img,.halloween-bat img,
    .custom-theme-deco-wrap[data-custom-element="pumpkin"],
    .custom-theme-deco-wrap[data-custom-element="bat"],
    .custom-theme-deco-wrap[data-custom-element="bat"] .custom-theme-deco { animation:none !important; }
  }

  /* Fix: Halloween bat is completely static. */
  html[data-seasonal-theme="halloween"] .halloween-bat,
  html[data-seasonal-theme="halloween"] .halloween-bat img,
  html[data-seasonal-theme="halloween"] .custom-theme-deco-wrap[data-custom-element="bat"],
  html[data-seasonal-theme="halloween"] .custom-theme-deco-wrap[data-custom-element="bat"] .custom-theme-deco {
    animation:none !important;
  }
  /* Fix banner clipping on the right edge. */
  #banner-section { width:100%; max-width:100%; min-width:0; overflow:visible; }
  #banner-row { width:100%; max-width:100%; min-width:0; box-sizing:border-box; padding-right:12px; overflow-x:auto; overflow-y:hidden; }
  #banner-row .banner-card { flex:0 0 calc(100% - 12px); max-width:calc(100% - 12px); box-sizing:border-box; }

  /* ===== DollieLand: привязка заказа по номеру ===== */
  .attach-card {
    background: linear-gradient(150deg, var(--surface-soft) 0%, var(--surface) 100%);
    border: 1px solid var(--border); border-radius: var(--r-lg);
    padding: 14px; margin-bottom: 14px; box-shadow: var(--shadow-soft);
  }
  .attach-card-head { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; }
  .attach-card-icon { width: 34px; height: 34px; border-radius: 11px; background: var(--pink-soft); color: var(--pink-accent); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .attach-card-icon .icon { width: 17px; height: 17px; }
  .attach-card-title { font-size: 14px; font-weight: 800; color: var(--text); }
  .attach-card-sub { font-size: 11.5px; color: var(--text-secondary); margin-top: 1px; line-height: 1.35; }
  .attach-row { display: flex; gap: 8px; }
  .attach-input {
    flex: 1; min-width: 0; border: 1px solid var(--border); border-radius: 14px;
    padding: 11px 13px; font-size: 14px; outline: none; background: var(--surface); color: var(--text);
    font-variant-numeric: tabular-nums;
  }
  .attach-input:focus { border-color: var(--pink-accent); box-shadow: 0 0 0 3px var(--pink-soft); }
  .attach-btn { min-height: 44px; padding: 10px 16px; font-size: 13.5px; flex-shrink: 0; }
  .attach-error { font-size: 12px; color: #C4324A; margin-top: 8px; line-height: 1.4; display: none; }
  .attach-error.show { display: block; }
  .attach-card.highlight { animation: attach-pulse 1.2s ease 2; }
  @keyframes attach-pulse { 0%,100% { box-shadow: var(--shadow-soft); } 50% { box-shadow: 0 0 0 4px var(--pink-soft); } }

  .attached-result { text-align: center; padding: 2px 0 6px; }
  .attached-icon { width: 64px; height: 64px; border-radius: 22px; background: var(--pink-soft); color: var(--pink-accent); display: flex; align-items: center; justify-content: center; margin: 0 auto 12px; animation: fortune-pop .55s cubic-bezier(.22,1.5,.36,1) both; }
  .attached-icon .icon { width: 30px; height: 30px; }
  .attached-result h3 { font-family: 'Fraunces', serif; font-style: italic; font-weight: 600; font-size: 23px; color: var(--text); }
  .attached-order { font-size: 12.5px; color: var(--text-secondary); margin: 4px 0 16px; line-height: 1.4; }
  .attached-bonus-title { font-size: 13.5px; font-weight: 800; color: var(--text); margin: 4px 0 10px; }
  .attached-bonus-list { display: grid; gap: 8px; margin-bottom: 14px; text-align: left; }
  .attached-bonus {
    display: flex; align-items: center; gap: 12px; padding: 12px 14px;
    border: 1px solid var(--border); border-radius: var(--r-md);
    background: linear-gradient(160deg, var(--surface-soft), var(--surface));
  }
  .attached-bonus .dl-ico { width: 40px; height: 40px; }
  .attached-bonus-main { flex: 1; min-width: 0; }
  .attached-bonus-amount { font-size: 18px; font-weight: 800; color: var(--pink-accent); font-variant-numeric: tabular-nums; }
  .attached-bonus-label { font-size: 12px; color: var(--text-secondary); margin-top: 1px; }
  .attached-note { font-size: 12px; color: var(--text-secondary); line-height: 1.45; margin: 0 0 6px; }

  /* ===== DollieLand: Dollies в заявке из каталога ===== */
  .req-section-title { font-size: 13.5px; font-weight: 800; color: var(--text); margin: 0 0 8px; }
  .req-qty-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 16px; }
  .req-qty-row .qty-stepper { margin-bottom: 0; }
  .req-qty-unit { font-size: 12px; color: var(--text-secondary); text-align: right; line-height: 1.35; }
  .req-dollies { background: var(--surface-soft); border: 1px solid var(--border); border-radius: var(--r-lg); padding: 14px; margin-bottom: 16px; transition: border-color .15s ease, background .15s ease; }
  .req-dollies.on { border-color: var(--pink-accent); background: var(--pink-soft); }
  .req-dollies.disabled { opacity: .65; }
  .req-dollies-row { display: flex; align-items: center; gap: 12px; cursor: pointer; }
  .req-dollies-check {
    width: 24px; height: 24px; border-radius: 8px; flex-shrink: 0;
    border: 2px solid var(--pink-accent); background: var(--surface);
    display: flex; align-items: center; justify-content: center; color: #fff;
    transition: background .15s ease;
  }
  .req-dollies.on .req-dollies-check { background: var(--pink-accent); }
  .req-dollies-check .icon { width: 14px; height: 14px; stroke-width: 3; opacity: 0; }
  .req-dollies.on .req-dollies-check .icon { opacity: 1; }
  .req-dollies-text { flex: 1; min-width: 0; }
  .req-dollies-title { font-size: 14px; font-weight: 800; color: var(--text); }
  .req-dollies-sub { font-size: 12px; color: var(--text-secondary); margin-top: 2px; line-height: 1.35; }
  .req-dollies-amount { font-size: 14px; font-weight: 800; color: var(--pink-accent); white-space: nowrap; }
  .req-dollies-note {
    display: flex; gap: 8px; align-items: flex-start; margin-top: 12px;
    background: var(--surface); border: 1px solid var(--border); border-radius: 12px;
    padding: 10px 12px; font-size: 12px; line-height: 1.45; color: var(--text-secondary);
  }
  .req-dollies-note .icon { width: 16px; height: 16px; color: var(--pink-accent); flex-shrink: 0; margin-top: 1px; }
  .req-dollies-note b { color: var(--text); }
  .req-total { border: 1px solid var(--border); border-radius: var(--r-lg); padding: 12px 14px; margin-bottom: 16px; background: var(--surface); }
  .req-total-row { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; font-size: 13px; color: var(--text-secondary); padding: 4px 0; }
  .req-total-row > span:first-child { min-width: 0; }
  .req-total-row b { color: var(--text); font-variant-numeric: tabular-nums; white-space: nowrap; }
  .req-total-row.discount b { color: var(--pink-accent); }
  .req-total-row.final { border-top: 1px dashed var(--border); margin-top: 6px; padding-top: 10px; font-size: 15px; color: var(--text); font-weight: 800; }
  .req-total-row.final b { font-size: 18px; color: var(--pink-accent); }
  .req-total-old { text-decoration: line-through; color: var(--text-secondary); font-weight: 600; font-size: 12.5px; margin-right: 6px; white-space: nowrap; }
  .req-total-hint { font-size: 11px; color: var(--text-secondary); margin-top: 6px; line-height: 1.4; }

  /* ================= ПОИСК ДЛЯ МЕНЯ (только этот раздел) ================= */
  #tab-search { padding-bottom: 24px; }
  .sr * { min-width: 0; }
  .sr { overflow-wrap: anywhere; }
  .sr-back { display: inline-flex; align-items: center; gap: 5px; color: var(--text-secondary); font-size: 12.5px; font-weight: 700; padding: 4px 0; margin-bottom: 12px; }
  .sr-back .icon { width: 16px; height: 16px; transform: rotate(180deg); }
  .sr-kicker { font-size: 10.5px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: var(--pink-accent); }
  .sr-h1 { font-family: 'Fraunces', serif; font-style: italic; font-weight: 600; font-size: 27px; line-height: 1.1; color: var(--text); margin: 6px 0 8px; }
  .sr-lead { font-size: 13px; line-height: 1.55; color: var(--text-secondary); margin: 0 0 18px; }

  /* Как это работает */
  .sr-how { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; margin: 0 0 18px; }
  .sr-how-step { background: var(--surface); border: 1px solid var(--border); border-radius: 14px; padding: 10px 6px; text-align: center; }
  .sr-how-num { width: 20px; height: 20px; border-radius: 50%; margin: 0 auto 6px; background: var(--pink-soft); color: var(--pink-accent); font-size: 10.5px; font-weight: 800; display: flex; align-items: center; justify-content: center; }
  .sr-how-text { font-size: 10.5px; font-weight: 700; color: var(--text); line-height: 1.25; }

  /* Выбор типа запроса */
  .sr-choices { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
  .sr-choice {
    display: flex; flex-direction: column; align-items: flex-start; gap: 8px; text-align: left;
    padding: 16px 14px; border: 1px solid var(--border); border-radius: 22px; background: var(--surface);
    box-shadow: var(--shadow-soft); color: var(--text); transition: transform .15s ease, border-color .15s ease;
  }
  .sr-choice:active { transform: scale(.98); border-color: var(--pink); }
  .sr-choice-icon { width: 40px; height: 40px; border-radius: 13px; background: var(--pink-soft); color: var(--pink-accent); display: flex; align-items: center; justify-content: center; }
  .sr-choice-icon .icon { width: 20px; height: 20px; }
  .sr-choice-title { font-size: 14.5px; font-weight: 800; line-height: 1.25; }
  .sr-choice-desc { font-size: 11.5px; line-height: 1.45; color: var(--text-secondary); flex: 1; }
  .sr-choice-cta { display: inline-flex; align-items: center; gap: 3px; font-size: 11.5px; font-weight: 800; color: var(--pink-accent); }
  .sr-choice-cta .icon { width: 14px; height: 14px; }
  @media (max-width: 340px) { .sr-choices { grid-template-columns: 1fr; } }

  /* Список запросов */
  .sr-section-head { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; margin: 24px 2px 10px; }
  .sr-section-head b { font-size: 16px; font-weight: 800; color: var(--text); }
  .sr-section-head span { font-size: 11px; color: var(--text-secondary); white-space: nowrap; }
  .sr-list { display: grid; gap: 9px; }
  .sr-row { width: 100%; display: flex; align-items: center; gap: 12px; text-align: left; border: 1px solid var(--border); background: var(--surface); border-radius: 20px; padding: 10px 12px 10px 10px; box-shadow: var(--shadow-soft); color: var(--text); }
  .sr-row:active { transform: scale(.99); }
  .sr-row.closed { opacity: .62; box-shadow: none; }
  .sr-row-thumb { width: 60px; height: 60px; flex: none; border-radius: 15px; overflow: hidden; background: var(--surface-soft); color: var(--pink-accent); display: flex; align-items: center; justify-content: center; }
  .sr-row-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .sr-row-thumb .icon { width: 22px; height: 22px; }
  .sr-row-main { flex: 1; min-width: 0; }
  .sr-row-title { font-size: 14px; font-weight: 800; line-height: 1.3; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .sr-row-meta { font-size: 11px; color: var(--text-secondary); margin-top: 5px; }
  .sr-row .chev { width: 17px; height: 17px; color: var(--text-secondary); flex: none; }

  /* Статус-чип */
  .sr-chip { display: inline-flex; align-items: center; gap: 6px; max-width: 100%; padding: 5px 10px; border-radius: 999px; font-size: 11px; font-weight: 800; line-height: 1.25; background: var(--surface-soft); color: var(--text-secondary); border: 1px solid var(--border); }
  .sr-chip .sr-chip-dot { width: 6px; height: 6px; border-radius: 50%; background: currentColor; flex: none; }
  .sr-chip.search { background: var(--pink-soft); color: var(--pink-accent); border-color: transparent; }
  .sr-chip.search .sr-chip-dot { animation: sr-pulse 1.6s ease-in-out infinite; }
  .sr-chip.action { background: var(--pink-accent); color: #fff; border-color: transparent; }
  .sr-chip.done { background: var(--surface); color: var(--text); }
  .sr-chip.closed { background: var(--surface-soft); color: var(--text-secondary); }
  .sr-row .sr-chip { margin-top: 6px; font-size: 10.5px; padding: 4px 9px; }
  @keyframes sr-pulse { 0%,100% { opacity: .35; } 50% { opacity: 1; } }

  /* Карточки и блоки детального экрана */
  .sr-card { background: var(--surface); border: 1px solid var(--border); border-radius: 24px; padding: 18px 16px; box-shadow: var(--shadow-soft); margin-bottom: 12px; }
  .sr-hero { background: linear-gradient(160deg, var(--surface-soft) 0%, var(--surface) 70%); }
  .sr-hero-top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
  .sr-id { font-size: 11px; color: var(--text-secondary); font-variant-numeric: tabular-nums; }
  .sr-title { font-family: 'Fraunces', serif; font-style: italic; font-weight: 600; font-size: 25px; line-height: 1.12; color: var(--text); margin: 12px 0 0; }
  .sr-subtitle { font-size: 12.5px; color: var(--text-secondary); line-height: 1.45; margin-top: 6px; }

  /* Трекер: каждый этап — своя колонка, соединительная линия идёт между точками */
  .sr-track { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); margin: 20px -4px 2px; list-style: none; padding: 0; }
  .sr-step { position: relative; display: flex; flex-direction: column; align-items: center; text-align: center; padding: 0 3px; }
  .sr-step::before { content: ''; position: absolute; top: 6px; right: 50%; width: 100%; height: 2px; background: var(--border); }
  .sr-step:first-child::before { display: none; }
  .sr-step.done::before, .sr-step.current::before { background: var(--pink); }
  .sr-step-dot { position: relative; z-index: 1; width: 14px; height: 14px; border-radius: 50%; background: var(--surface); border: 2px solid var(--border); box-sizing: border-box; }
  .sr-step.done .sr-step-dot { background: var(--pink); border-color: var(--pink); }
  .sr-step.current .sr-step-dot { background: var(--pink-accent); border-color: var(--pink-accent); box-shadow: 0 0 0 4px var(--pink-soft); }
  .sr-step-label { margin-top: 8px; font-size: 11px; line-height: 1.25; font-weight: 700; color: var(--text-secondary); opacity: .75; word-break: normal; overflow-wrap: break-word; }
  .sr-step.done .sr-step-label { color: var(--text); opacity: .8; }
  .sr-step.current .sr-step-label { color: var(--pink-accent); opacity: 1; font-weight: 800; }
  @media (max-width: 345px) { .sr-step-label { font-size: 10px; } }

  /* Что дальше */
  .sr-next { display: flex; gap: 11px; align-items: flex-start; padding: 13px 14px; border-radius: 18px; background: var(--surface); border: 1px solid var(--border); margin-bottom: 12px; }
  .sr-next.accent { border-color: var(--pink-accent); background: var(--pink-soft); }
  .sr-next-icon { width: 32px; height: 32px; border-radius: 11px; background: var(--pink-soft); color: var(--pink-accent); display: flex; align-items: center; justify-content: center; flex: none; }
  .sr-next.accent .sr-next-icon { background: var(--surface); }
  .sr-next-icon .icon { width: 16px; height: 16px; }
  .sr-next-title { font-size: 13px; font-weight: 800; color: var(--text); line-height: 1.3; }
  .sr-next-text { font-size: 12px; color: var(--text-secondary); line-height: 1.45; margin-top: 2px; }

  /* Галерея в запросах — та же технология, что и в каталоге: свайп + точки снизу */
  .sr-gallery { margin-top: 16px; position: relative; background: var(--pink-soft); overflow: hidden; border-radius: 18px; }
  .sr-gallery.card { aspect-ratio: 4 / 3; }
  .sr-gallery.detail { aspect-ratio: 4 / 3; max-height: 300px; }
  .sr-gallery-track {
    display: flex; height: 100%; overflow-x: auto; overflow-y: hidden;
    scroll-snap-type: x mandatory; -webkit-overflow-scrolling: touch; scrollbar-width: none;
  }
  .sr-gallery-track::-webkit-scrollbar { display: none; }
  .sr-slide { flex: 0 0 100%; height: 100%; scroll-snap-align: start; padding: 0; display: block; border: 0; background: transparent; }
  .sr-slide img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .sr-gallery-count { position: absolute; top: 10px; right: 10px; background: rgba(30,20,24,.55); color: #fff; font-size: 11.5px; font-weight: 700; padding: 4px 9px; border-radius: 999px; pointer-events: none; }
  .sr-gallery.card .sr-gallery-count { top: 7px; right: 7px; font-size: 10px; padding: 3px 7px; }
  .sr-dots { position: absolute; left: 0; right: 0; bottom: 8px; display: flex; justify-content: center; gap: 5px; pointer-events: none; }
  .sr-dot { width: 6px; height: 6px; border-radius: 50%; background: rgba(255,255,255,.65); box-shadow: 0 0 0 1px rgba(57,44,49,.12); transition: all .2s ease; }
  .sr-dot.active { background: #fff; width: 14px; border-radius: 3px; }

  /* Секции */
  .sr-block-title { display: flex; align-items: center; gap: 8px; font-size: 15px; font-weight: 800; color: var(--text); margin: 0 0 12px; }
  .sr-block-title .icon { width: 17px; height: 17px; color: var(--pink-accent); }
  .sr-facts { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
  .sr-fact { padding: 10px 12px; border-radius: 14px; background: var(--surface-soft); }
  .sr-fact.wide { grid-column: 1 / -1; }
  .sr-fact span { display: block; font-size: 10.5px; color: var(--text-secondary); }
  .sr-fact b { display: block; font-size: 13px; font-weight: 800; color: var(--text); margin-top: 3px; line-height: 1.3; }
  .sr-quote { position: relative; padding: 12px 14px 12px 16px; border-radius: 16px; background: var(--surface-soft); border-left: 3px solid var(--pink-accent); font-size: 13px; line-height: 1.55; color: var(--text); white-space: pre-wrap; }
  .sr-quote.clamped { display: -webkit-box; -webkit-line-clamp: 5; -webkit-box-orient: vertical; overflow: hidden; }
  .sr-more-link { margin-top: 8px; font-size: 12px; font-weight: 800; color: var(--pink-accent); padding: 0; }
  .sr-msg { padding: 11px 13px; border-radius: 14px; background: var(--surface-soft); font-size: 12.5px; line-height: 1.5; color: var(--text); white-space: pre-wrap; }
  .sr-msg + .sr-msg { margin-top: 8px; }
  .sr-msg small { display: block; font-size: 10.5px; color: var(--text-secondary); margin-bottom: 4px; }

  /* Ожидание вариантов */
  .sr-waiting { text-align: center; padding: 22px 16px; }
  .sr-waiting-dots { display: inline-flex; gap: 6px; margin-bottom: 12px; }
  .sr-waiting-dots i { width: 9px; height: 9px; border-radius: 50%; background: var(--pink-accent); animation: sr-bounce 1.2s ease-in-out infinite; }
  .sr-waiting-dots i:nth-child(2) { animation-delay: .15s; }
  .sr-waiting-dots i:nth-child(3) { animation-delay: .3s; }
  @keyframes sr-bounce { 0%,80%,100% { transform: translateY(0); opacity: .35; } 40% { transform: translateY(-6px); opacity: 1; } }
  .sr-waiting h3 { font-size: 16px; font-weight: 800; color: var(--text); }
  .sr-waiting p { font-size: 12.5px; color: var(--text-secondary); line-height: 1.5; margin: 6px auto 0; max-width: 300px; }

  /* Найденные варианты */
  .sr-results-head { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; margin: 22px 2px 10px; }
  .sr-results-head b { font-family: 'Fraunces', serif; font-style: italic; font-weight: 600; font-size: 21px; color: var(--text); }
  .sr-results-head span { font-size: 11px; color: var(--text-secondary); white-space: nowrap; }
  .sr-results-carousel { display: flex; gap: 12px; overflow-x: auto; scroll-snap-type: x mandatory; -webkit-overflow-scrolling: touch; scrollbar-width: none; padding: 2px 2px 8px; margin: 0 -2px; }
  .sr-results-carousel::-webkit-scrollbar { display: none; }
  .sr-results-carousel .sr-result { flex: 0 0 88%; scroll-snap-align: start; margin-bottom: 0; }
  .sr-result { background: var(--surface); border: 1px solid var(--border); border-radius: 24px; overflow: hidden; box-shadow: var(--shadow-card); margin-bottom: 14px; }
  .sr-result.rejected { opacity: .6; box-shadow: none; }
  .sr-result.selected { border-color: var(--pink-accent); }
  .sr-result-media { position: relative; display: block; width: 100%; padding: 0; aspect-ratio: 4 / 3; max-height: 300px; background: var(--surface-soft); }
  .sr-result-media img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .sr-result-media .sr-gallery-count { bottom: 10px; right: 10px; }
  .sr-result-tag { position: absolute; left: 10px; top: 10px; display: inline-flex; align-items: center; gap: 5px; background: var(--surface); color: var(--text); font-size: 11px; font-weight: 800; padding: 5px 10px; border-radius: 999px; box-shadow: 0 4px 12px rgba(30,20,24,.12); }
  .sr-result-tag .icon { width: 12px; height: 12px; color: var(--pink-accent); }
  .sr-result-body { padding: 15px 16px 16px; }
  .sr-result-kicker { font-size: 10.5px; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; color: var(--pink-accent); }
  .sr-result-title { font-size: 17px; font-weight: 800; line-height: 1.3; color: var(--text); margin-top: 5px; }
  .sr-result-line { font-size: 12px; color: var(--text-secondary); margin-top: 3px; }
  .sr-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
  .sr-tags span { font-size: 11px; font-weight: 700; padding: 5px 9px; border-radius: 999px; background: var(--surface-soft); color: var(--text-secondary); }
  .sr-result-desc { font-size: 12.5px; line-height: 1.5; color: var(--text-secondary); margin-top: 10px; white-space: pre-wrap; }
  .sr-result-desc.clamped { display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
  .sr-result-defects { margin-top: 10px; padding: 9px 11px; border-radius: 12px; background: var(--surface-soft); font-size: 12px; line-height: 1.45; color: var(--text); }
  .sr-result-defects b { color: var(--text); }
  .sr-source { display: inline-flex; align-items: center; gap: 4px; margin-top: 10px; font-size: 12px; font-weight: 800; color: var(--pink-accent); padding: 0; }
  .sr-source .icon { width: 13px; height: 13px; }
  .sr-result-note { margin-top: 12px; padding: 10px 12px; border-radius: 12px; background: var(--surface-soft); font-size: 12px; color: var(--text-secondary); line-height: 1.45; }
  .sr-result-note b { color: var(--text); }

  /* Цена */
  .sr-price { margin-top: 14px; padding: 13px 14px; border-radius: 16px; background: var(--surface-soft); }
  .sr-price-label { font-size: 11.5px; color: var(--text-secondary); font-weight: 700; }
  .sr-price-row { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 10px; margin-top: 3px; }
  .sr-price-value { font-size: 24px; font-weight: 800; color: var(--text); font-variant-numeric: tabular-nums; line-height: 1.15; }
  .sr-price-value.discounted { color: var(--pink-accent); }
  .sr-price-old { font-size: 14px; font-weight: 700; color: var(--text-secondary); text-decoration: line-through; font-variant-numeric: tabular-nums; }
  .sr-price-note { font-size: 11px; color: var(--text-secondary); margin-top: 4px; line-height: 1.4; }
  .sr-weight { margin-top: 8px; padding-top: 8px; border-top: 1px dashed var(--border); font-size: 11.5px; color: var(--text-secondary); line-height: 1.45; }
  .sr-weight b { color: var(--text); }

  /* Dollies — настоящий чекбокс */
  .sr-dollies { display: flex; align-items: center; gap: 12px; width: 100%; text-align: left; margin-top: 10px; padding: 12px 14px; border-radius: 16px; border: 1px solid var(--border); background: var(--surface); color: var(--text); transition: border-color .15s ease, background .15s ease; }
  .sr-dollies.on { border-color: var(--pink-accent); background: var(--pink-soft); }
  .sr-dollies:disabled { opacity: .7; }
  .sr-check { width: 24px; height: 24px; flex: none; border-radius: 8px; border: 2px solid var(--pink-accent); background: var(--surface); color: #fff; display: flex; align-items: center; justify-content: center; transition: background .15s ease; }
  .sr-check .icon { width: 14px; height: 14px; stroke-width: 3; opacity: 0; transition: opacity .12s ease; }
  .sr-dollies.on .sr-check { background: var(--pink-accent); }
  .sr-dollies.on .sr-check .icon { opacity: 1; }
  .sr-dollies:disabled .sr-check { border-color: var(--border); }
  .sr-dollies-text { flex: 1; min-width: 0; }
  .sr-dollies-title { display: block; font-size: 13.5px; font-weight: 800; color: var(--text); }
  .sr-dollies-sub { display: block; font-size: 11.5px; color: var(--text-secondary); margin-top: 2px; line-height: 1.35; }
  .sr-dollies-gain { font-size: 13px; font-weight: 800; color: var(--pink-accent); white-space: nowrap; }

  /* Кнопки */
  .sr-actions { display: grid; gap: 8px; margin-top: 14px; }
  .sr-actions .btn { width: 100%; margin: 0; }
  .sr-actions .btn-tertiary { min-height: 40px; color: var(--text-secondary); }
  .sr-btn-row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
  .sr-btn-row .btn { padding-left: 10px; padding-right: 10px; font-size: 13px; }
  .sr-request-actions { display: grid; gap: 8px; margin-top: 6px; }
  .sr-request-actions .btn { width: 100%; margin: 0; }
  .sr-danger-zone { margin-top: 26px; padding-top: 14px; border-top: 1px solid var(--border); text-align: center; }
  .sr-danger-link { display: inline-flex; align-items: center; gap: 6px; font-size: 12.5px; font-weight: 700; color: #B4233C; padding: 8px 12px; border-radius: 999px; }
  .sr-danger-link .icon { width: 14px; height: 14px; }
  .sr-danger-hint { font-size: 11px; color: var(--text-secondary); margin-top: 2px; }

  /* Закрытый запрос */
  .sr-closed { display: flex; gap: 12px; align-items: flex-start; }
  .sr-closed-icon { width: 38px; height: 38px; border-radius: 13px; background: var(--surface-soft); color: var(--text-secondary); display: flex; align-items: center; justify-content: center; flex: none; }
  .sr-closed-icon .icon { width: 18px; height: 18px; }
  .sr-closed h3 { font-size: 15px; font-weight: 800; color: var(--text); }
  .sr-closed p { font-size: 12.5px; color: var(--text-secondary); line-height: 1.45; margin-top: 3px; }
  .sr-closed p b { color: var(--text); }

  /* Форма (одна длинная форма для создания и изменения) */
  .sr-form { display: grid; gap: 18px; }
  .sr-field-label { display: block; font-size: 12.5px; font-weight: 800; color: var(--text); margin-bottom: 8px; }
  .sr-field-label small { font-weight: 600; color: var(--text-secondary); margin-left: 4px; }
  .sr-input, .sr-select, .sr-textarea { width: 100%; min-height: 48px; padding: 12px 14px; border: 1px solid var(--border); border-radius: 15px; background: var(--surface); color: var(--text); font-size: 14px; outline: none; box-sizing: border-box; -webkit-appearance: none; appearance: none; }
  .sr-select { background-image: linear-gradient(45deg, transparent 50%, var(--text-secondary) 50%), linear-gradient(135deg, var(--text-secondary) 50%, transparent 50%); background-position: calc(100% - 20px) 50%, calc(100% - 15px) 50%; background-size: 5px 5px; background-repeat: no-repeat; padding-right: 36px; }
  .sr-textarea { min-height: 116px; resize: vertical; line-height: 1.5; }
  .sr-input:focus, .sr-select:focus, .sr-textarea:focus { border-color: var(--pink-accent); box-shadow: 0 0 0 3px var(--pink-soft); }
  .sr-two { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
  @media (max-width: 360px) { .sr-two { grid-template-columns: 1fr; } }
  .sr-chips { display: flex; flex-wrap: wrap; gap: 7px; }
  .sr-opt { border: 1px solid var(--border); background: var(--surface); border-radius: 999px; padding: 9px 13px; font-size: 12.5px; font-weight: 700; color: var(--text); line-height: 1.25; text-align: left; }
  .sr-opt.selected { border-color: var(--pink-accent); background: var(--pink-soft); color: var(--text); }
  .sr-upload { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 5px; text-align: center; min-height: 128px; padding: 16px; border: 1.5px dashed var(--pink); border-radius: 20px; background: var(--surface-soft); cursor: pointer; }
  .sr-upload .icon { width: 28px; height: 28px; color: var(--pink-accent); }
  .sr-upload-title { font-size: 14px; font-weight: 800; color: var(--text); }
  .sr-upload-sub { font-size: 11.5px; color: var(--text-secondary); }
  .sr-previews { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 7px; margin-top: 9px; }
  .sr-previews:empty { display: none; }
  .sr-preview { position: relative; aspect-ratio: 1; border-radius: 14px; overflow: hidden; background: var(--surface-soft); border: 1px solid var(--border); }
  .sr-preview img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .sr-preview-remove { position: absolute; top: 5px; right: 5px; width: 24px; height: 24px; border-radius: 50%; background: rgba(20,18,20,.72); color: #fff; display: flex; align-items: center; justify-content: center; padding: 0; }
  .sr-preview-remove .icon { width: 12px; height: 12px; }
  .sr-preview-badge { position: absolute; left: 5px; bottom: 5px; background: rgba(20,18,20,.62); color: #fff; font-size: 9.5px; font-weight: 800; padding: 3px 6px; border-radius: 999px; }
  .sr-form-note { font-size: 11px; color: var(--text-secondary); line-height: 1.45; margin-top: 7px; }

  /* Модальные окна раздела */
  .sr-modal { position: fixed; inset: 0; z-index: 10080; display: flex; align-items: flex-end; justify-content: center; padding: 12px; opacity: 0; visibility: hidden; pointer-events: none; transition: opacity .18s ease, visibility .18s ease; }
  .sr-modal.open { opacity: 1; visibility: visible; pointer-events: auto; }
  .sr-modal-backdrop { position: absolute; inset: 0; background: rgba(45,35,40,.42); backdrop-filter: blur(3px); -webkit-backdrop-filter: blur(3px); }
  .sr-modal-card { position: relative; z-index: 1; width: min(480px, 100%); max-height: calc(var(--tg-vh, 100vh) - 24px); overflow-y: auto; background: var(--surface); border: 1px solid var(--border); border-radius: 26px; padding: 20px 16px calc(16px + var(--safe-b)); box-shadow: 0 -12px 45px rgba(45,35,40,.18); transform: translateY(18px); transition: transform .24s cubic-bezier(.22,1,.36,1); }
  .sr-modal.open .sr-modal-card { transform: translateY(0); }
  .sr-modal-title { font-size: 18px; font-weight: 800; color: var(--text); margin-bottom: 5px; }
  .sr-modal-sub { font-size: 12.5px; line-height: 1.45; color: var(--text-secondary); margin-bottom: 14px; }
  .sr-radio-list { display: grid; gap: 7px; margin-bottom: 12px; }
  .sr-radio { display: flex; align-items: center; gap: 11px; width: 100%; padding: 12px 13px; border: 1px solid var(--border); border-radius: 14px; background: var(--surface); text-align: left; font-size: 13.5px; font-weight: 600; color: var(--text); }
  .sr-radio-dot { width: 20px; height: 20px; border-radius: 50%; border: 2px solid var(--border); flex: none; display: flex; align-items: center; justify-content: center; }
  .sr-radio.selected { border-color: var(--pink-accent); background: var(--pink-soft); }
  .sr-radio.selected .sr-radio-dot { border-color: var(--pink-accent); }
  .sr-radio.selected .sr-radio-dot::after { content: ''; width: 10px; height: 10px; border-radius: 50%; background: var(--pink-accent); }
  .sr-modal-actions { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin-top: 4px; }
  .sr-modal-actions .btn { margin: 0; width: 100%; padding-left: 10px; padding-right: 10px; }
  .btn-danger { background: #C4324A; color: #fff; box-shadow: 0 8px 18px rgba(196,50,74,.22); }
  .btn-danger:disabled { opacity: .45; box-shadow: none; }


  /* ===== Каталог: заметное окно «Поиск для меня» ===== */
  .catalog-search-entry {
    display: block;
    width: 100%;
    margin: 0 0 14px;
    padding: 0;
    border: 1px solid var(--border);
    border-radius: 18px;
    background: var(--surface);
    box-shadow: 0 5px 18px rgba(0,0,0,.06);
    overflow: hidden;
    text-align: left;
    cursor: pointer;
  }

  .catalog-search-entry .search-entry-top {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 76px;
    padding: 14px 14px 14px 16px;
  }

  .catalog-search-entry .search-entry-icon {
    flex: 0 0 42px;
    width: 42px;
    height: 42px;
    border-radius: 13px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--surface-soft);
    color: var(--pink-accent);
  }

  .catalog-search-entry .search-entry-icon .icon {
    width: 21px;
    height: 21px;
  }

  .catalog-search-entry .search-entry-title {
    font-size: 15px;
    line-height: 1.25;
    font-weight: 800;
    color: var(--text);
  }

  .catalog-search-entry .search-entry-sub {
    margin-top: 4px;
    font-size: 12px;
    line-height: 1.4;
    font-weight: 500;
    color: var(--text-secondary);
    font-style: normal;
  }

  .catalog-search-entry > .search-entry-top > .icon {
    flex: 0 0 auto !important;
    width: 20px !important;
    height: 20px !important;
    margin-left: auto;
    color: var(--text-secondary);
  }

  .sr-h1 {
    font-style: normal;
  }

  @media (max-width: 600px) {
    .catalog-search-entry .search-entry-top {
      min-height: 72px;
      padding: 12px 12px 12px 14px;
      gap: 10px;
    }

    .catalog-search-entry .search-entry-icon {
      flex-basis: 40px;
      width: 40px;
      height: 40px;
    }

    .catalog-search-entry .search-entry-sub {
      font-size: 11.5px;
    }
  }

</style>

<style id="search-photo-zoom-css">
#photo-lightbox-viewport .lightbox-track img,
#photo-lightbox-viewport img {
  touch-action: none;
  transform-origin: center center;
  will-change: transform;
}
#photo-lightbox-viewport .lightbox-slide,
#photo-lightbox-viewport .photo-lightbox-slide {
  overflow: hidden;
}
</style>

<style id="search-notification-ui-css">
.sr-notify-section{margin-top:2px}.sr-notify-toggle{position:relative;display:flex;align-items:center;gap:11px;padding:14px;border:1px solid var(--border);border-radius:17px;background:linear-gradient(135deg,var(--surface),var(--surface-soft));cursor:pointer;-webkit-tap-highlight-color:transparent;box-shadow:0 3px 12px rgba(0,0,0,.04)}
.sr-notify-toggle input{position:absolute;opacity:0;pointer-events:none}.sr-notify-box{width:38px;height:38px;flex:0 0 38px;display:flex;align-items:center;justify-content:center;border-radius:12px;background:var(--surface-soft);color:var(--text-secondary)}.sr-notify-box .icon{width:19px;height:19px}.sr-notify-copy{min-width:0;flex:1}.sr-notify-copy b{display:block;font-size:13px;line-height:1.3;color:var(--text)}.sr-notify-copy small{display:block;margin-top:4px;font-size:11.5px;line-height:1.4;color:var(--text-secondary)}.sr-check-mark{width:23px;height:23px;flex:0 0 23px;display:flex;align-items:center;justify-content:center;border:1.5px solid var(--border);border-radius:7px;color:transparent}.sr-check-mark .icon{width:14px;height:14px}.sr-notify-toggle.on{border-color:var(--pink-accent)}
.sr-notify-toggle.on .sr-notify-box{color:var(--pink-accent);background:color-mix(in srgb,var(--pink-accent) 12%,var(--surface))}
.sr-notify-toggle.on .sr-check-mark{border-color:var(--pink-accent);background:var(--pink-accent);color:#fff}
.notification-premium-card{position:relative;display:flex;gap:11px;padding:13px;margin:0 0 9px;border:1px solid var(--border);border-radius:17px;background:var(--surface);box-shadow:0 5px 18px rgba(0,0,0,.055)}.notification-premium-card.unread{border-color:color-mix(in srgb,var(--pink-accent) 28%,var(--border));box-shadow:0 6px 20px rgba(0,0,0,.07)}.notification-premium-icon{width:38px;height:38px;flex:0 0 38px;display:flex;align-items:center;justify-content:center;border-radius:13px;background:var(--surface-soft);color:var(--pink-accent)}.notification-premium-icon .icon{width:18px;height:18px}.notification-premium-title{font-size:13.5px;line-height:1.3;font-weight:800;color:var(--text)}.notification-premium-body{margin-top:4px;font-size:12px;line-height:1.45;color:var(--text-secondary)}.notification-premium-time{margin-top:6px;font-size:10.5px;color:var(--text-secondary)}.notification-premium-unread{position:absolute;top:13px;right:13px;width:7px;height:7px;border-radius:50%;background:var(--pink-accent)}
</style>


<style id="dl-catalog-search-css">
  .dl-catalog-search{display:flex;align-items:center;gap:10px;margin:0 0 12px;padding:0 13px;min-height:46px;border:1px solid var(--border);border-radius:15px;background:var(--surface);color:var(--text);box-shadow:0 3px 12px rgba(0,0,0,.035)}
  .dl-catalog-search svg{width:18px;height:18px;flex:0 0 auto;color:var(--text-secondary)}
  .dl-catalog-search input{width:100%;min-width:0;border:0;outline:0;background:transparent;color:var(--text);-webkit-text-fill-color:var(--text);caret-color:var(--pink-accent);font:inherit;font-size:14px;padding:12px 0;opacity:1;user-select:text;-webkit-user-select:text;touch-action:manipulation}
  .dl-catalog-search input::placeholder{color:var(--text-secondary);opacity:.85}
  .dl-catalog-search-clear{border:0;background:transparent;color:var(--text-secondary);padding:6px;display:none;align-items:center;justify-content:center}
  .dl-catalog-search-clear.visible{display:flex}
  .dl-catalog-search-photo{border:0;background:color-mix(in srgb,var(--pink-accent) 14%,transparent);color:var(--pink-accent);width:34px;height:34px;flex:0 0 34px;border-radius:11px;display:flex;align-items:center;justify-content:center;padding:0}
  .dl-catalog-search-photo svg{width:19px;height:19px;color:inherit}

  .dl-crop{position:fixed;inset:0;z-index:100000;background:#000;display:flex;flex-direction:column;touch-action:none;user-select:none;-webkit-user-select:none}
  .dl-crop-top{padding:calc(12px + env(safe-area-inset-top)) 16px 8px;color:#fff;font-size:14px;text-align:center;opacity:.9}
  .dl-crop-stage{position:relative;flex:1;overflow:hidden;touch-action:none}
  .dl-crop-stage img{position:absolute;left:0;top:0;transform-origin:0 0;max-width:none;pointer-events:none;will-change:transform}
  .dl-crop-frame{position:absolute;border:2px solid #fff;border-radius:6px;box-shadow:0 0 0 9999px rgba(0,0,0,.62);pointer-events:none}
  .dl-crop-frame:before,.dl-crop-frame:after{content:"";position:absolute;background:rgba(255,255,255,.35)}
  .dl-crop-frame:before{left:33.3%;right:33.3%;top:0;bottom:0;border-left:1px solid rgba(255,255,255,.35);border-right:1px solid rgba(255,255,255,.35);background:none}
  .dl-crop-frame:after{top:33.3%;bottom:33.3%;left:0;right:0;border-top:1px solid rgba(255,255,255,.35);border-bottom:1px solid rgba(255,255,255,.35);background:none}
  .dl-crop-ratios{display:flex;gap:8px;justify-content:center;padding:10px 12px 4px;flex-wrap:wrap}
  .dl-crop-ratios button{border:1px solid rgba(255,255,255,.35);background:transparent;color:#fff;border-radius:999px;padding:6px 14px;font:inherit;font-size:13px}
  .dl-crop-ratios button.active{background:#fff;color:#000;border-color:#fff}
  .dl-crop-bottom{display:flex;gap:10px;padding:8px 16px calc(14px + env(safe-area-inset-bottom))}
  .dl-crop-bottom button{flex:1;border:0;border-radius:14px;padding:13px;font:inherit;font-weight:600;font-size:15px}
  .dl-crop-bottom .cancel{background:rgba(255,255,255,.16);color:#fff}
  .dl-crop-bottom .ok{background:var(--pink-accent,#e0559a);color:#fff;flex:1.6}
  .dl-photo-banner{display:flex;align-items:center;gap:12px;margin:0 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:15px;background:var(--surface);box-shadow:0 3px 12px rgba(0,0,0,.05)}
  .dl-photo-banner img{width:46px;height:46px;border-radius:11px;object-fit:cover;flex:0 0 46px}
  .dl-photo-banner .t{flex:1;min-width:0;font-size:13px;line-height:1.35}.dl-photo-banner .t b{display:block;font-size:14px}
  .dl-photo-banner .t span{color:var(--text-secondary)}
  .dl-photo-banner button{border:0;background:transparent;color:var(--pink-accent);font:inherit;font-weight:600;font-size:13px;padding:6px}
  .dl-photo-wait{display:flex;flex-direction:column;align-items:center;gap:10px;padding:34px 16px;text-align:center;color:var(--text-secondary);font-size:14px}
  .dl-photo-spin{width:30px;height:30px;border-radius:50%;border:3px solid var(--border);border-top-color:var(--pink-accent);animation:dlps .8s linear infinite}
  @keyframes dlps{to{transform:rotate(360deg)}}
  .dl-catalog-search-hint{font-size:11px;color:var(--text-secondary);margin:-5px 2px 10px;line-height:1.4}
  @media(prefers-reduced-motion:no-preference){.dl-catalog-search{transition:border-color .18s,box-shadow .18s}.dl-catalog-search:focus-within{border-color:var(--pink-accent);box-shadow:0 0 0 3px rgba(217,140,139,.12)}}
</style>

</head>
<body>

<div id="preloader" role="status" aria-live="polite">
  <div class="preloader-logo">DollieLand</div>
  <div class="preloader-spinner"></div>
  <div class="preloader-hearts">
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 20.5c-.3 0-.6-.1-.8-.3C7.6 17.3 3 13.6 3 9.3 3 6.4 5.2 4 8 4c1.7 0 3.2.9 4 2.3C12.8 4.9 14.3 4 16 4c2.8 0 5 2.4 5 5.3 0 4.3-4.6 8-8.2 10.9-.2.2-.5.3-.8.3z"/></svg>
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 20.5c-.3 0-.6-.1-.8-.3C7.6 17.3 3 13.6 3 9.3 3 6.4 5.2 4 8 4c1.7 0 3.2.9 4 2.3C12.8 4.9 14.3 4 16 4c2.8 0 5 2.4 5 5.3 0 4.3-4.6 8-8.2 10.9-.2.2-.5.3-.8.3z"/></svg>
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 20.5c-.3 0-.6-.1-.8-.3C7.6 17.3 3 13.6 3 9.3 3 6.4 5.2 4 8 4c1.7 0 3.2.9 4 2.3C12.8 4.9 14.3 4 16 4c2.8 0 5 2.4 5 5.3 0 4.3-4.6 8-8.2 10.9-.2.2-.5.3-.8.3z"/></svg>
  </div>
  <div class="preloader-text">Открываем DollieLand…</div>
</div>

<div class="consent-gate" id="consent-gate" role="dialog" aria-modal="true" aria-label="Согласие с условиями использования">
  <div class="consent-card">
    <div class="consent-icon"><svg class="icon"><use href="#icon-shield"/></svg></div>
    <section id="consent-retry" hidden>
      <h2>Не удалось проверить условия</h2>
      <p class="consent-text" role="status">Проверьте соединение. Если сессия истекла, откройте приложение заново.</p>
      <button type="button" class="btn btn-primary btn-block" onclick="retryConsent(this)">Повторить проверку</button>
    </section>
    <div id="consent-documents">
    <h2>Добро пожаловать в DollieLand!</h2>
    <p class="consent-text">Перед тем как продолжить, пожалуйста, ознакомьтесь с документами, регулирующими использование сервиса.</p>
    <div class="consent-links">
      <a class="consent-link" id="consent-link-offer" href="#" target="_blank" rel="noopener">
        <svg class="icon"><use href="#icon-help-circle"/></svg>
        <span class="link-label">Публичная оферта</span>
        <svg class="icon chev"><use href="#icon-chevron-right"/></svg>
      </a>
      <a class="consent-link" id="consent-link-terms" href="#" target="_blank" rel="noopener">
        <svg class="icon"><use href="#icon-layers"/></svg>
        <span class="link-label">Условия пользования</span>
        <svg class="icon chev"><use href="#icon-chevron-right"/></svg>
      </a>
      <a class="consent-link" id="consent-link-privacy" href="#" target="_blank" rel="noopener">
        <svg class="icon"><use href="#icon-lock"/></svg>
        <span class="link-label">Политика конфиденциальности</span>
        <svg class="icon chev"><use href="#icon-chevron-right"/></svg>
      </a>
    </div>
    <button type="button" class="btn btn-primary btn-block" id="consent-accept-btn" onclick="acceptConsent()">Принимаю условия</button>
    <p class="consent-footnote">Нажимая «Принимаю условия», вы подтверждаете, что ознакомились с документами выше и согласны с изложенными в них условиями.</p>
    </div>
  </div>
</div>

<!-- DollieLand · единый набор SVG-иконок (Фортуна и Dollies).
     Один источник для Mini App и админки. Не display:none — иначе градиенты не рисуются. -->
<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" style="position:absolute;width:0;height:0;overflow:hidden">
  <defs>
    <!-- Единые градиенты набора: «розовое золото» монет, шампань для редких, сливовый для куклы -->
    <linearGradient id="dlg-coin" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FFF1F5"/><stop offset=".45" stop-color="#F7C3D4"/><stop offset="1" stop-color="#E78EAD"/>
    </linearGradient>
    <linearGradient id="dlg-coin-edge" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#F2AFC5"/><stop offset="1" stop-color="#D47596"/>
    </linearGradient>
    <linearGradient id="dlg-gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FFF7E2"/><stop offset=".5" stop-color="#F5D689"/><stop offset="1" stop-color="#D9A441"/>
    </linearGradient>
    <linearGradient id="dlg-gold-inner" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFFBEE"/><stop offset="1" stop-color="#F3D58C"/>
    </linearGradient>
    <linearGradient id="dlg-plum" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#9C5A7E"/><stop offset="1" stop-color="#6E3A5A"/>
    </linearGradient>
    <linearGradient id="dlg-dress" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FAD3E0"/><stop offset="1" stop-color="#E78EAD"/>
    </linearGradient>
    <radialGradient id="dlg-glow" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#F7C3D4" stop-opacity=".95"/><stop offset="1" stop-color="#F7C3D4" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="dlg-glow-gold" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#FBE3A6" stop-opacity=".95"/><stop offset="1" stop-color="#FBE3A6" stop-opacity="0"/>
    </radialGradient>
    <!-- Колесо -->
    <linearGradient id="dlg-seg-a" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FFF6F9"/><stop offset="1" stop-color="#FBDCE7"/>
    </linearGradient>
    <linearGradient id="dlg-seg-b" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#FDEFF4"/>
    </linearGradient>
    <linearGradient id="dlg-seg-gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FFF9EC"/><stop offset="1" stop-color="#F9E4B4"/>
    </linearGradient>
    <linearGradient id="dlg-seg-doll" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#F6DDEB"/><stop offset="1" stop-color="#E7B9D2"/>
    </linearGradient>
    <linearGradient id="dlg-rim" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#F7B9CE"/><stop offset=".5" stop-color="#E78EAD"/><stop offset="1" stop-color="#C9688D"/>
    </linearGradient>
    <linearGradient id="dlg-center" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#F6A9C3"/><stop offset="1" stop-color="#D9719A"/>
    </linearGradient>
    <linearGradient id="dlg-pointer" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#EE9BB9"/><stop offset="1" stop-color="#C9688D"/>
    </linearGradient>
    <filter id="dlf-soft" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="6" stdDeviation="7" flood-color="#B4587C" flood-opacity=".22"/>
    </filter>
    <filter id="dlf-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2"/></filter>
  </defs>

  <!-- Искра: декоративный элемент набора -->
  <symbol id="dl-sparkle" viewBox="0 0 24 20"><path d="M12 2C12.8 7.5 14.5 9.2 20 10C14.5 10.8 12.8 12.5 12 18C11.2 12.5 9.5 10.8 4 10C9.5 9.2 11.2 7.5 12 2Z" fill="#FFFFFF" stroke="#E78EAD" stroke-width="1.2" stroke-linejoin="round"/></symbol>

  <!-- Заготовка монеты (без символа) -->
  <symbol id="dl-coin-blank" viewBox="0 0 48 48">
    <circle cx="24" cy="25.6" r="18" fill="url(#dlg-coin-edge)"/>
    <circle cx="24" cy="24" r="18" fill="url(#dlg-coin)" stroke="#D9799C" stroke-width="1.6"/>
    <circle cx="24" cy="24" r="13.6" fill="none" stroke="#FFFFFF" stroke-opacity=".8" stroke-width="1.2" stroke-dasharray="1.2 2.4"/>
    <path d="M12.6 19.2a12.4 12.4 0 0 1 7.6-7" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-opacity=".95"/>
  </symbol>

  <!-- DollieIcon: монета Dollie с монограммой D -->
  <symbol id="dl-coin" viewBox="0 0 48 48">
    <use href="#dl-coin-blank" width="48" height="48"/>
    <path d="M20.2 16.6h3.9a7.4 7.4 0 0 1 0 14.8h-3.9z" fill="none" stroke="#B9577B" stroke-width="2.3" stroke-linejoin="round"/>
  </symbol>

  <!-- 2 Dollies: две монеты внахлёст -->
  <symbol id="dl-coin-2" viewBox="0 0 48 48">
    <use href="#dl-coin" x="1" y="10" width="30" height="30"/>
    <use href="#dl-coin" x="15" y="4" width="32" height="32"/>
  </symbol>

  <!-- 5 Dollies: стопка монет с цифрой 5 -->
  <symbol id="dl-coin-5" viewBox="0 0 48 48">
    <ellipse cx="24" cy="39.5" rx="14.5" ry="4.6" fill="url(#dlg-coin-edge)" stroke="#D9799C" stroke-width="1.3"/>
    <ellipse cx="24" cy="35.6" rx="14.5" ry="4.6" fill="url(#dlg-coin)" stroke="#D9799C" stroke-width="1.3"/>
    <ellipse cx="24" cy="31.7" rx="14.5" ry="4.6" fill="url(#dlg-coin)" stroke="#D9799C" stroke-width="1.3"/>
    <use href="#dl-coin-blank" x="9" y="2" width="30" height="30"/>
    <text x="24" y="17.4" font-size="12.5" fill="#B9577B" font-family="Manrope, Inter, system-ui, sans-serif" font-weight="800" text-anchor="middle" dominant-baseline="central">5</text>
  </symbol>

  <!-- Reward100Icon: монета с ободком из бусин -->
  <symbol id="dl-coin-100" viewBox="0 0 48 48">
    <circle cx="24" cy="24" r="22" fill="url(#dlg-glow)"/>
    <circle cx="24" cy="25.7" r="18.5" fill="url(#dlg-coin-edge)"/>
    <circle cx="24" cy="24" r="18.5" fill="url(#dlg-coin)" stroke="#C9688D" stroke-width="1.6"/>
    <circle cx="24" cy="8.4" r="0.95" fill="#FFFFFF" fill-opacity=".85"/><circle cx="29.34" cy="9.34" r="0.95" fill="#FFFFFF" fill-opacity=".85"/><circle cx="34.03" cy="12.05" r="0.95" fill="#FFFFFF" fill-opacity=".85"/><circle cx="37.51" cy="16.2" r="0.95" fill="#FFFFFF" fill-opacity=".85"/><circle cx="39.36" cy="21.29" r="0.95" fill="#FFFFFF" fill-opacity=".85"/><circle cx="39.36" cy="26.71" r="0.95" fill="#FFFFFF" fill-opacity=".85"/><circle cx="37.51" cy="31.8" r="0.95" fill="#FFFFFF" fill-opacity=".85"/><circle cx="34.03" cy="35.95" r="0.95" fill="#FFFFFF" fill-opacity=".85"/><circle cx="29.34" cy="38.66" r="0.95" fill="#FFFFFF" fill-opacity=".85"/><circle cx="24" cy="39.6" r="0.95" fill="#FFFFFF" fill-opacity=".85"/><circle cx="18.66" cy="38.66" r="0.95" fill="#FFFFFF" fill-opacity=".85"/><circle cx="13.97" cy="35.95" r="0.95" fill="#FFFFFF" fill-opacity=".85"/><circle cx="10.49" cy="31.8" r="0.95" fill="#FFFFFF" fill-opacity=".85"/><circle cx="8.64" cy="26.71" r="0.95" fill="#FFFFFF" fill-opacity=".85"/><circle cx="8.64" cy="21.29" r="0.95" fill="#FFFFFF" fill-opacity=".85"/><circle cx="10.49" cy="16.2" r="0.95" fill="#FFFFFF" fill-opacity=".85"/><circle cx="13.97" cy="12.05" r="0.95" fill="#FFFFFF" fill-opacity=".85"/><circle cx="18.66" cy="9.34" r="0.95" fill="#FFFFFF" fill-opacity=".85"/>
    <circle cx="24" cy="24" r="12.6" fill="#FFFFFF" fill-opacity=".55" stroke="#D9799C" stroke-width="1"/>
    <text x="24" y="24.4" font-size="10.5" fill="#B9577B" font-family="Manrope, Inter, system-ui, sans-serif" font-weight="800" text-anchor="middle" dominant-baseline="central">100</text>
    <use href="#dl-sparkle" x="35" y="2" width="10" height="9"/>
  </symbol>

  <!-- Reward500Icon: медаль с лентами -->
  <symbol id="dl-medal-500" viewBox="0 0 48 48">
    <circle cx="24" cy="21" r="23" fill="url(#dlg-glow-gold)"/>
    <path d="M17.5 32 12 46.5l5.2-2.4 3.4 4L25 35z" fill="url(#dlg-plum)"/>
    <path d="M30.5 32 36 46.5l-5.2-2.4-3.4 4L23 35z" fill="#B76E96"/>
    <polygon points="24,1 26.25,2.95 28.92,1.65 30.58,4.11 33.5,3.55 34.47,6.35 37.44,6.56 37.65,9.53 40.45,10.5 39.89,13.42 42.35,15.08 41.05,17.75 43,20 41.05,22.25 42.35,24.92 39.89,26.58 40.45,29.5 37.65,30.47 37.44,33.44 34.47,33.65 33.5,36.45 30.58,35.89 28.92,38.35 26.25,37.05 24,39 21.75,37.05 19.08,38.35 17.42,35.89 14.5,36.45 13.53,33.65 10.56,33.44 10.35,30.47 7.55,29.5 8.11,26.58 5.65,24.92 6.95,22.25 5,20 6.95,17.75 5.65,15.08 8.11,13.42 7.55,10.5 10.35,9.53 10.56,6.56 13.53,6.35 14.5,3.55 17.42,4.11 19.08,1.65 21.75,2.95" fill="url(#dlg-gold)" stroke="#C99231" stroke-width="1.1" stroke-linejoin="round"/>
    <circle cx="24" cy="20" r="13.2" fill="url(#dlg-gold-inner)" stroke="#D9A441" stroke-width="1.1"/>
    <circle cx="24" cy="20" r="10.6" fill="none" stroke="#FFFFFF" stroke-opacity=".9" stroke-width="1" stroke-dasharray="1 2"/>
    <text x="24" y="20.4" font-size="10" fill="#8F5F14" font-family="Manrope, Inter, system-ui, sans-serif" font-weight="800" text-anchor="middle" dominant-baseline="central">500</text>
    <path d="M14.2 14.6a11.2 11.2 0 0 1 6-5.2" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"/>
    <use href="#dl-sparkle" x="36" y="0" width="11" height="10"/>
    <use href="#dl-sparkle" x="1.5" y="27" width="8" height="7"/>
  </symbol>

  <!-- SecretDollIcon: силуэт коллекционной куклы -->
  <symbol id="dl-secret-doll" viewBox="0 0 48 48">
    <circle cx="24" cy="25" r="23" fill="url(#dlg-glow)"/>
    <path d="M16.2 17.4c0-5.4 3.5-9.2 7.8-9.2s7.8 3.8 7.8 9.2v6.4c0 1.1-1.2 1.7-2 1.1l-1.8-1.3h-8l-1.8 1.3c-.8.6-2 0-2-1.1z" fill="url(#dlg-plum)"/>
    <circle cx="24" cy="16.4" r="5.4" fill="#FFF1F4"/>
    <path d="M18.4 15.2c1.6-3.8 4.2-4.9 6.7-4.7 2.4.2 4.5 1.7 5.5 4.8-2.3-1.2-4.6-1.7-7-1.5-1.9.2-3.6.6-5.2 1.4z" fill="url(#dlg-plum)"/>
    <path d="M28 9.6l3.8-2.5v5zM28 9.6l-3.6-2.3v4.8z" fill="#E78EAD" stroke="#FFFFFF" stroke-width=".8" stroke-linejoin="round"/>
    <circle cx="28" cy="9.6" r="1.1" fill="#FFFFFF"/>
    <path d="M20.6 25.6 17.4 31" stroke="#F6D3DD" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M27.4 25.6 30.6 31" stroke="#F6D3DD" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M24 22.2c-2.6 0-4.3 1.4-4.8 3.5L16.1 38c-.3 1.2.6 2.3 1.8 2.3h12.2c1.2 0 2.1-1.1 1.8-2.3L28.8 25.7c-.5-2.1-2.2-3.5-4.8-3.5z" fill="url(#dlg-dress)" stroke="#C9688D" stroke-width="1.3" stroke-linejoin="round"/>
    <path d="M20.2 28.2h7.6" stroke="#FFFFFF" stroke-width="1.1" stroke-linecap="round" stroke-opacity=".9"/>
    <path d="M21.6 40.3v3.4M26.4 40.3v3.4" stroke="#F6D3DD" stroke-width="2.2" stroke-linecap="round"/>
    <ellipse cx="21.2" cy="44.4" rx="1.9" ry="1.1" fill="url(#dlg-plum)"/><ellipse cx="26.8" cy="44.4" rx="1.9" ry="1.1" fill="url(#dlg-plum)"/>
    <use href="#dl-sparkle" x="2.5" y="8" width="9" height="8"/>
    <use href="#dl-sparkle" x="36.5" y="3" width="9" height="8"/>
    <use href="#dl-sparkle" x="38" y="30" width="7" height="6"/>
  </symbol>

  <!-- FortuneIcon (цветная): колесо с сегментами, центром и указателем -->
  <symbol id="dl-fortune" viewBox="0 0 48 48">
    <circle cx="24" cy="26" r="22" fill="url(#dlg-glow)"/>
    <circle cx="24" cy="26" r="17.4" fill="url(#dlg-rim)"/>
    <path d="M24 26L24 10.5A15.5 15.5 0 0 1 37.42 18.25Z" fill="#F5BACE"/><path d="M24 26L37.42 18.25A15.5 15.5 0 0 1 37.42 33.75Z" fill="#FCE3EC"/><path d="M24 26L37.42 33.75A15.5 15.5 0 0 1 24 41.5Z" fill="#F5BACE"/><path d="M24 26L24 41.5A15.5 15.5 0 0 1 10.58 33.75Z" fill="#FCE3EC"/><path d="M24 26L10.58 33.75A15.5 15.5 0 0 1 10.58 18.25Z" fill="#F5BACE"/><path d="M24 26L10.58 18.25A15.5 15.5 0 0 1 24 10.5Z" fill="#FCE3EC"/>
    <line x1="24" y1="26" x2="24" y2="10.5" stroke="#FFFFFF" stroke-width="1.3"/><line x1="24" y1="26" x2="37.42" y2="18.25" stroke="#FFFFFF" stroke-width="1.3"/><line x1="24" y1="26" x2="37.42" y2="33.75" stroke="#FFFFFF" stroke-width="1.3"/><line x1="24" y1="26" x2="24" y2="41.5" stroke="#FFFFFF" stroke-width="1.3"/><line x1="24" y1="26" x2="10.58" y2="33.75" stroke="#FFFFFF" stroke-width="1.3"/><line x1="24" y1="26" x2="10.58" y2="18.25" stroke="#FFFFFF" stroke-width="1.3"/>
    <circle cx="29.1" cy="17.17" r="1.5" fill="#FFFFFF"/><circle cx="34.2" cy="26" r="1.5" fill="#FFFFFF"/><circle cx="29.1" cy="34.83" r="1.5" fill="#FFFFFF"/><circle cx="18.9" cy="34.83" r="1.5" fill="#FFFFFF"/><circle cx="13.8" cy="26" r="1.5" fill="#FFFFFF"/><circle cx="18.9" cy="17.17" r="1.5" fill="#FFFFFF"/>
    <circle cx="24" cy="26" r="15.5" fill="none" stroke="#FFFFFF" stroke-width="1.2"/>
    <circle cx="24" cy="26" r="4.4" fill="url(#dlg-center)" stroke="#FFFFFF" stroke-width="1.3"/>
    <path d="M24 13.6c-1.6-2.4-3.4-3.6-3.4-5.6a3.4 3.4 0 0 1 6.8 0c0 2-1.8 3.2-3.4 5.6z" fill="url(#dlg-pointer)" stroke="#FFFFFF" stroke-width="1.1"/>
  </symbol>

  <!-- FortuneIcon (линейная): для шапки, меню и навигации — в стиле остальных иконок -->
  <symbol id="icon-fortune" viewBox="0 0 24 24">
    <g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="13.4" r="8.6"/>
      <line x1="12" y1="4.8" x2="12" y2="22" stroke-width="1.4"/><line x1="19.45" y1="9.1" x2="4.55" y2="17.7" stroke-width="1.4"/><line x1="19.45" y1="17.7" x2="4.55" y2="9.1" stroke-width="1.4"/>
      <circle cx="12" cy="13.4" r="2.4" fill="var(--surface, #fff)"/>
      <circle cx="12" cy="13.4" r="1.2" fill="currentColor" stroke="none"/>
      <path d="M12 5.6 10.3 2.6h3.4z" fill="currentColor" stroke-width="1.2"/>
    </g>
  </symbol>
</svg>

<svg style="display:none" aria-hidden="true">
  <symbol id="icon-house" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-8 9 8"/><path d="M5 10v9a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1v-9"/></symbol>
  <symbol id="icon-package" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/></symbol>
  <symbol id="icon-user" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 4-6 8-6s8 2 8 6"/></symbol>
  <symbol id="icon-user-plus" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="4"/><path d="M2 20c0-4 3.5-6 7-6s7 2 7 6"/><line x1="18" y1="9" x2="18" y2="15"/><line x1="15" y1="12" x2="21" y2="12"/></symbol>
  <symbol id="icon-bell" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></symbol>
  <symbol id="icon-chevron-right" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 6 15 12 9 18"/></symbol>
  <symbol id="icon-chevron-left" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 6 9 12 15 18"/></symbol>
  <symbol id="icon-chevron-down" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></symbol>
  <symbol id="icon-arrow-up" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="6 11 12 5 18 11"/></symbol>
  <symbol id="icon-arrow-down" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="6 13 12 19 18 13"/></symbol>
  <symbol id="icon-thumbs-up" viewBox="0 0 24 24" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 10v11"/><path d="M7 11l4-8a3 3 0 0 1 3 3v3h5a2 2 0 0 1 2 2.3l-1.2 7A2 2 0 0 1 17.8 21H7"/></symbol>
  <symbol id="icon-thumbs-down" viewBox="0 0 24 24" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M17 14V3"/><path d="M17 13l-4 8a3 3 0 0 1-3-3v-3H5a2 2 0 0 1-2-2.3l1.2-7A2 2 0 0 1 6.2 3H17"/></symbol>
  <symbol id="icon-truck" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="4" width="15" height="13"/><path d="M16 8h4l3 3v6h-3"/><circle cx="5.5" cy="18.5" r="2"/><circle cx="18.5" cy="18.5" r="2"/></symbol>
  <symbol id="icon-map-pin" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-7.5 7-12a7 7 0 1 0-14 0c0 4.5 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/></symbol>
  <symbol id="icon-clock" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><polyline points="12 7 12 12 15.5 14"/></symbol>
  <symbol id="icon-check" viewBox="0 0 24 24" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></symbol>
  <symbol id="icon-x" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></symbol>
  <symbol id="icon-help-circle" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><path d="M9.2 9.3a2.9 2.9 0 0 1 5.6.9c0 1.9-2.8 1.9-2.8 3.8"/><line x1="12" y1="17.2" x2="12" y2="17.3"/></symbol>
  <symbol id="icon-message-circle" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-8.9 8.4 8.6 8.6 0 0 1-3.6-.9L3 20l1.05-3.4A8.4 8.4 0 1 1 21 11.5z"/></symbol>
  <symbol id="icon-settings" viewBox="0 0 24 24" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09A1.65 1.65 0 0 0 15 4.6a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></symbol>
  <symbol id="icon-refresh" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"/><polyline points="23 20 23 14 17 14"/><path d="M20.5 9A9 9 0 0 0 4.6 5.6L1 10M23 14l-3.6 4.4A9 9 0 0 1 3.5 15"/></symbol>
  <symbol id="icon-layers" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></symbol>
  <symbol id="icon-heart" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.5c-.3 0-.6-.1-.8-.3C7.6 17.3 3 13.6 3 9.3 3 6.4 5.2 4 8 4c1.7 0 3.2.9 4 2.3C12.8 4.9 14.3 4 16 4c2.8 0 5 2.4 5 5.3 0 4.3-4.6 8-8.2 10.9-.2.2-.5.3-.8.3z"/></symbol>
  <symbol id="icon-gift" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="13"/><path d="M12 8v13"/><path d="M19 8V6a2 2 0 0 0-2-2h-.6A2.4 2.4 0 0 0 14 6.4 2.4 2.4 0 0 0 16.4 8H19zM5 8V6a2 2 0 0 1 2-2h.6A2.4 2.4 0 0 1 10 6.4 2.4 2.4 0 0 1 7.6 8H5z"/></symbol>
  <symbol id="icon-minus" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round"><line x1="5" y1="12" x2="19" y2="12"/></symbol>
  <symbol id="icon-star" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5l2.6 5.6 6.1.6-4.6 4.1 1.3 6-5.4-3.1-5.4 3.1 1.3-6-4.6-4.1 6.1-.6z"/></symbol>
  <symbol id="icon-sun" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4.5"/><line x1="12" y1="2.5" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="21.5"/><line x1="4.2" y1="4.2" x2="6" y2="6"/><line x1="18" y1="18" x2="19.8" y2="19.8"/><line x1="2.5" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="21.5" y2="12"/><line x1="4.2" y1="19.8" x2="6" y2="18"/><line x1="18" y1="6" x2="19.8" y2="4.2"/></symbol>
  <symbol id="icon-moon" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11z"/></symbol>
  <symbol id="icon-copy" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="11" height="11" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></symbol>
  <symbol id="icon-share" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><line x1="8.3" y1="10.7" x2="15.7" y2="6.3"/><line x1="8.3" y1="13.3" x2="15.7" y2="17.7"/></symbol>
  <symbol id="icon-camera" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-2.5h6L17 8h3a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 20 20H4a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 4 8z"/><circle cx="12" cy="14" r="3.5"/></symbol>
  <symbol id="icon-send" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 3L10.5 13.5"/><path d="M21 3l-6.5 18-4-8-8-4z"/></symbol>
  <symbol id="icon-alert-circle" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><line x1="12" y1="8" x2="12" y2="13"/><line x1="12" y1="16" x2="12" y2="16.1"/></symbol>
  <symbol id="icon-filter" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 4 21 4 14 12 14 20 10 18 10 12 3 4"/></symbol>
  <symbol id="icon-sort" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="6" x2="16" y2="6"/><line x1="4" y1="12" x2="12" y2="12"/><line x1="4" y1="18" x2="8" y2="18"/></symbol>
  <symbol id="icon-image" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2.5"/><circle cx="9" cy="9" r="1.8"/><path d="M4 19l5-5 4 4 3-3 4 4"/></symbol>
  <symbol id="icon-shield" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8.5-8 9.5-4.5-1-8-4.5-8-9.5V6l8-3z"/></symbol>
  <symbol id="icon-lock" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></symbol>
  <symbol id="icon-shop" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></symbol>
  <symbol id="icon-calendar" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="8" y1="3" x2="8" y2="7"/><line x1="16" y1="3" x2="16" y2="7"/></symbol>
  <symbol id="icon-search" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="20.5" y1="20.5" x2="16" y2="16"/></symbol>

  <!-- Halloween SVG icon variants: no Unicode emoji. -->
  <symbol id="icon-heart-halloween" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 20.5c-.3 0-.6-.1-.8-.3C7.6 17.3 3 13.6 3 9.3 3 6.4 5.2 4 8 4c1.7 0 3.2.9 4 2.3C12.8 4.9 14.3 4 16 4c2.8 0 5 2.4 5 5.3 0 4.3-4.6 8-8.2 10.9-.2.2-.5.3-.8.3z" fill="#FF7A00"/><path d="M8 10l1.2 1.2L10.5 10M13.5 10l1.3 1.2L16 10" stroke="#17120F" stroke-width="1.4" stroke-linecap="round"/></symbol>
  <symbol id="icon-bell-halloween" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" fill="#7B3FF2"/><path d="M13.7 21a2 2 0 0 1-3.4 0" stroke="#A6E22E"/><path d="M8 12l1.5 1.3L11 12M13 12l1.5 1.3L16 12" stroke="#FFF7E8" stroke-width="1.1"/></symbol>
  <symbol id="icon-package-halloween" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8l-9-5-9 5 9 5 9-5z" fill="#FF7A00"/><path d="M3 8v8l9 5 9-5V8" fill="#7B3FF2" fill-opacity=".78"/><path d="M12 13v8" stroke="#FFF7E8"/><path d="M9.2 8.5l1.5 1.1 1.3-1.1 1.3 1.1 1.5-1.1" stroke="#17120F" stroke-width="1.2"/></symbol>
  <symbol id="icon-truck-halloween" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="4" width="15" height="13" rx="1" fill="#7B3FF2"/><path d="M16 8h4l3 3v6h-3" fill="#FF7A00"/><circle cx="5.5" cy="18.5" r="2" fill="#17120F"/><circle cx="18.5" cy="18.5" r="2" fill="#17120F"/><path d="M6 8h6M8 11h4" stroke="#FFF7E8"/></symbol>
  <symbol id="icon-pumpkin-halloween" viewBox="0 0 24 24"><path d="M12 6c-1.5-2.2-.5-3.8 1.6-3.9-.1 1.7-.5 2.8-1.6 3.9z" fill="#8CC63F"/><path d="M12 7C8 4.5 3 6.5 3 12c0 5.5 3.7 8 9 8s9-2.5 9-8c0-5.5-5-7.5-9-5z" fill="#FF7A00"/><path d="M7 11l2 1-2 1M17 11l-2 1 2 1M9 15c2 1.6 4 1.6 6 0" fill="none" stroke="#17120F" stroke-width="1.3" stroke-linecap="round"/></symbol>
  <symbol id="icon-ghost-halloween" viewBox="0 0 24 24"><path d="M5 21v-9a7 7 0 1 1 14 0v9l-3-2-2.5 2L12 19l-2.5 2L7 19z" fill="#FFF7E8" stroke="#7B3FF2" stroke-width="1.2"/><circle cx="9" cy="12" r="1.2" fill="#17120F"/><circle cx="15" cy="12" r="1.2" fill="#17120F"/></symbol>
  <symbol id="icon-bat-halloween" viewBox="0 0 24 24"><path d="M12 7c-2-3-5.5-4-8-2 1.4 1 2.3 2 2.8 3C4 7.5 1.5 9 0 11c3-.5 5.4 0 7 1.1-2.2 1.1-3.8 2.6-4.8 4.5 2.5-1.5 5-2.1 7.4-1.8L12 19l2.4-4.2c2.4-.3 4.9.3 7.4 1.8-1-1.9-2.6-3.4-4.8-4.5 1.6-1.1 4-1.6 7-1.1-1.5-2-4-3.5-6.8-3 0-1 1-2 2.8-3-2.5-2-6-1-8 2z" fill="#17120F"/></symbol>
  <symbol id="icon-web-halloween" viewBox="0 0 24 24" fill="none" stroke="#7B3FF2" stroke-width="1.1"><path d="M12 1v22M1 12h22M4.2 4.2l15.6 15.6M19.8 4.2L4.2 19.8"/><path d="M12 5c-3 3-4 4-7 4M12 5c3 3 4 4 7 4M5 12c3-3 4-4 7-7M19 12c-3-3-4-4-7-7"/></symbol>
  <symbol id="icon-moon-halloween" viewBox="0 0 24 24"><path d="M19.5 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10 10.5z" fill="#FFF7E8" stroke="#FF7A00" stroke-width="1.1"/></symbol>
  <symbol id="icon-witch-hat-halloween" viewBox="0 0 24 24"><path d="M5 20h14M7 18c4-2 5-7 5-14 2 2 4 4 5 7-2 0-5 1-7 3" fill="#7B3FF2" stroke="#17120F" stroke-width="1.2" stroke-linejoin="round"/><path d="M6 16c4-1 8-1 13 0l-1.5 3H7.5z" fill="#FF7A00"/></symbol>
  <symbol id="icon-candle-halloween" viewBox="0 0 24 24"><path d="M10 9h4v11h-4z" fill="#FFF7E8" stroke="#FF7A00" stroke-width="1.1"/><path d="M12 8c-1.5-2 1-3 0-5 2 2 2 4 0 5z" fill="#A6E22E" stroke="#7B3FF2" stroke-width=".8"/></symbol>
  <symbol id="icon-potion-halloween" viewBox="0 0 24 24"><path d="M9 3h6v4l3 4v7a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3v-7l3-4z" fill="#7B3FF2" stroke="#17120F" stroke-width="1.1"/><path d="M8 13h8v5a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2z" fill="#A6E22E"/></symbol>

</svg>

<div class="app">

  <main class="tab-screen active" id="tab-home">
    <header class="app-header">
      <div class="brand">DollieLand</div>
      <div class="app-header-actions">
        <button class="icon-btn" onclick="openNotificationsSheet()" aria-label="Уведомления">
          <svg class="icon" data-seasonal-icon="bell"><use href="#icon-bell"/></svg>
          <span class="dot" id="notif-dot" hidden></span>
        </button>
      </div>
    </header>

    <div class="greeting">
      <h1 id="greeting-title">Привет</h1>
      <p>Ваши заказы всегда под рукой <svg class="icon" style="width:15px;height:15px;vertical-align:-2px"><use href="#icon-heart"/></svg></p>
    </div>

    <div id="seasonal-banner-slot"></div>

    <button class="dollie-card dl-club" onclick="openDolliesSheet()">
      <div id="halloween-dollie-pumpkin-slot" aria-hidden="true"></div>
      <div class="dollie-card-top"><span class="dollie-label">Dollie Club</span></div>
      <div class="dollie-balance-row">
        <span class="dollie-balance-num" id="dollie-balance-home">—</span>
        <span class="dollie-balance-unit">Dollies</span>
      </div>
      <div class="dollie-value-rub" id="dollie-value-home">≈ — ₽ скидки</div>
      <div class="dollie-history-link">История
        <svg class="icon" viewBox="0 0 24 24" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
      </div>
    </button>

    <div class="home-tiles">
      <button class="home-tile" onclick="openFortune()">
        <span class="home-tile-ico"><svg class="dl-ico" viewBox="0 0 48 48" aria-hidden="true"><use href="#dl-fortune"/></svg><span class="dot" id="fortune-entry-dot" hidden></span></span>
        <span class="home-tile-text"><b>Фортуна</b><span class="fortune-entry-sub" id="fortune-entry-sub">…</span></span>
        <svg class="icon chev"><use href="#icon-chevron-right"/></svg>
      </button>
      <button class="home-tile" id="orders-summary-card" onclick="switchTab('orders')">
        <span class="home-tile-ico"><svg class="icon" data-seasonal-icon="package"><use href="#icon-package"/></svg></span>
        <span class="home-tile-text"><b>Мои заказы</b><span id="orders-summary-text">…</span></span>
        <svg class="icon chev"><use href="#icon-chevron-right"/></svg>
      </button>
    </div>

    <section id="banner-section" hidden>
      <div class="scroll-row banner-row" id="banner-row"></div>
      <div class="banner-dots" id="banner-dots" hidden></div>
    </section>

    <section id="rec-section" hidden>
      <div class="home-sec-head"><h2>Рекомендуем</h2>
        <button type="button" onclick="switchTab('catalog')">Смотреть всё <svg class="icon" style="width:16px;height:16px"><use href="#icon-chevron-right"/></svg></button></div>
      <div class="rec-grid" id="rec-grid"></div>
    </section>
  </main>

  <main class="tab-screen" id="tab-catalog">
    <header class="screen-header">
      <h1>Каталог</h1>
      <button class="pill-btn" id="catalog-refresh-btn" onclick="loadCatalog(true)" aria-label="Обновить каталог">
        <svg class="icon"><use href="#icon-refresh"/></svg>
      </button>
    </header>
    <button class="search-entry-card catalog-search-entry" onclick="openSearchRequests()">
      <div class="search-entry-top">
        <div class="search-entry-icon"><svg class="icon"><use href="#icon-camera"/></svg></div>
        <div style="min-width:0;flex:1">
          <div class="search-entry-title">Поиск для меня</div>
          <div class="search-entry-sub">Не нашли нужную куклу? Расскажите, что ищете — мы попробуем найти её специально для вас.</div>
        </div>
        <svg class="icon" style="color:var(--text-secondary);width:18px;flex:none"><use href="#icon-chevron-right"/></svg>
      </div>
    </button>
    <p class="catalog-intro">Куклы в наличии. Понравилась — оставьте заявку, и мы свяжемся с вами.</p>
    <div id="catalog-list"></div>
  </main>

  <main class="tab-screen" id="tab-fortune">
    <button type="button" class="dollie-back-btn fortune-back" onclick="closeFortune()">
      <svg class="icon"><use href="#icon-chevron-right"/></svg> Назад
    </button>
    <header class="screen-header fortune-title"><svg class="dl-ico" viewBox="0 0 48 48" aria-hidden="true"><use href="#dl-fortune"/></svg><h1>Фортуна</h1></header>
    <p class="fortune-subtitle">Испытай удачу и получи подарок!</p>
    <div id="fortune-content"></div>
  </main>

  <main class="tab-screen" id="tab-search">
    <div id="search-screen-content"></div>
  </main>

  <main class="tab-screen" id="tab-orders">
    <header class="screen-header">
      <h1>Мои заказы</h1>
      <div class="screen-header-actions">
        <button class="pill-btn" id="orders-sort-btn" onclick="openOrdersSortSheet()" aria-label="Сортировка">
          <svg class="icon"><use href="#icon-sort"/></svg> <span id="orders-sort-label">Новые</span>
        </button>
        <button class="pill-btn" id="refresh-btn" onclick="loadOrders(true)" aria-label="Обновить">
          <svg class="icon"><use href="#icon-refresh"/></svg>
        </button>
      </div>
    </header>
    <div id="orders-list"></div>
  </main>

  <main class="tab-screen" id="tab-reviews">
    <header class="screen-header">
      <h1>Отзывы</h1>
      <button class="pill-btn" id="reviews-refresh-btn" onclick="loadReviews(true)" aria-label="Обновить отзывы">
        <svg class="icon"><use href="#icon-refresh"/></svg> Обновить
      </button>
    </header>
    <div id="reviews-content"></div>
  </main>

  <main class="tab-screen" id="tab-profile">
    <header class="screen-header"><h1>Профиль</h1></header>

    <div class="profile-card">
      <div class="avatar"><svg class="icon"><use href="#icon-user"/></svg></div>
      <div>
        <div class="profile-name" id="profile-name">Гость</div>
        <div class="profile-sub" id="profile-username">DollieLand</div>
      </div>
    </div>

    <button class="dollie-card compact" onclick="openDolliesSheet()">
      <div class="dollie-card-top">
        <span class="dollie-label">Dollie Club</span>
        <svg class="icon" data-seasonal-icon="heart"><use href="#icon-heart"/></svg>
      </div>
      <div class="dollie-balance-row">
        <span class="dollie-balance-num" id="dollie-balance-profile">—</span>
        <span class="dollie-balance-unit">Dollies</span>
      </div>
      <div class="dollie-value-rub" id="dollie-value-profile">≈ — ₽ скидки</div>
      <div class="dollie-history-link">История Dollies <svg class="icon"><use href="#icon-chevron-right"/></svg></div>
    </button>

    <div class="stat-row">
      <div class="stat-box"><div class="num" id="stat-active">0</div><div class="label">Активных</div></div>
      <div class="stat-box"><div class="num" id="stat-total">0</div><div class="label">Всего заказов</div></div>
    </div>
    <div class="profile-member-since" id="profile-first-order" style="display:none;"><svg class="icon"><use href="#icon-calendar"/></svg><span></span></div>

    <div class="menu-list">
      <button class="menu-item" onclick="switchTab('orders')">
        <svg class="icon" data-seasonal-icon="package"><use href="#icon-package"/></svg>
        <span class="label">Мои заказы</span>
        <svg class="icon chev"><use href="#icon-chevron-right"/></svg>
      </button>
      <button class="menu-item" onclick="openMyReviewsSheet()">
        <svg class="icon"><use href="#icon-star"/></svg>
        <span class="label">Мои отзывы</span>
        <span class="badge" id="my-reviews-count">0</span>
        <svg class="icon chev"><use href="#icon-chevron-right"/></svg>
      </button>
      <button class="menu-item" onclick="openMySearchRequests()">
        <svg class="icon"><use href="#icon-search"/></svg>
        <span class="label">Мои запросы</span>
        <span class="badge" id="my-search-requests-count">0</span>
        <svg class="icon chev"><use href="#icon-chevron-right"/></svg>
      </button>
      <button class="menu-item" onclick="openFortune()">
        <svg class="icon"><use href="#icon-fortune"/></svg>
        <span class="label">Фортуна</span>
        <svg class="icon chev"><use href="#icon-chevron-right"/></svg>
      </button>
      <button class="menu-item" onclick="openNotificationsSheet()">
        <svg class="icon" data-seasonal-icon="bell"><use href="#icon-bell"/></svg>
        <span class="label">Уведомления</span>
        <svg class="icon chev"><use href="#icon-chevron-right"/></svg>
      </button>
      <button class="menu-item" onclick="openPrivacySheet()">
        <svg class="icon"><use href="#icon-shield"/></svg>
        <span class="label">Конфиденциальность</span>
        <svg class="icon chev"><use href="#icon-chevron-right"/></svg>
      </button>
      <button class="menu-item" onclick="comingSoon('Избранное')">
        <svg class="icon" data-seasonal-icon="heart"><use href="#icon-heart"/></svg>
        <span class="label">Избранное</span>
        <span class="badge">скоро</span>
      </button>
      <button class="menu-item" onclick="openSheet('theme')">
        <svg class="icon"><use href="#icon-settings"/></svg>
        <span class="label">Оформление</span>
        <svg class="icon chev"><use href="#icon-chevron-right"/></svg>
      </button>
    </div>

    <div class="menu-list">
      <button class="menu-item" onclick="openConsentDocsSheet()">
        <svg class="icon"><use href="#icon-lock"/></svg>
        <span class="label">Документы и соглашения</span>
        <svg class="icon chev"><use href="#icon-chevron-right"/></svg>
      </button>
      <button class="menu-item" onclick="openSheet('help')">
        <svg class="icon"><use href="#icon-help-circle"/></svg>
        <span class="label">Помощь</span>
        <svg class="icon chev"><use href="#icon-chevron-right"/></svg>
      </button>
      <button class="menu-item" onclick="openSheet('contact')">
        <svg class="icon"><use href="#icon-message-circle"/></svg>
        <span class="label">Связаться с DollieLand</span>
        <svg class="icon chev"><use href="#icon-chevron-right"/></svg>
      </button>
    </div>
  </main>

</div>

<nav class="bottom-nav" aria-label="Основная навигация">
  <button class="nav-item active" data-tab="home" onclick="switchTab('home')" aria-label="Главная">
    <svg class="icon"><use href="#icon-house"/></svg><span>Главная</span>
  </button>
  <button class="nav-item" data-tab="catalog" onclick="switchTab('catalog')" aria-label="Каталог">
    <svg class="icon"><use href="#icon-shop"/></svg><span>Каталог</span>
  </button>
  <button class="nav-item" data-tab="orders" onclick="switchTab('orders')" aria-label="Мои заказы">
    <svg class="icon" data-seasonal-icon="package"><use href="#icon-package"/></svg><span>Мои заказы</span>
  </button>
  <button class="nav-item" data-tab="reviews" onclick="switchTab('reviews')" aria-label="Отзывы">
    <svg class="icon"><use href="#icon-star"/></svg><span>Отзывы</span>
  </button>
  <button class="nav-item" data-tab="profile" onclick="switchTab('profile')" aria-label="Профиль">
    <svg class="icon"><use href="#icon-user"/></svg><span>Профиль</span>
  </button>
</nav>

<div class="sheet-overlay" id="sheet-overlay" onclick="closeSheet()"></div>

<div class="bottom-sheet" id="sheet-order">
  <div class="sheet-handle-area"><div class="sheet-handle"></div></div>
  <div class="sheet-content" id="sheet-order-content"></div>
</div>

<div class="bottom-sheet" id="sheet-notifications">
  <div class="sheet-handle-area"><div class="sheet-handle"></div></div>
  <div class="sheet-content">
    <div class="sheet-header">
      <h2>Уведомления</h2>
      <button class="sheet-close-btn" onclick="closeSheet()" aria-label="Закрыть"><svg class="icon"><use href="#icon-x"/></svg></button>
    </div>
    <div id="notifications-content"></div>
  </div>
</div>

<div class="bottom-sheet" id="sheet-my-reviews">
  <div class="sheet-handle-area"><div class="sheet-handle"></div></div>
  <div class="sheet-content">
    <div class="sheet-header">
      <h2>Мои отзывы</h2>
      <button class="sheet-close-btn" onclick="closeSheet()" aria-label="Закрыть"><svg class="icon"><use href="#icon-x"/></svg></button>
    </div>
    <div id="my-reviews-list"></div>
  </div>
</div>

<div class="bottom-sheet" id="sheet-user-profile">
  <div class="sheet-handle-area"><div class="sheet-handle"></div></div>
  <div class="sheet-content">
    <div class="sheet-header">
      <h2 id="user-profile-header-title">Профиль</h2>
      <button class="sheet-close-btn" onclick="closeSheet()" aria-label="Закрыть"><svg class="icon"><use href="#icon-x"/></svg></button>
    </div>
    <div id="user-profile-content"></div>
  </div>
</div>

<div class="bottom-sheet" id="sheet-privacy">
  <div class="sheet-handle-area"><div class="sheet-handle"></div></div>
  <div class="sheet-content">
    <div class="sheet-header">
      <h2>Конфиденциальность</h2>
      <button class="sheet-close-btn" onclick="closeSheet()" aria-label="Закрыть"><svg class="icon"><use href="#icon-x"/></svg></button>
    </div>
    <p class="dollie-subtitle" style="margin-top:-8px">Управляйте тем, что видят другие пользователи.</p>
    <div id="privacy-content"></div>
  </div>
</div>

<div class="bottom-sheet" id="sheet-consent-docs">
  <div class="sheet-handle-area"><div class="sheet-handle"></div></div>
  <div class="sheet-content">
    <div class="sheet-header">
      <h2>Документы и соглашения</h2>
      <button class="sheet-close-btn" onclick="closeSheet()" aria-label="Закрыть"><svg class="icon"><use href="#icon-x"/></svg></button>
    </div>
    <p class="dollie-subtitle" style="margin-top:-8px">Документы, регулирующие использование DollieLand.</p>
    <div class="consent-links" id="consent-docs-list"></div>
    <div id="consent-docs-status" style="font-size:11.5px;color:var(--text-secondary);margin-top:6px;"></div>
  </div>
</div>

<div class="bottom-sheet" id="sheet-dollies">
  <div class="sheet-handle-area"><div class="sheet-handle"></div></div>
  <div class="sheet-content">
    <div class="dollie-sheet-page active" id="dollie-page-overview">
      <div class="sheet-header">
        <h2>Dollie Club</h2>
        <button class="sheet-close-btn" onclick="closeSheet()" aria-label="Закрыть"><svg class="icon"><use href="#icon-x"/></svg></button>
      </div>
      <p class="dollie-subtitle">Твои Dollies — твоя маленькая привилегия ♡</p>

      <div class="dollie-hero">
        <span class="dollie-hero-eyebrow"><svg class="icon" data-seasonal-icon="heart"><use href="#icon-heart"/></svg>Dollie Club</span>
        <div class="dollie-hero-num" id="dollie-hero-balance">—</div>
        <div class="dollie-hero-unit">Dollies</div>
        <div class="dollie-hero-rub" id="dollie-hero-rub">≈ — ₽ скидки</div>
        <div class="dollie-hero-footer">
          <button class="text-link" onclick="switchDolliePage('history')">
            История <svg class="icon"><use href="#icon-chevron-right"/></svg>
          </button>
        </div>
      </div>

      <div class="dollie-section">
        <div class="dollie-section-title">Как работают Dollies</div>
        <div class="scroll-row">
          <div class="howitworks-card"><div class="howitworks-index">01</div><div class="howitworks-title">Получай</div><div class="howitworks-desc">Dollies за завершённые заказы</div></div>
          <div class="howitworks-card"><div class="howitworks-index">02</div><div class="howitworks-title">Храни</div><div class="howitworks-desc">их до следующей покупки</div></div>
          <div class="howitworks-card"><div class="howitworks-index">03</div><div class="howitworks-title">Используй</div><div class="howitworks-desc">как небольшую скидку</div></div>
        </div>
      </div>

      <div class="dollie-section" id="dollie-rewards-section">
        <div class="dollie-section-title">Как получить больше Dollies</div>
        <div id="dollie-rewards-list"></div>
      </div>

      <div class="dollie-section">
        <div class="dollie-section-title with-link"><span>Последние операции</span></div>
        <div id="dollie-recent-content"></div>
        <button class="text-link" style="margin-top:10px" onclick="switchDolliePage('history')">
          Посмотреть всю историю <svg class="icon"><use href="#icon-chevron-right"/></svg>
        </button>
      </div>
    </div>

    <div class="dollie-sheet-page" id="dollie-page-history">
      <div class="sheet-header">
        <h2>История Dollies</h2>
        <button class="sheet-close-btn" onclick="closeSheet()" aria-label="Закрыть"><svg class="icon"><use href="#icon-x"/></svg></button>
      </div>
      <button class="dollie-back-btn" onclick="switchDolliePage('overview')">
        <svg class="icon"><use href="#icon-chevron-right"/></svg> Dollie Club
      </button>
      <div class="dollie-history-balance-line">Баланс: <b id="dollie-history-balance">— Dollies</b></div>

      <div class="dollie-filters">
        <button class="dollie-filter-pill active" data-filter="all" onclick="setDollieFilter('all')">Все</button>
        <button class="dollie-filter-pill" data-filter="earn" onclick="setDollieFilter('earn')">Начисления</button>
        <button class="dollie-filter-pill" data-filter="spend" onclick="setDollieFilter('spend')">Использование</button>
      </div>

      <div id="dollies-history-content"></div>
    </div>
  </div>
</div>

<div class="bottom-sheet" id="sheet-tx-detail">
  <div class="sheet-handle-area"><div class="sheet-handle"></div></div>
  <div class="sheet-content" id="sheet-tx-detail-content"></div>
</div>

<div class="bottom-sheet" id="sheet-referral">
  <div class="sheet-handle-area"><div class="sheet-handle"></div></div>
  <div class="sheet-content">
    <div class="sheet-header">
      <h2>Приглашайте друзей</h2>
      <button class="sheet-close-btn" onclick="closeSheet()" aria-label="Закрыть"><svg class="icon"><use href="#icon-x"/></svg></button>
    </div>
    <p class="dollie-subtitle" id="referral-hero-subtitle">Получайте Dollies, а ваш друг — свой бонус за первую покупку.</p>

    <div class="referral-stepper">
      <div class="referral-step"><div class="referral-step-num">01</div><div class="referral-step-text">Поделитесь своей ссылкой с другом.</div></div>
      <div class="referral-step"><div class="referral-step-num">02</div><div class="referral-step-text">Друг переходит по ссылке — он автоматически привязывается к вам.</div></div>
      <div class="referral-step"><div class="referral-step-num">03</div><div class="referral-step-text">Друг оформляет свой первый заказ в DollieLand.</div></div>
      <div class="referral-step"><div class="referral-step-num">04</div><div class="referral-step-text">После подтверждения покупки: <b>вы</b> и <b>друг</b> получаете Dollies.</div></div>
    </div>

    <div class="dollie-section">
      <div class="dollie-section-title">Приглашайте друзей</div>
      <button type="button" class="btn btn-primary btn-block" onclick="shareReferralLink(event); return false;">
        <svg class="icon"><use href="#icon-share"/></svg> Поделиться DollieLand
      </button>
      <button type="button" class="btn btn-secondary btn-block" onclick="copyReferralLink(event); return false;" style="margin-top:8px;">
        <svg class="icon"><use href="#icon-copy"/></svg> Скопировать ссылку
      </button>
    </div>

    <div class="dollie-section">
      <div class="dollie-section-title">Ваши приглашения</div>
      <div id="referral-stats-content"></div>
    </div>
  </div>
</div>

<div class="bottom-sheet" id="sheet-review">
  <div class="sheet-handle-area"><div class="sheet-handle"></div></div>
  <div class="sheet-content">
    <div class="sheet-header">
      <h2>Оставить отзыв</h2>
      <button class="sheet-close-btn" onclick="closeSheet()" aria-label="Закрыть"><svg class="icon"><use href="#icon-x"/></svg></button>
    </div>
    <p class="dollie-subtitle" style="margin-top:-8px">Расскажите, как прошёл ваш заказ, и получите Dollies.</p>
    <div id="review-sheet-body"></div>
  </div>
</div>

<div class="bottom-sheet" id="sheet-review-sort">
  <div class="sheet-handle-area"><div class="sheet-handle"></div></div>
  <div class="sheet-content">
    <div class="sheet-header">
      <h2>Сортировка</h2>
      <button class="sheet-close-btn" onclick="closeSheet()" aria-label="Закрыть"><svg class="icon"><use href="#icon-x"/></svg></button>
    </div>
    <p class="dollie-subtitle" style="margin-top:-8px">Как показывать отзывы</p>
    <div class="review-sort-sheet-list" id="review-sort-list"></div>
  </div>
</div>

<div class="bottom-sheet" id="sheet-orders-sort">
  <div class="sheet-handle-area"><div class="sheet-handle"></div></div>
  <div class="sheet-content">
    <div class="sheet-header">
      <h2>Сортировка заказов</h2>
      <button class="sheet-close-btn" onclick="closeSheet()" aria-label="Закрыть"><svg class="icon"><use href="#icon-x"/></svg></button>
    </div>
    <p class="dollie-subtitle" style="margin-top:-8px">Как показывать ваши заказы</p>
    <div class="orders-sort-list" id="orders-sort-list"></div>
  </div>
</div>

<div class="review-prompt-overlay" id="review-prompt-overlay">
  <div class="review-prompt-card" role="dialog" aria-modal="true">
    <div class="review-prompt-icon"><svg class="icon"><use href="#icon-check"/></svg></div>
    <h2>Заказ получен!</h2>
    <div class="review-prompt-order" id="review-prompt-order"></div>
    <p>Как вам покупка? Поделитесь впечатлениями — это поможет другим коллекционерам.</p>
    <div class="review-prompt-reward">
      <svg class="icon"><use href="#icon-gift"/></svg>
      <span>За опубликованный отзыв — <b id="review-prompt-reward">+10 Dollies</b></span>
    </div>
    <div class="review-prompt-actions">
      <button class="btn btn-secondary" onclick="dismissReviewPrompt()">Позже</button>
      <button class="btn btn-primary" onclick="startReviewFromPrompt()">Оставить отзыв</button>
    </div>
  </div>
</div>

<div class="photo-lightbox" id="photo-lightbox">
  <div class="photo-lightbox-top">
    <button class="photo-lightbox-close" onclick="closePhotoLightbox()" aria-label="Закрыть">
      <svg class="icon"><use href="#icon-x"/></svg>
    </button>
    <div class="photo-lightbox-counter" id="photo-lightbox-counter">1/1</div>
  </div>
  <div class="photo-lightbox-viewport" id="photo-lightbox-viewport">
    <div class="photo-lightbox-track" id="photo-lightbox-track"></div>
  </div>
  <div class="photo-lightbox-bottom">
    <div class="photo-lightbox-author">
      <div class="avatar-mini"><svg class="icon"><use href="#icon-user"/></svg></div>
      <div>
        <div class="photo-lightbox-author-name" id="photo-lightbox-author">—</div>
        <div class="photo-lightbox-author-user" id="photo-lightbox-username"></div>
      </div>
    </div>
    <div class="photo-lightbox-stars" id="photo-lightbox-stars"></div>
    <div class="photo-lightbox-text" id="photo-lightbox-text"></div>
    <button class="photo-lightbox-text-toggle" id="photo-lightbox-text-toggle" hidden onclick="toggleLightboxText()">Читать полностью</button>
    <div class="photo-lightbox-order-meta" id="photo-lightbox-order"></div>
  </div>
</div>

<div class="bottom-sheet" id="sheet-theme">
  <div class="sheet-handle-area"><div class="sheet-handle"></div></div>
  <div class="sheet-content">
    <div class="sheet-header">
      <h2>Оформление</h2>
      <button class="sheet-close-btn" onclick="closeSheet()" aria-label="Закрыть"><svg class="icon"><use href="#icon-x"/></svg></button>
    </div>
    <p style="font-size:12.5px;color:var(--text-secondary);margin:-8px 0 14px;">Выберите, как должен выглядеть DollieLand на этом устройстве</p>
    <div id="theme-options-list"></div>
  </div>
</div>

<div class="bottom-sheet" id="sheet-help">
  <div class="sheet-handle-area"><div class="sheet-handle"></div></div>
  <div class="sheet-content">
    <div class="sheet-header">
      <h2>Помощь</h2>
      <button class="sheet-close-btn" onclick="closeSheet()" aria-label="Закрыть"><svg class="icon"><use href="#icon-x"/></svg></button>
    </div>
    <div id="help-list"></div>
  </div>
</div>

<div class="bottom-sheet" id="sheet-track">
  <div class="sheet-handle-area"><div class="sheet-handle"></div></div>
  <div class="sheet-content">
    <div class="sheet-header">
      <h2>Найти заказ по номеру</h2>
      <button class="sheet-close-btn" onclick="closeSheet()" aria-label="Закрыть"><svg class="icon"><use href="#icon-x"/></svg></button>
    </div>
    <p style="font-size:12.5px;color:var(--text-secondary);margin:-8px 0 12px">Введите номер заказа из чата с ботом.</p>
    <div style="display:flex;gap:8px;margin-bottom:12px">
      <input id="track-input" placeholder="Номер заказа" style="flex:1;border:1px solid var(--border);border-radius:14px;padding:12px 14px;font-size:14px;outline:none;background:var(--surface);color:var(--text);">
    </div>
    <button class="btn btn-primary btn-block" onclick="trackOrder()">Найти заказ</button>
    <div id="track-result"></div>
  </div>
</div>

<div class="bottom-sheet" id="sheet-contact">
  <div class="sheet-handle-area"><div class="sheet-handle"></div></div>
  <div class="sheet-content">
    <div class="sheet-header">
      <h2>Связаться с нами</h2>
      <button class="sheet-close-btn" onclick="closeSheet()" aria-label="Закрыть"><svg class="icon"><use href="#icon-x"/></svg></button>
    </div>
    <div class="contact-card">
      <div class="avatar big"><svg class="icon"><use href="#icon-user"/></svg></div>
      <div class="contact-name">@Darielune</div>
      <div class="contact-desc">Администратор DollieLand<br>Отвечает по заказам и статусам доставки</div>
    </div>
    <a class="btn btn-primary btn-block" href="https://t.me/Darielune" target="_blank" rel="noopener">Написать DollieLand</a>
    <button class="btn btn-secondary btn-block" onclick="callAdmin()">Позвать администратора</button>
  </div>
</div>

<div class="bottom-sheet" id="sheet-catalog-product">
  <div class="sheet-handle-area"><div class="sheet-handle"></div></div>
  <div class="sheet-content" id="sheet-catalog-product-content"></div>
</div>

<div class="bottom-sheet" id="sheet-catalog-request">
  <div class="sheet-handle-area"><div class="sheet-handle"></div></div>
  <div class="sheet-content">
    <div class="sheet-header">
      <h2>Заявка на куклу</h2>
      <button class="sheet-close-btn" onclick="closeSheet()" aria-label="Закрыть"><svg class="icon"><use href="#icon-x"/></svg></button>
    </div>
    <div id="catalog-request-body"></div>
  </div>
</div>

<div class="bottom-sheet" id="sheet-fortune-result">
  <div class="sheet-handle-area"><div class="sheet-handle"></div></div>
  <div class="sheet-content" id="sheet-fortune-result-content"></div>
</div>

<div class="bottom-sheet" id="sheet-fortune-offer">
  <div class="sheet-handle-area"><div class="sheet-handle"></div></div>
  <div class="sheet-content">
    <div class="sheet-header">
      <h2>Фортуна</h2>
      <button class="sheet-close-btn" onclick="closeSheet()" aria-label="Закрыть"><svg class="icon"><use href="#icon-x"/></svg></button>
    </div>
    <div class="fortune-offer">
      <div class="fortune-offer-art"><svg class="dl-ico" viewBox="0 0 48 48" aria-hidden="true"><use href="#dl-fortune"/></svg></div>
      <h3>Твоя попытка ждёт!</h3>
      <p>Сегодняшнее бесплатное вращение ещё не использовано. Испытай удачу и получи подарок — попытка сгорит в 00:00 МСК.</p>
      <div class="fortune-offer-prizes" id="fortune-offer-prizes"></div>
      <button type="button" class="btn btn-primary btn-block" style="margin-top:14px" onclick="acceptFortuneOffer()"><svg class="icon"><use href="#icon-fortune"/></svg> Крутить</button>
      <button type="button" class="btn btn-tertiary btn-block" onclick="closeSheet()">Позже</button>
    </div>
  </div>
</div>

<div class="bottom-sheet" id="sheet-fortune-rules">
  <div class="sheet-handle-area"><div class="sheet-handle"></div></div>
  <div class="sheet-content">
    <div class="sheet-header">
      <h2>Правила «Фортуны»</h2>
      <button class="sheet-close-btn" onclick="closeSheet()" aria-label="Закрыть"><svg class="icon"><use href="#icon-x"/></svg></button>
    </div>
    <div id="fortune-rules-content"></div>
  </div>
</div>

<div class="toast" id="toast"></div>
<div id="theme-decorations" aria-hidden="true"></div>

<script>
/* =========================================================
   DollieLand — Personal Order Tracking Mini App
   ========================================================= */

const appSession = window.DL_PWA;
const tg = appSession?.tg || (window.Telegram?.WebApp?.initData ? window.Telegram.WebApp : null);
function sessionHeaders() {
  const headers = appSession?.authHeaders?.() || {};
  if (headers.Authorization || headers.authorization || !tg?.initData) return headers;
  return { ...headers, Authorization: 'tma ' + tg.initData };
}
const API_BASE = 'https://dollieland.pythonanywhere.com';
const BOT_USERNAME = 'DollieHelper_bot';

function isTypingField(el) {
  if (!el) return false;
  if (el.tagName === 'TEXTAREA') return true;
  if (el.tagName !== 'INPUT') return false;
  return !['checkbox', 'radio', 'file', 'button', 'submit', 'range', 'color']
    .includes((el.type || '').toLowerCase());
}

/* Превращает относительный путь (/static/...) в абсолютный URL на API_BASE.
   Абсолютные URL, data: и blob: остаются как есть. Это нужно, потому что
   Telegram WebView показывает мини-апп на чужом домене, и относительные
   пути он ищет на этом чужом домене, а не на нашем сервере. */
function assetUrl(u) {
  if (!u) return '';
  const s = String(u).trim();
  if (/^(https?:|data:|blob:)/i.test(s)) return s;
  return API_BASE + (s.startsWith('/') ? '' : '/') + s;
}

/* Нормализует отзыв: приводит пути ко всем фото и аватарке автора к
   абсолютным URL, чтобы картинки корректно грузились в Telegram WebView. */
function normalizeReview(r) {
  return { ...r,
    photos: (Array.isArray(r.photos) ? r.photos : []).map(assetUrl),
    author_avatar_url: r.author_avatar_url ? assetUrl(r.author_avatar_url) : r.author_avatar_url };
}

function getCurrentAppBackground() {
  try {
    return getComputedStyle(document.documentElement)
      .getPropertyValue('--bg')
      .trim() || '#FFF9FB';
  } catch (_) {
    return '#FFF9FB';
  }
}

function syncBrowserThemeColor(color) {
  const safeColor = (color || getCurrentAppBackground() || '#FFF9FB').trim();

  let meta = document.getElementById('dl-theme-color');
  if (!meta) meta = document.querySelector('meta[name="theme-color"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'theme-color';
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', safeColor);

  // iOS PWA: don't create a white status-bar strip.
  let appleMeta = document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]');
  if (!appleMeta) {
    appleMeta = document.createElement('meta');
    appleMeta.name = 'apple-mobile-web-app-status-bar-style';
    document.head.appendChild(appleMeta);
  }
  appleMeta.setAttribute('content', 'black-translucent');

  try {
    document.documentElement.style.backgroundColor = safeColor;
    document.body.style.backgroundColor = safeColor;
  } catch (_) {}
}

function syncTelegramChrome(color) {
  const safeColor = (color || getCurrentAppBackground() || '#FFF9FB').trim();
  syncBrowserThemeColor(safeColor);
  if (!tg) return;
  try { tg.setHeaderColor(safeColor); } catch (_) {}
  try { tg.setBackgroundColor(safeColor); } catch (_) {}
  try {
    if (tg.isVersionAtLeast && tg.isVersionAtLeast('7.10') && tg.setBottomBarColor) tg.setBottomBarColor(safeColor);
  } catch (_) {}
}

syncBrowserThemeColor(getCurrentAppBackground());

if (tg) {
  tg.ready();
  tg.expand();
  syncTelegramChrome(getCurrentAppBackground());
  let lastVh = '';
  let vhRaf = 0;
  const updateViewportHeight = (e) => {
    // Пока клавиатура «едет» или идёт набор текста — ничего не пересчитываем
    if (e && e.isStateStable === false) return;
    if (isTypingField(document.activeElement)) return;
    cancelAnimationFrame(vhRaf);
    vhRaf = requestAnimationFrame(() => {
      const h = Math.round(tg.viewportStableHeight || tg.viewportHeight || window.innerHeight) + 'px';
      if (h === lastVh) return;
      lastVh = h;
      document.documentElement.style.setProperty('--tg-vh', h);
    });
  };
  updateViewportHeight();
  tg.onEvent('viewportChanged', updateViewportHeight);
  document.addEventListener('focusout', () => setTimeout(updateViewportHeight, 350));
}

const user = tg?.initDataUnsafe?.user || appSession?.user;
const userId = user?.id;

if (user?.first_name) {
  document.getElementById('greeting-title').textContent = `Привет, ${user.first_name}`;
  document.getElementById('profile-name').textContent = `${user.first_name}${user.last_name ? ' ' + user.last_name : ''}`;
}
document.getElementById('profile-username').textContent = user?.username ? '@' + user.username : (userId ? 'ID ' + userId : 'DollieLand');

function renderMyTelegramAvatar() {
  const el = document.querySelector('#tab-profile .profile-card .avatar');
  if (!el) return;
  if (user?.photo_url) {
    el.innerHTML = `<img src="${escapeAttr(user.photo_url)}" alt="" decoding="async">`;
    el.classList.remove('letter');
  } else {
    el.innerHTML = `<svg class="icon"><use href="#icon-user"/></svg>`;
  }
}

function syncMyTelegramProfile() {
  if (!userId) return;
  apiPost('/api/me/profile', {}).catch(() => {});
}

function hapticImpact(style) { tg?.HapticFeedback?.impactOccurred(style || 'light'); }
function hapticSelection() { tg?.HapticFeedback?.selectionChanged(); }
function hapticNotification(type) { tg?.HapticFeedback?.notificationOccurred(type || 'success'); }

/* Escaping */
function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str == null ? '' : String(str);
  return div.innerHTML;
}
function escapeAttr(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/* Back button */
let lightboxOpen = false;
let reviewPromptOpen = false;

function syncBackButton() {
  if (!tg) return;
  const anyOpen = !!document.querySelector('#order-page.open, .bottom-sheet.open') || lightboxOpen || reviewPromptOpen || isFortuneScreenOpen();
  if (anyOpen) tg.BackButton.show();
  else tg.BackButton.hide();
}

if (tg) {
  tg.BackButton.onClick(() => {
    hapticImpact('light');
    if (lightboxOpen) { closePhotoLightbox(); return; }
    if (reviewPromptOpen) { dismissReviewPrompt(); return; }
    const openSheetEl = document.querySelector('.bottom-sheet.open');
    if (openSheetEl) { closeSheet(); return; }
    if (isFortuneScreenOpen()) { closeFortune(); return; }
    if (document.querySelector('#order-page.open')) window.closeOrderPage();
  });
  tg.BackButton.hide();
}

/* SPA hardening */
document.addEventListener('click', function(event) {
  const button = event.target.closest('button');
  if (button) {
    if (!button.hasAttribute('type')) button.type = 'button';
  }
}, true);

/* API */
renderMyTelegramAvatar();
setTimeout(syncMyTelegramProfile, 5000);

async function apiFetch(path, params, opts) {
  const { timeoutMs = 12000, retries = 1 } = opts || {};
  const url = new URL(API_BASE + path);
  Object.entries(params || {}).forEach(([k, v]) => { if (v != null) url.searchParams.set(k, v); });
  const headers = {};
  Object.assign(headers, sessionHeaders());

  let lastError;
  for (let attempt = 0; attempt <= retries; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(url.toString(), { headers, signal: controller.signal });
      if (!res.ok) {
        let bodyPreview = '';
        try { bodyPreview = (await res.text()).slice(0, 160); } catch (_) {}
        const err = new Error(`HTTP ${res.status}${bodyPreview ? ' — ' + bodyPreview : ''}`);
        err.status = res.status;
        throw err;
      }
      const result = await res.json();
      clearTimeout(timer);
      return result;
    } catch (err) {
      clearTimeout(timer);
      if (err.status) { lastError = err; break; }
      lastError = err?.name === 'AbortError'
        ? new Error('NETWORK: превышено время ожидания')
        : (err instanceof TypeError ? new Error('NETWORK: ' + (err?.message || 'ошибка сети')) : err);
      if (attempt < retries) await new Promise(r => setTimeout(r, 500 * (attempt + 1)));
    }
  }
  throw lastError;
}

/* Один bootstrap-запрос вместо серии параллельных стартовых запросов. */
let bootStarted = false;
function startBootstrapRequest() {
  if (bootStarted) return;
  bootStarted = true;
  if (!userId) return;
  const orig = apiFetch;
  const MAP = {
    '/api/theme/active':'theme', '/api/me/theme_preference':'theme_preference',
    '/api/user_orders':'orders', '/api/me/loyalty':'loyalty', '/api/banners':'banners',
    '/api/me/notifications':'notifications', '/api/fortune/status':'fortune',
    '/api/me/search_requests':'search_requests', '/api/catalog/new':'new_products'
  };
  const used = new Set(), t0 = Date.now();
  let parts = null;
  window.__dlBoot = (async () => {
    try {
      const d = await orig('/api/me/bootstrap', {}, { timeoutMs: 6500, retries: 0 });
      if (d && d.ok) parts = d.parts;
    } catch (_) {}
  })();
  // Bootstrap нужен лишь на старте. Не держим ответы в памяти всю сессию.
  setTimeout(() => {
    parts = null;
    if (apiFetch === initialFetch) apiFetch = orig;
  }, 20000);
  const initialFetch = async function (path, params, opts) {
    const key = MAP[path];
    if (key && !used.has(key) && Date.now() - t0 < 20000) {
      used.add(key);
      if (key === 'orders') {
        await Promise.race([window.__dlBoot, new Promise(resolve => setTimeout(resolve, 1200))]);
      } else await window.__dlBoot;
      const p = parts && parts[key];
      if (p && p.status === 200 && p.body && p.body.ok) return p.body;
    }
    return orig(path, params, opts);
  };
  apiFetch = initialFetch;
}

async function apiPatch(path, body, timeoutMs = 15000) {
  const headers = { 'Content-Type': 'application/json' };
  Object.assign(headers, sessionHeaders());
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(API_BASE + path, { method: 'PATCH', headers, body: JSON.stringify(body || {}), signal: controller.signal });
    let data = {};
    try { data = await res.json(); } catch (_) {}
    if (!data || typeof data !== 'object' || Array.isArray(data)) data = { ok: false };
    data.__status = res.status;
    return data;
  } finally {
    clearTimeout(timer);
  }
}

async function apiPost(path, body, timeoutMs = 15000) {
  const headers = { 'Content-Type': 'application/json' };
  Object.assign(headers, sessionHeaders());
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(API_BASE + path, { method: 'POST', headers, body: JSON.stringify(body || {}), signal: controller.signal });
    let data = {};
    try { data = await res.json(); } catch (_) {}
    if (!data || typeof data !== 'object' || Array.isArray(data)) data = { ok: false };
    data.__status = res.status;
    return data;
  } finally {
    clearTimeout(timer);
  }
}

function recordMiniAppOpen() {
  if (!userId) return;
  apiPost('/api/me/app-open', {}).catch(() => {});
}


// PWA install analytics: record a real installation when the browser fires
// appinstalled, and also detect launches from an installed standalone PWA.
let pwaInstallAnalyticsSent = false;
function recordPwaInstall(source) {
  if (!userId || pwaInstallAnalyticsSent) return;
  pwaInstallAnalyticsSent = true;
  apiPost('/api/me/app-install', { source: source || 'unknown' }).catch(() => {
    pwaInstallAnalyticsSent = false;
  });
}

try {
  window.addEventListener('appinstalled', () => recordPwaInstall('appinstalled'));
} catch (_) {}

try {
  const standalone = window.matchMedia && window.matchMedia('(display-mode: standalone)').matches;
  const iosStandalone = !!window.navigator.standalone;
  if (standalone || iosStandalone) recordPwaInstall('standalone_launch');
} catch (_) {}

/* ============ CONSENT GATE ============ */
const FALLBACK_OFFER_URL = 'https://docs.google.com/document/d/1AuHJ898JzEKRsuzQhkD5sBqr5gRmdYLvZN_tHh851Q8/edit?usp=sharing';
const FALLBACK_TERMS_URL = 'https://docs.google.com/document/d/1xDdL8iRPNybAFcqC9Yz_XWwCxSXUEMEATAXhqKMAf-0/edit?usp=sharing';
const FALLBACK_PRIVACY_URL = 'https://docs.google.com/document/d/1uk9z4xzC4BPT6ZTQG5AbdiAa-fFXPV9k_h3VFbx0cf0/edit?usp=sharing';

let consentDocUrls = { offer: FALLBACK_OFFER_URL, terms: FALLBACK_TERMS_URL, privacy: FALLBACK_PRIVACY_URL };
let consentAccepted = false;

function setConsentLinks(offerUrl, termsUrl, privacyUrl) {
  consentDocUrls = {
    offer: offerUrl || FALLBACK_OFFER_URL,
    terms: termsUrl || FALLBACK_TERMS_URL,
    privacy: privacyUrl || FALLBACK_PRIVACY_URL,
  };
  const offerEl = document.getElementById('consent-link-offer');
  const termsEl = document.getElementById('consent-link-terms');
  const privacyEl = document.getElementById('consent-link-privacy');
  if (offerEl) offerEl.href = consentDocUrls.offer;
  if (termsEl) termsEl.href = consentDocUrls.terms;
  if (privacyEl) privacyEl.href = consentDocUrls.privacy;
}

async function checkConsent() {
  if (!userId) return true;
  try {
    const data = await apiFetch('/api/me/consent', {}, {timeoutMs: 6500, retries: 0});
    if (!data?.ok || typeof data.accepted !== 'boolean') throw new Error('consent');
    setConsentLinks(data.offer_url, data.terms_url, data.privacy_url);
    consentAccepted = data.accepted;
    return consentAccepted;
  } catch (_) {
    consentAccepted = false;
    return null;
  }
}

async function retryConsent(button) {
  if (button.disabled) return;
  button.disabled = true;
  button.textContent = 'Проверяем…';
  try {
    const accepted = await checkConsent();
    if (accepted) {
      hideConsentGate();
      continueBootstrapAfterConsent();
    } else showConsentGate(accepted === null);
  } finally {
    button.disabled = false;
    button.textContent = 'Повторить проверку';
  }
}

function showConsentGate(failed = false) {
  document.getElementById('consent-retry').hidden = !failed;
  document.getElementById('consent-documents').hidden = failed;
  document.getElementById('consent-gate').classList.add('open');
}
function hideConsentGate() {
  document.getElementById('consent-gate')?.classList.remove('open');
}

function openConsentDocsSheet() {
  const list = document.getElementById('consent-docs-list');
  const status = document.getElementById('consent-docs-status');
  if (list) {
    list.innerHTML = `
      <a class="consent-link" href="${escapeAttr(consentDocUrls.offer)}" target="_blank" rel="noopener">
        <svg class="icon"><use href="#icon-help-circle"/></svg>
        <span class="link-label">Публичная оферта</span>
        <svg class="icon chev"><use href="#icon-chevron-right"/></svg>
      </a>
      <a class="consent-link" href="${escapeAttr(consentDocUrls.terms)}" target="_blank" rel="noopener">
        <svg class="icon"><use href="#icon-layers"/></svg>
        <span class="link-label">Условия пользования</span>
        <svg class="icon chev"><use href="#icon-chevron-right"/></svg>
      </a>
      <a class="consent-link" href="${escapeAttr(consentDocUrls.privacy)}" target="_blank" rel="noopener">
        <svg class="icon"><use href="#icon-lock"/></svg>
        <span class="link-label">Политика конфиденциальности</span>
        <svg class="icon chev"><use href="#icon-chevron-right"/></svg>
      </a>`;
  }
  if (status) status.textContent = consentAccepted ? 'Вы приняли условия использования DollieLand.' : '';
  openSheet('consent-docs');
}

let consentSubmitInFlight = false;
async function acceptConsent() {
  if (consentSubmitInFlight) return;
  consentSubmitInFlight = true;
  const btn = document.getElementById('consent-accept-btn');
  if (btn) { btn.disabled = true; btn.textContent = 'Секунду…'; }
  try {
    const res = await apiPost('/api/me/consent', {});
    if (res?.ok && res.accepted === true) {
      hapticNotification('success');
      consentAccepted = true;
      hideConsentGate();
      continueBootstrapAfterConsent();
    } else {
      showToast('Не удалось сохранить согласие. Попробуйте ещё раз.');
      if (btn) { btn.disabled = false; btn.textContent = 'Принимаю условия'; }
    }
  } catch (e) {
    showToast('Нет соединения. Попробуйте ещё раз.');
    if (btn) { btn.disabled = false; btn.textContent = 'Принимаю условия'; }
  } finally {
    consentSubmitInFlight = false;
  }
}

/* Utilities */
function pluralize(n, one, few, many) {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if ([2,3,4].includes(m10) && ![12,13,14].includes(m100)) return few;
  return many;
}
function stripAutoDetectLinks(root) {
  if (!root) return;
  const anchors = root.querySelectorAll('a[x-apple-data-detectors], a[href^="tel:"], a[href^="mailto:"], a[href^="date:"], a[href^="address:"]');
  anchors.forEach(a => {
    const parent = a.parentNode;
    if (!parent) return;
    parent.replaceChild(document.createTextNode(a.textContent), a);
  });
}
function stripAfterInsert(root) {
  requestAnimationFrame(() => stripAutoDetectLinks(root));
}

function watchAutoDetectLinks() {
  const observer = new MutationObserver(mutations => {
    mutations.forEach(m => m.addedNodes.forEach(node => {
      if (node.nodeType === 1) {
        if (node.tagName === 'A' && (
          node.hasAttribute('x-apple-data-detectors') ||
          node.hasAttribute('x-apple-data-detectors-type') ||
          /^(tel|mailto|date|address):/.test(node.getAttribute('href') || '')
        )) {
          const parent = node.parentNode;
          if (parent) parent.replaceChild(document.createTextNode(node.textContent), node);
        } else stripAutoDetectLinks(node);
      }
    }));
  });
  observer.observe(document.body, { childList: true, subtree: true });
}

/* Tab / Sheet management */
function switchTab(name) {
  if (isTypingField(document.activeElement)) document.activeElement.blur();
  closeSheet();
  const screen = document.getElementById('tab-' + name);
  if (!screen) return;
  document.querySelectorAll('.tab-screen').forEach(s => s.classList.toggle('active', s === screen));
  document.querySelectorAll('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.tab === name));
  window.scrollTo({top: 0, left: 0, behavior: 'instant'});
  hapticSelection();
  if (name === 'reviews') loadReviews(false, { silentIfSame: true });
  if (name === 'orders' && (!ordersLoaded || Date.now() - lastOrdersSync > 30000)) loadOrders(false);
  if (name === 'catalog') loadCatalog(false);
  if (name === 'fortune') { renderFortune(); loadFortuneStatus(); }
  if (name === 'search') { if (!searchCurrent && !searchFormType) renderSearchHome(); else if (searchCurrent) renderSearchDetail(); }
  syncBackButton();
}

function comingSoon(label) { showToast(`${label} — совсем скоро`); }

let currentOpenSheetId = null;

function openSheet(id) {
  const sheetEl = document.getElementById('sheet-' + id);
  if (!sheetEl) return;
  if (currentOpenSheetId === id) return;
  if (currentOpenSheetId === 'review') resetReviewPhotos();
  document.querySelectorAll('.bottom-sheet.open').forEach(s => {
    s.classList.remove('open');
    resetSheetGeometry(s);
  });
  sheetEl.classList.add('open', 'expanded');
  sheetEl.scrollTop = 0;
  currentOpenSheetId = id;
  document.getElementById('sheet-overlay').classList.add('open');
  hapticImpact('light');
  syncBackButton();
}

function resetSheetGeometry(sheetEl) {
  sheetEl.classList.remove('expanded', 'dragging');
  sheetEl.style.maxHeight = '';
  sheetEl.style.transform = '';
}

function closeSheet() {
  if (currentOpenSheetId === 'review') resetReviewPhotos();
  document.querySelectorAll('.bottom-sheet.open').forEach(s => {
    s.classList.remove('open');
    resetSheetGeometry(s);
  });
  document.getElementById('sheet-overlay').classList.remove('open');
  currentOpenSheetId = null;
  syncBackButton();
}

function setupSheetDrag(sheetEl) {
  const handleArea = sheetEl.querySelector('.sheet-handle-area');
  if (!handleArea) return;
  let dragging = false, startY = 0, startHeight = 0, movedEnough = false;

  function maxHeightPx(expanded) {
    const vh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--tg-vh')) || window.innerHeight;
    const safeT = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--safe-t')) || 0;
    return expanded ? (vh - safeT - 14) : vh * 0.92;
  }
  function start(clientY) { dragging = true; movedEnough = false; startY = clientY; startHeight = sheetEl.getBoundingClientRect().height; sheetEl.classList.add('dragging'); }
  function move(clientY) {
    if (!dragging) return;
    const delta = startY - clientY;
    if (Math.abs(delta) > 4) movedEnough = true;
    const maxExp = maxHeightPx(true);
    if (delta < 0) {
      const pull = Math.min(140, -delta);
      sheetEl.style.transform = `translateY(${pull}px)`;
      sheetEl.style.maxHeight = startHeight + 'px';
    } else {
      sheetEl.style.transform = '';
      sheetEl.style.maxHeight = Math.min(maxExp, startHeight + delta) + 'px';
    }
  }
  function end(clientY) {
    if (!dragging) return;
    dragging = false;
    sheetEl.classList.remove('dragging');
    const delta = startY - clientY;
    const translateActive = !!sheetEl.style.transform;
    sheetEl.style.transform = '';
    if (!movedEnough) { sheetEl.style.maxHeight = ''; return; }
    if (translateActive && -delta > 90) { sheetEl.style.maxHeight = ''; closeSheet(); return; }
    sheetEl.style.maxHeight = '';
  }
  handleArea.addEventListener('touchstart', e => start(e.touches[0].clientY), { passive: true });
  handleArea.addEventListener('touchmove', e => move(e.touches[0].clientY), { passive: true });
  handleArea.addEventListener('touchend', e => end(e.changedTouches[0].clientY));
  handleArea.addEventListener('touchcancel', () => { dragging = false; sheetEl.classList.remove('dragging'); sheetEl.style.transform = ''; sheetEl.style.maxHeight = ''; });
}
document.querySelectorAll('.bottom-sheet').forEach(s => setupSheetDrag(s));

/* Orders */
const STATUS_STEPS = [
  { label: 'Заказ оформлен' },
  { label: 'Магазин отправил товар на склад в США' },
  { label: 'Отправлен из США' },
  { label: 'В пути в Россию' },
  { label: 'Таможенное оформление' },
  { label: 'Посылка прибыла на наш склад в Москве' },
  { label: 'На пути клиенту' },
  { label: 'Доставлено' }
];

function matchStep(status) {
  const raw = (status || '').trim();
  const exact = STATUS_STEPS.findIndex(s => s.label === raw);
  if (exact !== -1) return exact;
  const s = raw.toLowerCase();
  for (let i = STATUS_STEPS.length - 1; i >= 0; i--) {
    if (s.includes(STATUS_STEPS[i].label.toLowerCase())) return i;
  }
  return 0;
}
function progressPercent(step) { return Math.round((step / (STATUS_STEPS.length - 1)) * 100); }

let ordersCache = [];

const ORDERS_SORT_OPTIONS = [
  { key: 'newest', label: 'Сначала новые', icon: 'arrow-down' },
  { key: 'oldest', label: 'Сначала старые', icon: 'arrow-up' },
  { key: 'completed', label: 'Завершённые', icon: 'check' },
  { key: 'active', label: 'Активные', icon: 'truck' },
];
let ordersSort = 'newest';

function orderMillis(order) {
  for (const raw of [order.created_at, order.created_date]) {
    if (!raw) continue;
    const ru = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(String(raw).trim());
    if (ru) {
      const [, d, m, y] = ru.map(Number);
      const date = new Date(y, m - 1, d);
      if (date.getMonth() === m - 1 && date.getDate() === d) return date.getTime();
    } else {
      const ts = Date.parse(raw);
      if (Number.isFinite(ts)) return ts;
    }
  }
  return null;
}

function sortedOrders() {
  const list = [...ordersCache];
  const lastStep = STATUS_STEPS.length - 1;
  const times = new Map(list.map(o => [o, orderMillis(o)]));
  list.sort((a, b) => {
    if (ordersSort === 'completed' || ordersSort === 'active') {
      const diff = Number(matchStep(a.status) === lastStep) - Number(matchStep(b.status) === lastStep);
      if (diff) return ordersSort === 'active' ? diff : -diff;
    }
    const ta = times.get(a), tb = times.get(b);
    if (ta == null || tb == null) return Number(ta == null) - Number(tb == null);
    return ordersSort === 'oldest' ? ta - tb : tb - ta;
  });
  return list;
}

function updateOrdersSortLabel() {
  const label = document.getElementById('orders-sort-label');
  if (!label) return;
  const opt = ORDERS_SORT_OPTIONS.find(o => o.key === ordersSort);
  label.textContent = opt ? opt.label.replace('Сначала ', '') : 'Новые';
}

function openOrdersSortSheet() {
  const list = document.getElementById('orders-sort-list');
  if (!list) return;
  list.innerHTML = ORDERS_SORT_OPTIONS.map(opt => `
    <button class="review-sort-option ${opt.key === ordersSort ? 'selected' : ''}" onclick="selectOrdersSort('${escapeAttr(opt.key)}')">
      <span class="sort-icon"><svg class="icon"><use href="#icon-${escapeAttr(opt.icon)}"/></svg></span>
      <span>${escapeHtml(opt.label)}</span>
      <span class="check">${opt.key === ordersSort ? '<svg class="icon"><use href="#icon-check"/></svg>' : ''}</span>
    </button>`).join('');
  openSheet('orders-sort');
}

function selectOrdersSort(key) {
  ordersSort = key;
  updateOrdersSortLabel();
  closeSheet();
  hapticSelection();
  renderOrdersList();
}

function orderTitle(order) { return escapeHtml(order.title || `Заказ №${order.id}`); }

function orderCardHTML(order) {
  const step = matchStep(order.status);
  return `
    <button class="order-card" onclick="openOrderDetail('${escapeAttr(String(order.id))}')">
      <div class="order-card-top">
        <div class="order-thumb"><svg class="icon" data-seasonal-icon="package"><use href="#icon-package"/></svg></div>
        <div class="order-info">
          <div class="order-title">${orderTitle(order)}</div>
          <div class="order-id">№ ${escapeHtml(String(order.id))}</div>
        </div>
        <svg class="icon order-chevron"><use href="#icon-chevron-right"/></svg>
      </div>
      <div class="order-status-line">
        <svg class="icon" data-seasonal-icon="truck"><use href="#icon-truck"/></svg>
        ${escapeHtml(STATUS_STEPS[step].label)}
      </div>
      <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${progressPercent(step)}%"></div></div>
      ${order.delivery_date ? `<div class="order-meta">Ориентировочно: ${escapeHtml(order.delivery_date)}</div>` : ''}
    </button>`;
}

function orderDetailHTML(order) {
  const step = matchStep(order.status);
  const timeline = STATUS_STEPS.map((s, i) => {
    const state = i < step ? 'done' : (i === step ? 'current' : '');
    const showCreated = i === 0 && order.created_date;
    return `
      <div class="timeline-step ${state}">
        <div class="timeline-dot">${i <= step ? `<svg class="icon"><use href="#icon-check"/></svg>` : ''}</div>
        <div class="timeline-body">
          <div class="timeline-label">${escapeHtml(s.label)}</div>
          ${showCreated ? `<div class="timeline-date">${escapeHtml(order.created_date)}</div>` : ''}
        </div>
      </div>`;
  }).join('');

  return `
    <div class="sheet-header">
      <h2>${orderTitle(order)}</h2>
      <button class="sheet-close-btn" onclick="closeSheet()" aria-label="Закрыть"><svg class="icon"><use href="#icon-x"/></svg></button>
    </div>
    <div class="order-id" style="margin-bottom:2px">№ ${escapeHtml(String(order.id))}</div>
    <div class="timeline">${timeline}</div>
    ${order.delivery_date ? `<div class="info-row"><svg class="icon"><use href="#icon-map-pin"/></svg>Ориентировочная дата: <b>&nbsp;${escapeHtml(order.delivery_date)}</b></div>` : ''}
    ${order.status ? `<div class="info-row"><svg class="icon"><use href="#icon-help-circle"/></svg>Статус в системе: <b>&nbsp;${escapeHtml(order.status)}</b></div>` : ''}
    <button class="btn btn-secondary btn-block" onclick="closeSheet(); openSheet('contact');">Вопрос по заказу</button>
  `;
}

function openOrderDetail(id) {
  const order = ordersCache.find(o => String(o.id) === String(id));
  if (!order) return;
  const content = document.getElementById('sheet-order-content');
  content.innerHTML = orderDetailHTML(order);
  stripAfterInsert(content);
  openSheet('order');
}

function skeletonOrdersHTML(count) {
  let html = '';
  for (let i = 0; i < count; i++) {
    html += `
      <div class="skeleton-card">
        <div class="skeleton-row"><div class="skeleton-thumb"></div>
          <div style="flex:1"><div class="skeleton-line w-40"></div><div class="skeleton-line w-70"></div></div>
        </div>
        <div class="skeleton-bar"></div>
      </div>`;
  }
  return html;
}

function ordersEmptyHTML() {
  return `
    <div class="empty-state">
      <svg class="empty-illustration" viewBox="0 0 120 120">
        <circle cx="60" cy="48" r="28" fill="#FCE5ED"/>
        <circle cx="60" cy="48" r="28" fill="none" stroke="#F2B3C7" stroke-width="2"/>
        <path d="M48 44h24M48 54h16" stroke="#E78EAD" stroke-width="3" stroke-linecap="round"/>
        <path d="M30 98c6-17 19-27 30-27s24 10 30 27" stroke="#F2B3C7" stroke-width="3" fill="none" stroke-linecap="round"/>
      </svg>
      <h3>Пока нет заказов</h3>
      <p>Когда появится новый заказ, он автоматически появится здесь.</p>
      <button class="btn btn-tertiary" onclick="openSheet('track')">У меня есть номер заказа</button>
    </div>`;
}

function ordersErrorHTML(errorDetail) {
  const friendly = !errorDetail ? '' :
    /HTTP 40[13]/.test(errorDetail) ? 'Сеанс истёк. Откройте приложение заново через бота или войдите на сайт.' :
    (errorDetail.includes('NETWORK') ? 'Похоже, пропало соединение.' :
     errorDetail.includes('HTTP 5') ? 'Сервер временно недоступен.' : '');
  return `
    <div class="empty-state">
      <h3>Не удалось загрузить заказы</h3>
      <p>${friendly || 'Проверьте соединение и попробуйте ещё раз.'}</p>
      <button class="btn btn-primary" onclick="loadOrders(true)">Повторить</button>
    </div>`;
}

function renderOrdersList() {
  const ordersList = document.getElementById('orders-list');
  const summaryText = document.getElementById('orders-summary-text');
  if (!ordersList) return;
  if (!ordersCache.length) {
    ordersList.innerHTML = ordersEmptyHTML();
    if (summaryText) summaryText.textContent = 'Нет активных заказов';
    updateProfileStats();
    return;
  }
  const lastStepIndex = STATUS_STEPS.length - 1;
  const activeCount = ordersCache.filter(o => matchStep(o.status) < lastStepIndex).length;
  if (summaryText) {
    summaryText.textContent = activeCount > 0
      ? `${activeCount} ${pluralize(activeCount, 'активный заказ', 'активных заказа', 'активных заказов')}`
      : `Все заказы получены (${ordersCache.length})`;
  }
  ordersList.innerHTML = sortedOrders().map(orderCardHTML).join('');
  stripAfterInsert(ordersList);
  applySeasonalIcons();
  updateProfileStats();
}

let ordersLoadInflight = false;
let ordersLoaded = false, lastOrdersSync = 0, refreshOrdersAgain = false;

async function loadOrders(isManualRefresh) {
  if (ordersLoadInflight) {
    if (isManualRefresh) refreshOrdersAgain = true;
    return;
  }
  ordersLoadInflight = true;
  const ordersList = document.getElementById('orders-list');
  const refreshBtn = document.getElementById('refresh-btn');

  if (!userId) {
    ordersList.innerHTML = `<div class="empty-state"><h3>Откройте приложение из Telegram</h3></div>`;
    ordersLoadInflight = false;
    return;
  }

  if (isManualRefresh) {
    refreshBtn?.classList.add('spinning');
    refreshBtn?.setAttribute('disabled', '');
  }
  if (!ordersLoaded && !ordersCache.length) ordersList.innerHTML = skeletonOrdersHTML(2);

  try {
    const data = await apiFetch('/api/user_orders', {}, { timeoutMs: 12000, retries: 1 });
    if (!data || data.ok === false || !Array.isArray(data.orders)) {
      throw new Error(data?.error || 'Сервер вернул некорректный список заказов');
    }
    const nextOrders = data.orders.filter(o => o && o.id != null).map(o => ({
      ...o, id: String(o.id), status: String(o.status || ''), title: String(o.title || '')
    }));
    const changed = JSON.stringify(nextOrders) !== JSON.stringify(ordersCache);
    const detail = document.querySelector('#order-page.open');
    const openId = detail?.dataset.orderId;
    const previous = openId && ordersCache.find(o => String(o.id) === openId);
    ordersCache = nextOrders;
    if (changed || !ordersLoaded) renderOrdersList();
    if (changed && openId) {
      const current = nextOrders.find(o => o.id === openId);
      if (!current) {
        if (lightboxOpen) closePhotoLightbox();
        closeOrderPage();
      } else if (JSON.stringify(previous) !== JSON.stringify(current)) {
        openOrderDetail(openId, true);
      }
    }
    ordersLoaded = true;
    lastOrdersSync = Date.now();
    setTimeout(() => checkReviewPrompt(), isManualRefresh ? 0 : 250);
  } catch (e) {
    console.error('DollieLand: не удалось загрузить заказы —', e);
    if (e?.status === 401 || e?.status === 403) {
      ordersCache = [];
      ordersLoaded = false;
      if (document.querySelector('#order-page.open')) {
        if (lightboxOpen) closePhotoLightbox();
        closeOrderPage();
      }
      renderOrdersList();
    }
    if (!ordersLoaded || !ordersCache.length) {
      ordersLoaded = false;
      ordersList.innerHTML = ordersErrorHTML(e?.message);
    }
    else showToast('Не удалось обновить заказы');
  } finally {
    refreshBtn?.classList.remove('spinning');
    refreshBtn?.removeAttribute('disabled');
    ordersLoadInflight = false;
    if (refreshOrdersAgain) {
      refreshOrdersAgain = false;
      loadOrders(true);
    }
  }
}

function updateProfileStats() {
  const activeEl = document.getElementById('stat-active');
  const totalEl = document.getElementById('stat-total');
  if (!activeEl || !totalEl) return;
  const lastStepIndex = STATUS_STEPS.length - 1;
  totalEl.textContent = ordersCache.length;
  activeEl.textContent = ordersCache.filter(o => matchStep(o.status) < lastStepIndex).length;

  const firstOrderEl = document.getElementById('profile-first-order');
  if (firstOrderEl) {
    const dates = ordersCache
      .map(o => ({ raw: String(o.created_date || o.created_at || ''), ts: orderMillis(o) }))
      .filter(v => Number.isFinite(v.ts));
    if (dates.length) {
      dates.sort((a, b) => a.ts - b.ts);
      const raw = dates[0].raw;
      const formatted = raw.includes('.') && !raw.includes('T') ? raw : formatReviewDate(raw);
      const span = firstOrderEl.querySelector('span');
      if (span) span.textContent = `Первый заказ · ${formatted}`;
      firstOrderEl.style.display = 'flex';
    } else {
      firstOrderEl.style.display = 'none';
    }
  }
}

/* Theme */
let themeConfig = { theme: null };
let themeMode = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';

const CSS_VAR_MAP = {
  background: '--bg',
  surface: '--surface',
  elevated_surface: '--surface-soft',
  text: '--text',
  secondary_text: '--text-secondary',
  border: '--border',
  primary: '--pink-accent',
  accent: '--pink-accent',
  secondary: '--pink',
  pink: '--pink',
  pink_soft: '--pink-soft',
};

function activeThemeSlug() { return (themeConfig.theme && themeConfig.theme.slug) || 'standard'; }

function applySeasonalIcons() {
  document.querySelectorAll('[data-seasonal-icon]').forEach(svg => {
    const use = svg.querySelector('use');
    if (!use) return;
    const base = svg.dataset.seasonalIcon;
    const slug = activeThemeSlug();
    const themedId = '#icon-' + base + '-' + slug;
    use.setAttribute('href', (slug !== 'standard' && document.getElementById(themedId.slice(1))) ? themedId : '#icon-' + base);
  });
}

function applyTheme() {
  const mode = (themeMode === 'dark') ? 'dark' : 'light';
  const colors = (themeConfig.theme && themeConfig.theme['colors_' + mode]) || null;
  const root = document.documentElement;
  root.dataset.theme = mode;
  root.dataset.seasonalTheme = activeThemeSlug();
  if (colors) {
    Object.entries(CSS_VAR_MAP).forEach(([field, cssVar]) => {
      if (colors[field]) root.style.setProperty(cssVar, colors[field]);
    });
    if (colors.accent) root.style.setProperty('--pink-accent', colors.accent);
  }
  const appliedBackground = colors?.background || getCurrentAppBackground();
  syncTelegramChrome(appliedBackground);
  renderThemeOptionsList();
  renderSeasonalBanner();
  renderThemeDecorations();
  applySeasonalIcons();
  if (loyaltyRewards) renderDollieRewards();
  if (loyaltyTxCache.length) renderHistoryList();
}

let themeRevision = 0;
async function loadThemeConfig() {
  const revision = themeRevision;
  try {
    const [activeRes, prefRes] = await Promise.all([
      apiFetch('/api/theme/active', {}, { timeoutMs: 8000, retries: 1 }),
      userId ? apiFetch('/api/me/theme_preference', {}, { timeoutMs: 8000, retries: 1 }) : Promise.resolve(null),
    ]);
    if (activeRes?.ok) themeConfig = { theme: activeRes.theme };
    if (revision === themeRevision && prefRes?.ok && (prefRes.mode === 'light' || prefRes.mode === 'dark')) themeMode = prefRes.mode;
  } catch (e) {
    console.error('DollieLand: не удалось загрузить конфиг темы —', e);
  }
  applyTheme();
}

function renderThemeOptionsList() {
  const container = document.getElementById('theme-options-list');
  if (!container) return;
  const opts = [
    { key: 'light', icon: 'sun', title: 'Светлая', desc: 'Всегда светлое оформление' },
    { key: 'dark', icon: 'moon', title: 'Тёмная', desc: 'Всегда тёмное оформление' },
  ];
  container.innerHTML = opts.map(opt => `
    <button class="theme-option-row ${themeMode === opt.key ? 'selected' : ''}" onclick="selectThemeMode('${escapeAttr(opt.key)}')">
      <svg class="icon"><use href="#icon-${escapeAttr(opt.icon)}"/></svg>
      <div class="label-wrap">
        <div class="title">${escapeHtml(opt.title)}</div>
        <div class="desc">${escapeHtml(opt.desc)}</div>
      </div>
      <div class="check-dot">${themeMode === opt.key ? '<svg class="icon"><use href="#icon-check"/></svg>' : ''}</div>
    </button>
  `).join('');
}

async function selectThemeMode(mode) {
  if (mode === themeMode) return;
  hapticSelection();
  themeRevision++;
  themeMode = mode;
  applyTheme();
  if (!userId) return;
  try { await apiPost('/api/me/theme_preference', { mode }); } catch (e) {}
}

function renderSeasonalBanner() {
  const slot = document.getElementById('seasonal-banner-slot');
  if (!slot) return;
  const active = themeConfig.theme;
  const texts = (active && active.texts) || {};
  if (!active || active.slug === 'standard' || (!texts.banner_title && !texts.banner_subtitle)) {
    slot.innerHTML = '';
    return;
  }
  slot.innerHTML = `
    <div class="seasonal-banner">
      <div class="seasonal-banner-eyebrow">${escapeHtml(active.name || 'DollieLand')}</div>
      ${texts.banner_title ? `<div class="seasonal-banner-title">${escapeHtml(texts.banner_title)}</div>` : ''}
      ${texts.banner_subtitle ? `<div class="seasonal-banner-subtitle">${escapeHtml(texts.banner_subtitle)}</div>` : ''}
    </div>`;
}

const DECORATION_RENDERERS = {
  autumn_leaves: () => {
    const colors = ['#C97A3D', '#B8563A', '#D9A441', '#8B4A2B'];
    return Array.from({length: 14}, (_, i) => {
      const left = Math.round(Math.random() * 100), delay = (Math.random() * 8).toFixed(1);
      const duration = (11 + Math.random() * 7).toFixed(1);
      const size = 10 + Math.round(Math.random() * 8);
      return `<div class="deco-item" style="left:${left}%;top:-6%;animation:deco-fall ${duration}s linear ${delay}s infinite;">
        <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${colors[i % colors.length]}" stroke="none"><path d="M12 2c5 4 8 9 8 13a8 8 0 1 1-16 0c0-4 3-9 8-13z"/></svg>
      </div>`;
    }).join('');
  },
  winter_sparkle: () => {
    const snowflakes = Array.from({length: 12}, () => {
      const left = Math.round(Math.random() * 100), delay = (Math.random() * 8).toFixed(1);
      const duration = (13 + Math.random() * 9).toFixed(1);
      const size = 8 + Math.round(Math.random() * 14);
      return `<div class="deco-item" style="left:${left}%;top:-8%;animation:deco-fall ${duration}s linear ${delay}s infinite;">
        <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round"><path d="M12 2v20M3.5 6.5l17 11M20.5 6.5l-17 11"/></svg></div>`;
    }).join('');
    return snowflakes;
  },
  petals: () => Array.from({length: 12}, (_, i) => {
    const left = Math.round(Math.random() * 100), delay = (Math.random() * 7).toFixed(1), duration = (13 + Math.random() * 8).toFixed(1);
    const colors = ['#D98CAE', '#E8B8CE', '#F2D6E4', '#C9829A'];
    return `<div class="deco-item" style="left:${left}%;top:-6%;animation:deco-fall ${duration}s linear ${delay}s infinite, deco-sway 4s ease-in-out infinite;"><svg width="12" height="12" viewBox="0 0 24 24" fill="${colors[i % colors.length]}" stroke="none"><path d="M12 2c3 3 3 7 0 10-3-3-3-7 0-10zM12 12c3 3 3 7 0 10-3-3-3-7 0-10zM2 12c3-3 7-3 10 0-3 3-7 3-10 0zM12 12c3-3 7-3 10 0-3 3-7 3-10 0z"/></svg></div>`;
  }).join(''),
  sun_rays: () => `<svg class="deco-item" style="top:-80px;right:-80px;width:300px;height:300px;opacity:0.22;" viewBox="0 0 100 100"><circle cx="50" cy="50" r="30" fill="var(--pink-accent)"/><path d="M50 5v90M5 50h90M18 18l64 64M82 18L18 82" stroke="var(--pink-accent)" stroke-width="1.5" opacity="0.4"/></svg>`,

  spiderweb_bats: () => {
    const custom = (themeConfig.theme && themeConfig.theme.custom_decorations) || {};
    const asset = (key, fallback) => (custom[key] && custom[key].enabled && custom[key].image_url) ? custom[key].image_url : fallback;
    const batSrc = asset('bat', assetUrl('/static/theme_decor/halloween_bat.png'));
    const pumpkinSrc = asset('pumpkin', assetUrl('/static/theme_decor/halloween_pumpkin.png'));

    // Мышь находится справа от надписи Halloween at DollieLand.
    // Она может немного выходить за рамку баннера, чтобы композиция выглядела живее.
    const bat = `<div class="halloween-bat" aria-hidden="true"><img src="${escapeAttr(batSrc)}" alt="" decoding="async"></div>`;

    // Одна небольшая тыква — внутри карточки Dollie Club, строго в пределах её рамки.
    // Никакого «тыквенного дождя» больше нет.
    const pumpkin = `<div class="halloween-pumpkin" aria-hidden="true"><img src="${escapeAttr(pumpkinSrc)}" alt="" decoding="async"></div>`;

    const moon = `<div class="halloween-moon" aria-hidden="true"><svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="28" fill="#FFF7E8"/><circle cx="51" cy="31" r="28" fill="#11100F"/></svg></div>`;
    const stars = Array.from({length: 10}, (_, i) => {
      const left = 5 + Math.round(Math.random() * 90), top = 4 + Math.round(Math.random() * 38), delay = (Math.random() * 3).toFixed(1);
      const size = 5 + Math.round(Math.random() * 5);
      return `<div class="halloween-star" style="left:${left}%;top:${top}%;animation-delay:${delay}s"><svg width="${size}" height="${size}" viewBox="0 0 24 24"><path d="M12 2l2.1 7.9L22 12l-7.9 2.1L12 22l-2.1-7.9L2 12l7.9-2.1z"/></svg></div>`;
    }).join('');
    return bat + pumpkin + moon + stars;
  },

  ornaments_lights: () => Array.from({length: 10}, () => `<div class="deco-item"><svg width="7" height="7" viewBox="0 0 24 24" fill="#D9B86A"><circle cx="12" cy="12" r="9"/></svg></div>`).join(''),
  hearts: () => Array.from({length: 8}, () => `<div class="deco-item"><svg width="14" height="14" viewBox="0 0 24 24" fill="var(--pink-accent)"><path d="M12 20.5c-.3 0-.6-.1-.8-.3C7.6 17.3 3 13.6 3 9.3 3 6.4 5.2 4 8 4c1.7 0 3.2.9 4 2.3C12.8 4.9 14.3 4 16 4c2.8 0 5 2.4 5 5.3 0 4.3-4.6 8-8.2 10.9-.2.2-.5.3-.8.3z"/></svg></div>`).join(''),
};
function renderThemeDecorations() {
  const container = document.getElementById('theme-decorations');
  if (!container) return;
  const preset = (themeConfig.theme && themeConfig.theme.decoration_preset) || 'none';
  const renderer = DECORATION_RENDERERS[preset];
  const base = renderer ? renderer() : '';
  const custom = (themeConfig.theme && themeConfig.theme.custom_decorations) || {};
  const ownsHalloweenElement = (key) => preset === 'spiderweb_bats' && (key === 'pumpkin' || key === 'bat');
  const customHtml = Object.entries(custom).filter(([key, item]) => item && item.enabled && item.image_url && !ownsHalloweenElement(key)).map(([key, item]) => {
    const size = Math.max(20, Number(item.size || 120));
    const x = Number(item.x ?? 50);
    const y = Number(item.y ?? 50);
    const opacity = Math.max(0, Math.min(100, Number(item.opacity ?? 100))) / 100;
    const rotation = Number(item.rotation || 0);
    return `<div class="custom-theme-deco-wrap" data-custom-element="${escapeAttr(key)}" style="--deco-size:${size}px;--deco-x:${x}%;--deco-y:${y}%;--deco-rotation:${rotation}deg;opacity:${opacity};">` +
      `<img class="custom-theme-deco" src="${escapeAttr(item.image_url)}" alt="" aria-hidden="true" loading="eager" decoding="async" onerror="this.style.display='none'">` +
      `</div>`;
  }).join('');
  container.innerHTML = base + customHtml;

  // Переносим единственную Halloween-тыкву внутрь карточки Dollie Club,
  // чтобы она всегда оставалась в пределах её рамки.
  if (preset === 'spiderweb_bats') {
    const pumpkin = container.querySelector('.halloween-pumpkin');
    const pumpkinSlot = document.getElementById('halloween-dollie-pumpkin-slot');
    if (pumpkin && pumpkinSlot) pumpkinSlot.appendChild(pumpkin);

    const bat = container.querySelector('.halloween-bat');
    const seasonalBanner = document.querySelector('.seasonal-banner');
    if (bat && seasonalBanner) seasonalBanner.appendChild(bat);
  }
}

/* Banners */
let bannersCache = [];
let bannerScrollTimeout = null;

async function loadBanners() {
  const section = document.getElementById('banner-section');
  if (!section) return;
  try {
    const data = await apiFetch('/api/banners', {}, { timeoutMs: 8000, retries: 1 });
    if (!data.ok) throw new Error('bad response');
    bannersCache = (data.banners || []).map(b => ({ ...b, image_url: assetUrl(b.image_url) }));
    renderBanners();
  } catch (e) { section.hidden = true; }
}

function renderBanners() {
  const section = document.getElementById('banner-section');
  const row = document.getElementById('banner-row');
  const dotsWrap = document.getElementById('banner-dots');
  if (!section || !row || !dotsWrap) return;
  section.hidden = false;
  if (!bannersCache.length) {
    row.innerHTML = `<div class="banner-placeholder">Скоро здесь появятся новости DollieLand</div>`;
    dotsWrap.hidden = true;
    return;
  }
  row.innerHTML = bannersCache.map((b, i) => bannerCardHTML(b, i)).join('');
  if (bannersCache.length > 1) {
    dotsWrap.hidden = false;
    dotsWrap.innerHTML = bannersCache.map((_, i) => `<span class="banner-dot ${i === 0 ? 'active' : ''}"></span>`).join('');
    row.addEventListener('scroll', onBannerScroll, { passive: true });
  } else dotsWrap.hidden = true;
}

function bannerCardHTML(banner, idx) {
  const title = escapeHtml(banner.title || '');
  const subtitle = escapeHtml(banner.subtitle || '');
  const btnText = escapeHtml(banner.button_text || 'Смотреть');
  const hasLink = !!banner.link;
  const imgUrl = escapeAttr(banner.image_url || '');
  const imageHTML = banner.image_url
    ? `<div class="banner-image-wrap"><img src="${imgUrl}" alt="" loading="lazy" decoding="async" onload="this.classList.add('loaded')" onerror="handleBannerImgError(this, ${idx})"></div>`
    : '';
  return `
    <div class="banner-card" ${hasLink ? `onclick="openBannerLink(${idx})"` : ''}>
      <div class="banner-card-text">
        <div>
          <span class="banner-eyebrow">DollieLand</span>
          <div class="banner-title">${title}</div>
          ${subtitle ? `<div class="banner-subtitle">${subtitle}</div>` : ''}
        </div>
        ${hasLink ? `<span class="banner-cta">${btnText} <svg class="icon"><use href="#icon-chevron-right"/></svg></span>` : ''}
      </div>
      ${imageHTML}
    </div>`;
}

function handleBannerImgError(imgEl, idx) {
  const attempts = Number(imgEl.dataset.retry || 0);
  const baseSrc = bannersCache[idx]?.image_url;
  if (attempts < 2 && baseSrc) {
    imgEl.dataset.retry = String(attempts + 1);
    setTimeout(() => { imgEl.src = baseSrc + (baseSrc.includes('?') ? '&' : '?') + '_retry=' + Date.now(); }, 700 * (attempts + 1));
  }
}

function openBannerLink(idx) {
  const banner = bannersCache[idx];
  if (!banner?.link) return;
  hapticImpact('light');
  if (tg && /^https:\/\/t\.me\//.test(banner.link)) tg.openTelegramLink(banner.link);
  else window.open(banner.link, '_blank');
}

function onBannerScroll(e) {
  clearTimeout(bannerScrollTimeout);
  bannerScrollTimeout = setTimeout(() => {
    const row = e.target;
    const first = row.firstElementChild;
    if (!first) return;
    const cardWidth = first.offsetWidth + 12;
    const idx = Math.max(0, Math.min(bannersCache.length - 1, Math.round(row.scrollLeft / cardWidth)));
    document.querySelectorAll('.banner-dot').forEach((d, i) => d.classList.toggle('active', i === idx));
  }, 80);
}

/* Loyalty */
let loyaltyBalance = null;
let loyaltyRewards = null;
let loyaltyHistoryOffset = 0;
let loyaltyHistoryTotal = 0;
let loyaltyHistoryLoading = false;
let loyaltyTxCache = [];
let dollieRecentCache = [];
let dollieHistoryLoadedOnce = false;
let dollieFilter = 'all';
let firstOrderCompleted = false;
const PAGE_SIZE = 20;
const FILTER_GROUPS = {
  earn: ['first_order', 'repeat_order', 'referral_inviter', 'referral_friend', 'review_reward', 'manual_add', 'refund', 'promotion', 'order_reward'],
  spend: ['spend', 'manual_remove', 'expired'],
};
const RU_MONTHS_GEN = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];

function formatTxDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  return isNaN(d.getTime()) ? '' : `${d.getDate()} ${RU_MONTHS_GEN[d.getMonth()]}`;
}
function formatFullDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  return isNaN(d.getTime()) ? '' : `${d.getDate()} ${RU_MONTHS_GEN[d.getMonth()]} ${d.getFullYear()}`;
}
const numberAnimations = new WeakMap();
function animateNumber(el, to) {
  if (!el) return;
  if (numberAnimations.has(el)) cancelAnimationFrame(numberAnimations.get(el));
  numberAnimations.delete(el);
  const from = parseInt(el.textContent, 10);
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || isNaN(from) || from === to) { el.textContent = to; return; }
  const duration = 500, start = performance.now();
  function step(now) {
    const p = Math.min((now - start) / duration, 1);
    el.textContent = Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3)));
    if (p < 1 && el.isConnected) numberAnimations.set(el, requestAnimationFrame(step));
    else { numberAnimations.delete(el); el.textContent = to; }
  }
  numberAnimations.set(el, requestAnimationFrame(step));
}

let loyaltyRevision = 0;
async function loadLoyalty() {
  if (!userId || !consentAccepted) return;
  const revision = ++loyaltyRevision;
  try {
    const data = await apiFetch('/api/me/loyalty', {}, { timeoutMs: 10000, retries: 1 });
    if (revision === loyaltyRevision && data?.ok && Number.isFinite(data.balance)) {
      loyaltyBalance = data.balance;
      loyaltyRewards = data.rewards || {};
      firstOrderCompleted = !!data.first_order_completed;
      updateLoyaltyBalanceUI();
      renderDollieRewards();
    }
  } catch (e) {}
}

function updateLoyaltyBalanceUI() {
  ++loyaltyRevision;
  const balance = loyaltyBalance ?? 0;
  animateNumber(document.getElementById('dollie-balance-home'), balance);
  animateNumber(document.getElementById('dollie-balance-profile'), balance);
  animateNumber(document.getElementById('dollie-hero-balance'), balance);
  const rubText = `≈ ${balance} ₽ скидки`;
  ['dollie-value-home', 'dollie-value-profile', 'dollie-hero-rub'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = rubText;
  });
  const historyBalanceEl = document.getElementById('dollie-history-balance');
  if (historyBalanceEl) historyBalanceEl.textContent = `${balance} Dollies`;
}

const REWARD_DEFS = [
  { key: 'order', icon: 'package', title: 'Первый заказ', subtitle: 'Получите бонус за первую покупку', completed: () => firstOrderCompleted, amountHTML: (r) => `+${r.first_order_bonus}`, action: () => { closeSheet(); showToast('Напишите «Заказать куклу» в чате с ботом'); } },
  { key: 'repeat', icon: 'refresh', title: 'Повторная покупка', subtitle: (r) => `Каждые ${r.repeat_tier_step_rub || 5000} ₽ → +${r.repeat_tier_bonus || 25} Dollies`, amountHTML: (r) => `+${r.repeat_tier_bonus}/шаг`, action: () => { closeSheet(); showToast('Напишите «Заказать куклу» в чате с ботом'); } },
  { key: 'referral', icon: 'user-plus', title: 'Пригласить друга', subtitle: (r) => `Друг получит +${r.referral_friend_bonus}`, amountHTML: (r) => `+${r.referral_inviter_bonus}`, action: () => openReferralSheet() },
  { key: 'review', icon: 'star', title: 'Оставить отзыв', subtitle: 'Расскажите о полученном заказе', amountHTML: (r) => `+${r.review_bonus}`, action: () => openReviewSheet() },
];

function renderDollieRewards() {
  const container = document.getElementById('dollie-rewards-list');
  if (!container || !loyaltyRewards) return;
  container.innerHTML = REWARD_DEFS.map(def => {
    const isDone = def.completed && def.completed();
    const subtitle = typeof def.subtitle === 'function' ? def.subtitle(loyaltyRewards) : def.subtitle;
    const amountHTML = isDone ? '' : (def.amountHTML ? def.amountHTML(loyaltyRewards) : '');
    return `
      <button class="reward-row ${isDone ? 'reward-row-done' : ''}" onclick="dollieRewardAction('${escapeAttr(def.key)}')">
        <div class="reward-icon ${isDone ? 'reward-icon-done' : ''}">
          <svg class="icon"><use href="${isDone ? '#icon-check' : '#icon-' + escapeAttr(def.icon)}"/></svg>
        </div>
        <div class="reward-main">
          <div class="reward-title">${escapeHtml(def.title)}</div>
          <div class="reward-subtitle">${isDone ? 'Получено' : escapeHtml(subtitle)}</div>
        </div>
        ${amountHTML ? `<div class="reward-amount">${escapeHtml(amountHTML)}</div>` : ''}
      </button>`;
  }).join('');
}

function dollieRewardAction(key) {
  hapticSelection();
  const def = REWARD_DEFS.find(d => d.key === key);
  if (def) def.action();
}

function openDolliesSheet() {
  openSheet('dollies');
  switchDolliePage('overview');
  loadDollieRecent();
}

function switchDolliePage(page) {
  document.getElementById('dollie-page-overview').classList.toggle('active', page === 'overview');
  document.getElementById('dollie-page-history').classList.toggle('active', page === 'history');
  hapticSelection();
  if (page === 'history' && !dollieHistoryLoadedOnce) {
    dollieHistoryLoadedOnce = true;
    loadLoyaltyHistory(true);
  }
}

function setDollieFilter(filter) {
  dollieFilter = filter;
  document.querySelectorAll('.dollie-filter-pill').forEach(p => p.classList.toggle('active', p.dataset.filter === filter));
  renderHistoryList();
  hapticSelection();
}

function filteredTxCache() {
  if (dollieFilter === 'all') return loyaltyTxCache;
  const group = FILTER_GROUPS[dollieFilter] || [];
  return loyaltyTxCache.filter(tx => group.includes(tx.type));
}

function dollieHistorySkeletonHTML(count) {
  let html = '';
  for (let i = 0; i < (count || 3); i++) {
    html += `<div class="tx-row" style="border-bottom:1px solid var(--border)">
      <div class="skeleton-thumb" style="width:38px;height:38px;border-radius:999px;"></div>
      <div style="flex:1"><div class="skeleton-line w-40"></div><div class="skeleton-line w-70"></div></div>
    </div>`;
  }
  return html;
}
function dollieHistoryEmptyHTML() {
  const balance = loyaltyBalance ?? 0;
  if (balance === 0) return `<div class="empty-state"><h3>0 Dollies</h3><p>Здесь будут появляться твои Dollies после завершённых заказов.</p></div>`;
  return `<div class="empty-state"><h3>Пока нет операций</h3></div>`;
}
function dollieHistoryErrorHTML() {
  return `<div class="empty-state"><h3>Не удалось загрузить историю</h3><button class="btn btn-primary" onclick="loadLoyaltyHistory(true)">Повторить</button></div>`;
}

function txMeta(tx) {
  const isPositive = tx.amount > 0;
  const orderPart = tx.order_id ? `Заказ №${escapeHtml(tx.order_id)}` : null;
  let title, subtitle, icon;
  switch (tx.type) {
    case 'first_order': title = 'Начисление за первый заказ'; subtitle = orderPart || 'Первый заказ'; icon = 'heart'; break;
    case 'repeat_order': title = 'Начисление за заказ'; subtitle = orderPart || 'Повторная покупка'; icon = 'heart'; break;
    case 'referral_inviter': title = 'Начисление за приглашение'; subtitle = 'Друг совершил покупку'; icon = 'user-plus'; break;
    case 'referral_friend': title = 'Начисление по реферальной программе'; subtitle = 'Бонус за покупку по приглашению'; icon = 'user-plus'; break;
    case 'review_reward': title = 'Начисление за отзыв'; subtitle = orderPart || 'Спасибо за отзыв!'; icon = 'star'; break;
    case 'manual_add': title = 'Начисление'; subtitle = escapeHtml(tx.description || ''); icon = 'heart'; break;
    case 'refund': title = 'Возврат Dollies'; subtitle = orderPart || 'Возврат'; icon = 'heart'; break;
    case 'promotion': title = 'Начисление за акцию'; subtitle = escapeHtml(tx.description || ''); icon = 'gift'; break;
    case 'order_reward': title = 'Бонус за заказ'; subtitle = orderPart || escapeHtml(tx.description || ''); icon = 'package'; break;
    case 'spend': title = orderPart ? `Использование · ${orderPart}` : 'Использование Dollies'; subtitle = 'Скидка на заказ'; icon = 'minus'; break;
    case 'manual_remove': title = 'Списание'; subtitle = escapeHtml(tx.description || ''); icon = 'minus'; break;
    case 'expired': title = 'Dollies сгорели'; subtitle = 'Начислены слишком давно и не были использованы'; icon = 'alert-circle'; break;
    default: title = isPositive ? 'Начисление' : 'Списание'; subtitle = escapeHtml(tx.description || ''); icon = isPositive ? 'heart' : 'minus';
  }
  return { title, subtitle, icon, isPositive };
}

function txRowHTML(tx, idx, source) {
  const meta = txMeta(tx);
  const sign = tx.amount > 0 ? '+' : '';
  return `
    <button class="tx-row" onclick="openTxDetail(${idx}, '${escapeAttr(source || 'history')}')">
      <div class="tx-icon ${meta.isPositive ? 'pos' : 'neg'}"><svg class="icon"><use href="#icon-${escapeAttr(meta.icon)}"/></svg></div>
      <div class="tx-main"><div class="tx-title">${meta.title}</div><div class="tx-subtitle">${meta.subtitle}</div></div>
      <div class="tx-side"><div class="tx-amount ${meta.isPositive ? 'pos' : 'neg'}">${sign}${Number(tx.amount) || 0}</div><div class="tx-date">${formatTxDate(tx.created_at)}</div></div>
    </button>`;
}

async function loadDollieRecent() {
  const container = document.getElementById('dollie-recent-content');
  if (!container) return;
  container.innerHTML = dollieHistorySkeletonHTML(3);
  try {
    const data = await apiFetch('/api/me/loyalty/history', { limit: 3, offset: 0 }, { timeoutMs: 10000, retries: 1 });
    if (!data.ok) throw new Error('bad response');
    dollieRecentCache = data.transactions || [];
    container.innerHTML = dollieRecentCache.length
      ? dollieRecentCache.map((tx, i) => txRowHTML(tx, i, 'recent')).join('')
      : dollieHistoryEmptyHTML();
    stripAfterInsert(container);
  } catch (e) {
    container.innerHTML = `<p style="text-align:center;padding:14px 0;color:var(--text-secondary);font-size:12.5px;">Не удалось загрузить операции</p>`;
  }
}

function renderHistoryList() {
  const container = document.getElementById('dollies-history-content');
  if (!container) return;
  const list = filteredTxCache();
  container.innerHTML = list.length
    ? list.map(tx => txRowHTML(tx, loyaltyTxCache.indexOf(tx), 'history')).join('')
    : dollieHistoryEmptyHTML();
  if (loyaltyHistoryOffset < loyaltyHistoryTotal) {
    container.insertAdjacentHTML('beforeend', `<button class="btn btn-secondary btn-block tx-load-more" onclick="loadLoyaltyHistory(false)">Показать ещё</button>`);
  }
  stripAfterInsert(container);
}

async function loadLoyaltyHistory(reset) {
  if (loyaltyHistoryLoading) return;
  const container = document.getElementById('dollies-history-content');
  if (reset) {
    loyaltyHistoryOffset = 0; loyaltyHistoryTotal = 0; loyaltyTxCache = [];
    if (container) container.innerHTML = dollieHistorySkeletonHTML(4);
  }
  loyaltyHistoryLoading = true;
  try {
    const data = await apiFetch('/api/me/loyalty/history', { limit: PAGE_SIZE, offset: loyaltyHistoryOffset }, { timeoutMs: 10000, retries: 1 });
    if (!data.ok) throw new Error('bad response');
    const txs = data.transactions || [];
    loyaltyHistoryTotal = data.total || 0;
    loyaltyHistoryOffset += txs.length;
    loyaltyTxCache = loyaltyTxCache.concat(txs);
    renderHistoryList();
  } catch (e) {
    if (reset && container) container.innerHTML = dollieHistoryErrorHTML();
    else showToast('Не удалось загрузить ещё операции');
  } finally { loyaltyHistoryLoading = false; }
}

function openTxDetail(idx, source) {
  const cache = source === 'recent' ? dollieRecentCache : loyaltyTxCache;
  const tx = cache[idx];
  if (!tx) return;
  const meta = txMeta(tx);
  const sign = tx.amount > 0 ? '+' : '';
  const content = document.getElementById('sheet-tx-detail-content');
  content.innerHTML = `
    <div class="sheet-header">
      <h2>Операция</h2>
      <button class="sheet-close-btn" onclick="closeSheet()" aria-label="Закрыть"><svg class="icon"><use href="#icon-x"/></svg></button>
    </div>
    <div class="tx-detail-amount">
      <div class="num ${meta.isPositive ? 'pos' : 'neg'}">${sign}${Number(tx.amount) || 0} Dollies</div>
      <div class="sub">${meta.title} · ${meta.subtitle}</div>
    </div>
    <div class="info-row"><svg class="icon"><use href="#icon-clock"/></svg>Дата: <b>&nbsp;${formatFullDate(tx.created_at)}</b></div>
    ${tx.order_id ? `<div class="info-row"><svg class="icon"><use href="#icon-package"/></svg>Заказ: <b>&nbsp;№${escapeHtml(tx.order_id)}</b></div>` : ''}
    <div class="info-row"><svg class="icon"><use href="#icon-heart"/></svg>Баланс после: <b>&nbsp;${Number(tx.balance_after) || 0} Dollies</b></div>
  `;
  stripAfterInsert(content);
  openSheet('tx-detail');
}

/* Notifications */
const NOTIF_ICON = { order_status: 'truck', dollies: 'heart', referral_joined: 'user-plus', catalog_request: 'shop', fortune: 'fortune', search_request: 'search', catalog_waitlist: 'bell' };
function notifIcon(type) { return NOTIF_ICON[type] || 'bell'; }
function formatNotifTime(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '';
  const now = new Date();
  const timeStr = d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  if (d.toDateString() === now.toDateString()) return `Сегодня, ${timeStr}`;
  return `${d.getDate()} ${RU_MONTHS_GEN[d.getMonth()]}, ${timeStr}`;
}
function notificationsEmptyHTML() {
  return `<div class="empty-state"><h3>Пока нет уведомлений</h3><p>Здесь будут появляться изменения статусов, начисления Dollies и другие события.</p></div>`;
}
function notificationRowHTML(n) {
  return `
    <div class="notification-premium-card ${n.read ? '' : 'unread'}">
      ${n.read ? '' : '<span class="notification-premium-unread"></span>'}
      <div class="notification-premium-icon">
        <svg class="icon"><use href="#icon-${escapeAttr(notifIcon(n.type))}"/></svg>
      </div>
      <div style="flex:1;min-width:0;padding-right:8px;">
        <div class="notification-premium-title">${escapeHtml(n.title || '')}</div>
        <div class="notification-premium-body">${escapeHtml(n.body || '')}</div>
        <div class="notification-premium-time">${formatNotifTime(n.created_at)}</div>
      </div>
    </div>`;
}
async function openNotificationsSheet() {
  openSheet('notifications');
  await loadNotifications(true);
}
let notificationsRevision = 0;
async function loadNotifications(markRead) {
  const revision = ++notificationsRevision;
  const dot = document.getElementById('notif-dot');
  const content = document.getElementById('notifications-content');
  if (!userId) { if (content) content.innerHTML = notificationsEmptyHTML(); return; }
  try {
    const data = await apiFetch('/api/me/notifications', { limit: 30 }, { timeoutMs: 10000, retries: 1 });
    if (revision !== notificationsRevision || !data?.ok || !Array.isArray(data.notifications)) return;
    const items = data.notifications.filter(Boolean);
    if (dot) dot.hidden = !(data.unread_count > 0);
    if (content) {
      content.innerHTML = items.length ? items.map(notificationRowHTML).join('') : notificationsEmptyHTML();
      stripAfterInsert(content);
    }
    if ((markRead || currentOpenSheetId === 'notifications') && data.unread_count > 0) {
      const result = await apiPost('/api/me/notifications/read', {});
      if (revision === notificationsRevision && result?.ok && dot) dot.hidden = true;
    }
  } catch (e) {}
}

/* Referral */
let referralData = null;
function referralLink(code) { return `https://t.me/${BOT_USERNAME}?start=ref_${encodeURIComponent(code)}`; }
async function openReferralSheet() {
  openSheet('referral');
  const statsContainer = document.getElementById('referral-stats-content');
  statsContainer.innerHTML = dollieHistorySkeletonHTML(1);
  if (!userId) return;
  try {
    const data = await apiFetch('/api/me/referral', {}, { timeoutMs: 10000, retries: 1 });
    if (!data.ok) throw new Error('bad response');
    referralData = data;
    document.getElementById('referral-hero-subtitle').textContent =
      `Получайте ${data.inviter_bonus} Dollies, а ваш друг — ${data.friend_bonus} Dollies за его первую покупку.`;
    if (data.invited_count > 0) {
      statsContainer.innerHTML = `
        <div class="referral-stats-row">
          <div class="referral-stat-box"><div class="num">${Number(data.invited_count) || 0}</div><div class="label">Приглашено</div></div>
          <div class="referral-stat-box"><div class="num">${Number(data.purchased_count) || 0}</div><div class="label">Первая покупка</div></div>
          <div class="referral-stat-box"><div class="num">+${Number(data.earned_dollies) || 0}</div><div class="label">Получено</div></div>
        </div>`;
    } else {
      statsContainer.innerHTML = `<div class="empty-state" style="padding-top:6px;"><h3>Пока нет приглашений</h3><p>Поделитесь DollieLand с другом и получите +${Number(data.inviter_bonus) || 0} Dollies после его первой покупки.</p></div>`;
    }
  } catch (e) {}
}
function shareReferralLink(event) {
  event?.preventDefault?.();
  event?.stopPropagation?.();
  if (!referralData) { showToast('Загрузка…'); return false; }
  hapticImpact('light');
  const link = referralLink(referralData.referral_code);
  const text = 'Загляни в DollieLand и получи ' + referralData.friend_bonus + ' Dollies за первый заказ ♡';
  const shareUrl = 'https://t.me/share/url?url=' + encodeURIComponent(link) + '&text=' + encodeURIComponent(text);
  if (tg?.openTelegramLink) tg.openTelegramLink(shareUrl);
  else window.open(shareUrl, '_blank');
  return false;
}

async function copyReferralLink(event) {
  event?.preventDefault?.();
  event?.stopPropagation?.();
  if (!referralData) { showToast('Загрузка…'); return false; }
  const link = referralLink(referralData.referral_code);
  try {
    if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(link);
    else {
      const ta=document.createElement('textarea'); ta.value=link; ta.style.position='fixed'; ta.style.opacity='0';
      document.body.appendChild(ta); ta.focus(); ta.select(); document.execCommand('copy'); ta.remove();
    }
    hapticSelection();
    showToast('Ссылка скопирована');
  } catch (_) { showToast('Не удалось скопировать ссылку'); }
  return false;
}

/* ============ Reviews ============ */
let reviewableOrdersCache = [];
let selectedReviewOrderId = null;
let selectedReviewRating = 0;
let selectedReviewPhotoFiles = [];
let reviewSort = 'newest';
let reviewListCache = [];
let myReviewsCache = [];
let reviewsLoadedOnce = false;
let reviewsRenderFingerprint = '';
let reviewPromptOrder = null;
let reviewSubmitInFlight = false;
let lastReviewsStats = null;
let lastReviewsHasMore = false;
const REVIEW_MAX_PHOTOS = 8;
const REVIEW_MAX_TEXT = 5000;
const REVIEW_DRAFT_PREFIX = 'dollieland_review_draft_';

const REVIEW_SORT_OPTIONS = [
  { key: 'newest', label: 'Сначала новые', icon: 'arrow-down' },
  { key: 'oldest', label: 'Сначала старые', icon: 'arrow-up' },
  { key: 'positive', label: 'Положительные', icon: 'thumbs-up' },
  { key: 'negative', label: 'Отрицательные', icon: 'thumbs-down' },
];
function reviewSortLabel(k) { return REVIEW_SORT_OPTIONS.find(x => x.key === k)?.label || 'Сначала новые'; }

function reviewSkeletonHTML(count = 3) {
  return Array.from({length: count}, () => `
    <div class="review-skeleton">
      <div style="display:flex;gap:10px;align-items:center;margin-bottom:13px">
        <div class="skeleton-thumb" style="width:36px;height:36px;border-radius:50%"></div>
        <div style="flex:1"><div class="sk-line w35"></div><div class="sk-line w55"></div></div>
      </div>
      <div class="sk-line w55"></div><div class="sk-line w90"></div><div class="sk-line w90"></div>
    </div>`).join('');
}

function starsHTML(rating) {
  const n = Math.round(Number(rating) || 0);
  return `<div class="review-rating" aria-label="${n} из 5">${
    [1,2,3,4,5].map(i => `<svg class="icon ${i > n ? 'off' : ''}"><use href="#icon-star"/></svg>`).join('')
  }</div>`;
}

function formatReviewDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '';
  return d.toLocaleDateString('ru-RU', {day:'numeric', month:'long', year:'numeric'});
}

function publicReviewName(review) {
  if (review.is_anonymous) return 'Аноним';
  const name = (review.display_name || '').trim();
  if (name && !/аноним/i.test(name) && !/^покупатель$/i.test(name)) return name;
  const uname = (review.username || '').trim().replace(/^@/, '');
  if (uname) return uname;
  return 'Покупатель';
}
function publicReviewUsername(review) {
  if (review.is_anonymous) return '';
  const name = (review.display_name || '').trim();
  if (/аноним/i.test(name)) return '';
  const uname = (review.username || '').trim();
  if (!uname) return '';
  const unameBare = uname.replace(/^@/, '');
  if (name && name === unameBare) return '';
  return uname;
}

function initialFromName(name) {
  const s = String(name || '').trim();
  if (!s) return 'D';
  const first = s.replace(/^@/, '').charAt(0);
  return first ? first.toUpperCase() : 'D';
}

function reviewAuthorAvatarHTML(review) {
  const name = publicReviewName(review);
  const letter = initialFromName(name);
  const avatar = (!review.is_anonymous && review.author_profile_available && review.author_avatar_url)
    ? `<img src="${escapeAttr(review.author_avatar_url)}" alt="" loading="lazy" decoding="async" onerror="this.remove()">`
    : '';
  return `<div class="review-avatar ${avatar ? '' : 'letter'}">${avatar || escapeHtml(letter)}</div>`;
}

function reviewAuthorBlockHTML(review) {
  const name = publicReviewName(review);
  const uname = publicReviewUsername(review);
  const canOpen = !review.is_anonymous && review.author_profile_available && review.author_user_id;
  const chevron = canOpen
    ? `<svg class="icon review-author-chevron"><use href="#icon-chevron-right"/></svg>`
    : '';
  const inner = `
    ${reviewAuthorAvatarHTML(review)}
    <div class="review-author">
      <div class="review-author-name-row">
        <div class="review-author-name">${escapeHtml(name)}</div>
        ${(!review.is_anonymous && uname) ? `<div class="review-author-user-inline">${escapeHtml(uname)}</div>` : ''}
      </div>
      ${canOpen ? `<span class="review-profile-link"><span>Перейти в профиль</span>${chevron}</span>` : ''}
    </div>
  `;
  if (canOpen) {
    return `<button type="button" class="review-author-hit" onclick="openUserProfile('${escapeAttr(String(review.author_user_id))}'); return false;" aria-label="Открыть профиль">${inner}</button>`;
  }
  return `<div class="review-author-hit is-static">${inner}</div>`;
}

function reviewPhotoGridHTML(review, source) {
  const photos = Array.isArray(review.photos) ? review.photos : [];
  if (!photos.length) return '';
  const shown = photos.slice(0, 3);
  const src = source || 'reviews';
  return `<div class="review-photos">
    ${shown.map((url, i) => `
      <button type="button" class="review-photo-thumb" onclick="openPhotoLightbox('${escapeAttr(src)}', ${Number(review.id) || 0}, ${i})">
        <img src="${escapeAttr(url)}" alt="" loading="eager" fetchpriority="high" decoding="async" onerror="this.onerror=null;this.src=this.src+(this.src.includes('?')?'&':'?')+'dl_retry=1'">
        ${i === 2 && photos.length > 3 ? `<span class="review-photo-more">+${photos.length - 3}</span>` : ''}
      </button>`).join('')}
  </div>`;
}

function reviewCardHTML(review) {
  const rawText = String(review?.text || '');
  const long = rawText.length > 260;
  const text = escapeHtml(rawText);
  const rid = Number(review?.id) || 0;

  return `
    <article class="review-card" data-review-id="${rid}">
      <div class="review-card-head">
        ${reviewAuthorBlockHTML(review)}
        <div class="review-date">${formatReviewDate(review.created_at)}</div>
      </div>
      ${starsHTML(review.rating)}
      ${text ? `
        <div class="review-text ${long ? 'clamped' : ''}" id="review-text-${rid}">${text}</div>
        ${long ? `
          <button type="button" class="review-read-more" id="review-read-more-${rid}" data-review-toggle="${rid}" aria-expanded="false">
            Читать полностью
          </button>` : ''}
      ` : ''}
      ${reviewPhotoGridHTML(review, 'reviews')}
      <div class="review-order-meta">${review.order_title ? escapeHtml(review.order_title) + ' · ' : ''}Заказ №${escapeHtml(String(review.order_id || ''))}</div>
    </article>`;
}

window.toggleReviewText = function(reviewId) {
  const id = String(reviewId);
  const textEl = document.getElementById('review-text-' + id);
  const btn = document.getElementById('review-read-more-' + id);

  if (!textEl || !btn) {
    console.warn('DollieLand: не найден элемент отзыва', id);
    return;
  }

  const isExpanded = textEl.classList.contains('expanded');

  if (isExpanded) {
    textEl.classList.remove('expanded');
    textEl.classList.add('clamped');
    btn.textContent = 'Читать полностью';
    btn.setAttribute('aria-expanded', 'false');
  } else {
    textEl.classList.remove('clamped');
    textEl.classList.add('expanded');
    btn.textContent = 'Свернуть';
    btn.setAttribute('aria-expanded', 'true');
  }

  try { hapticSelection(); } catch (_) {}
};

function initReviewTextToggle() {
  if (window.__reviewTextToggleInitialized) return;
  window.__reviewTextToggleInitialized = true;

  document.addEventListener('click', function(event) {
    const btn = event.target.closest('[data-review-toggle]');
    if (!btn) return;
    if (btn.hasAttribute('onclick')) return;

    event.preventDefault();
    const reviewId = btn.getAttribute('data-review-toggle');
    if (!reviewId) return;
    window.toggleReviewText(reviewId);
  });
}

function renderReviewsStats(stats) {
  const total = Number(stats?.total_reviews || 0);
  const avg = Number(stats?.average_rating || 0);
  const counts = [5,4,3,2,1].map(n => Number(stats?.['count_' + n] || 0));
  const max = Math.max(1, ...counts);
  return `
    <div class="reviews-stat-card">
      <div class="reviews-rating-head">
        <div>
          <div class="reviews-average">${avg ? avg.toFixed(1) : '—'}</div>
          <div class="reviews-stars">${[1,2,3,4,5].map(() => `<svg class="icon"><use href="#icon-star"/></svg>`).join('')}</div>
          <div class="reviews-total">${total ? `На основе ${total} ${pluralize(total, 'отзыва', 'отзывов', 'отзывов')}` : 'Пока нет опубликованных отзывов'}</div>
        </div>
        <div class="rating-bars">
          ${[5,4,3,2,1].map((n, idx) => `
            <div class="rating-bar-row">
              <span>${n} ★</span>
              <div class="rating-track"><div class="rating-fill" style="width:${Math.round((counts[idx] / max) * 100)}%"></div></div>
              <span>${counts[idx]}</span>
            </div>`).join('')}
        </div>
      </div>
    </div>`;
}

function collectAllReviewPhotos() {
  const result = [];
  reviewListCache.forEach(review => {
    const photos = Array.isArray(review.photos) ? review.photos : [];
    photos.forEach(url => result.push({ url, reviewId: review.id }));
  });
  return result;
}

function renderAllPhotosGallery() {
  const allPhotos = collectAllReviewPhotos();
  if (!allPhotos.length) return '';
  return `
    <div class="reviews-photos-block">
      <div class="reviews-photos-head">
        <div class="reviews-photos-title">
          <svg class="icon"><use href="#icon-image"/></svg>
          Фото покупателей
        </div>
        <button class="reviews-photos-all-btn" onclick="openPhotoLightbox('allPhotos', 0, 0)">
          Все фото (${allPhotos.length})
          <svg class="icon"><use href="#icon-chevron-right"/></svg>
        </button>
      </div>
      <div class="reviews-photos-grid">
        ${allPhotos.map((p, i) => `
          <button class="reviews-photo-cell" onclick="openPhotoLightbox('allPhotos', 0, ${i})">
            <img src="${escapeAttr(p.url)}" alt="" loading="lazy" decoding="async" onerror="this.onerror=null;this.src=this.src+(this.src.includes('?')?'&':'?')+'dl_retry=1'">
          </button>`).join('')}
      </div>
    </div>`;
}

function sortReviewsClientSide(list, sortKey) {
  const arr = [...list];
  if (sortKey === 'newest') {
    arr.sort((a, b) => String(b.created_at || '').localeCompare(String(a.created_at || '')));
  } else if (sortKey === 'oldest') {
    arr.sort((a, b) => String(a.created_at || '').localeCompare(String(b.created_at || '')));
  } else if (sortKey === 'positive') {
    arr.sort((a, b) => {
      const d = Number(b.rating || 0) - Number(a.rating || 0);
      if (d !== 0) return d;
      return String(b.created_at || '').localeCompare(String(a.created_at || ''));
    });
  } else if (sortKey === 'negative') {
    arr.sort((a, b) => {
      const d = Number(a.rating || 0) - Number(b.rating || 0);
      if (d !== 0) return d;
      return String(b.created_at || '').localeCompare(String(a.created_at || ''));
    });
  }
  return arr;
}

function renderReviewsPage(data) {
  const content = document.getElementById('reviews-content');
  if (!content) return;
  const stats = data?.stats || lastReviewsStats || { total_reviews: 0 };
  const canWrite = reviewableOrdersCache.length > 0;

  reviewListCache = sortReviewsClientSide(reviewListCache, reviewSort);

  let html = renderReviewsStats(stats);
  html += renderAllPhotosGallery();
  if (canWrite) {
    html += `
      <button class="review-cta" onclick="openReviewSheet()">
        <span class="review-cta-icon"><svg class="icon"><use href="#icon-star"/></svg></span>
        <span class="review-cta-main">
          <span class="review-cta-title">Оставить отзыв</span>
          <span class="review-cta-sub">${reviewableOrdersCache.length === 1 ? 'Есть заказ, который можно оценить' : `Доступно заказов: ${reviewableOrdersCache.length}`}</span>
        </span>
        <svg class="icon" style="color:var(--text-secondary)"><use href="#icon-chevron-right"/></svg>
      </button>`;
  } else if (Number(stats.total_reviews) === 0) {
    html += `<div class="empty-state">
      <h3>Пока здесь тихо</h3>
      <p>Здесь появятся отзывы покупателей после первых заказов.</p>
      <button class="btn btn-secondary" onclick="switchTab('orders')">Мои заказы</button>
    </div>`;
  }
  if (reviewListCache.length) {
    html += `<div class="reviews-toolbar">
      <div class="reviews-toolbar-title">Все отзывы</div>
      <button class="pill-btn review-sort-btn" onclick="openReviewSortSheet()">
        <svg class="icon"><use href="#icon-${escapeAttr(REVIEW_SORT_OPTIONS.find(o => o.key === reviewSort)?.icon || 'sort')}"/></svg>
        ${escapeHtml(reviewSortLabel(reviewSort))}
      </button>
    </div>`;
    html += reviewListCache.map(reviewCardHTML).join('');
    if (data?.has_more) html += `<button class="btn btn-secondary btn-block" onclick="loadMoreReviews()">Показать ещё</button>`;
  } else if (Number(stats.total_reviews) > 0) {
    html += `<div class="empty-state"><h3>Ничего не найдено</h3><p>Попробуйте изменить сортировку.</p></div>`;
  }
  content.innerHTML = html;
  stripAfterInsert(content);
}

function computeReviewsFingerprint(publicData, mine, eligible) {
  const pub = (publicData?.reviews || []).map(r =>
    `${r.id}:${r.updated_at || r.created_at || ''}:${(r.photos || []).length}:${r.author_profile_available ? 1 : 0}`
  ).join('|');
  const own = (mine?.reviews || []).map(r =>
    `${r.id}:${r.updated_at || r.created_at || ''}:${(r.photos || []).length}`
  ).join('|');
  const el = (eligible?.orders || []).map(o => String(o.id)).join(',');
  const stats = publicData?.stats ? JSON.stringify(publicData.stats) : '';
  const sort = publicData?.sort || '';
  return pub + '##' + own + '##' + el + '##' + stats + '##' + sort;
}

let reviewsLoadInflight = false;
let reviewsRevision = 0;
let reviewsPendingSort = '';
let reviewsLoadedSort = '';
async function loadReviews(isManual = false, opts = {}) {
  const { silentIfSame = false } = opts;
  if (reviewsLoadInflight && reviewsPendingSort === reviewSort && !isManual && !opts.force) return;
  const revision = ++reviewsRevision;
  reviewsPendingSort = reviewSort;
  reviewsLoadInflight = true;
  const content = document.getElementById('reviews-content');
  const btn = document.getElementById('reviews-refresh-btn');
  if (!content) { reviewsLoadInflight = false; return; }

  if (isManual) {
    btn?.classList.add('spinning');
    btn?.setAttribute('disabled', '');
  }
  if (!reviewsLoadedOnce) content.innerHTML = reviewSkeletonHTML(3);

  try {
    const [publicData, mineData, eligibleData] = await Promise.all([
      apiFetch('/api/reviews', {sort: reviewSort, limit: 30, offset: 0}, {timeoutMs: 10000, retries: 1}),
      userId ? apiFetch('/api/me/reviews', {}, {timeoutMs: 10000, retries: 1}) : Promise.resolve({ok:true, reviews:[]}),
      userId ? apiFetch('/api/me/reviewable_orders', {}, {timeoutMs: 10000, retries: 1}) : Promise.resolve({ok:true, orders:[]}),
    ]);
    if (revision !== reviewsRevision) return;
    const validList = list => Array.isArray(list) && list.every(row => row?.id != null);
    if (!publicData?.ok || !validList(publicData.reviews) || !mineData?.ok ||
        !validList(mineData.reviews) || !eligibleData?.ok || !validList(eligibleData.orders)) throw new Error('reviews');
    reviewsLoadedSort = reviewSort;

    const newFingerprint = computeReviewsFingerprint(publicData, mineData, eligibleData);
    const sortChanged = (publicData.sort || 'newest') !== reviewSort;
    if (silentIfSame && reviewsLoadedOnce && newFingerprint === reviewsRenderFingerprint && !sortChanged) {
      reviewsLoadInflight = false;
      btn?.classList.remove('spinning');
      btn?.removeAttribute('disabled');
      return;
    }

    reviewListCache = (publicData.reviews || []).map(normalizeReview);
    myReviewsCache = mineData?.ok ? (mineData.reviews || []).map(normalizeReview) : [];
    reviewableOrdersCache = eligibleData?.ok ? (eligibleData.orders || []) : [];
    lastReviewsStats = publicData.stats || { total_reviews: 0 };
    lastReviewsHasMore = !!publicData.has_more;
    reviewsLoadedOnce = true;
    reviewsRenderFingerprint = newFingerprint;
    renderReviewsPage(publicData);
    updateMyReviewsBadge();
  } catch (e) {
    if (revision !== reviewsRevision) return;
    if (!reviewsLoadedOnce) {
      content.innerHTML = `<div class="empty-state"><h3>Не удалось загрузить отзывы</h3><p>Проверьте соединение и попробуйте ещё раз.</p><button class="btn btn-primary" onclick="loadReviews(true)">Повторить</button></div>`;
    } else showToast('Не удалось обновить отзывы');
  } finally {
    if (revision === reviewsRevision) {
      btn?.classList.remove('spinning');
      btn?.removeAttribute('disabled');
      reviewsLoadInflight = false;
    }
  }
}

async function loadMoreReviews() {
  try {
    const offset = reviewListCache.length;
    const data = await apiFetch('/api/reviews', {sort: reviewSort, limit: 30, offset}, {timeoutMs: 10000, retries: 1});
    if (!data?.ok) throw new Error('reviews');
    reviewListCache = reviewListCache.concat((data.reviews || []).map(normalizeReview));
    reviewsRenderFingerprint = '';
    renderReviewsPage(data);
  } catch (_) { showToast('Не удалось загрузить ещё отзывы'); }
}

function updateMyReviewsBadge() {
  const badge = document.getElementById('my-reviews-count');
  if (badge) badge.textContent = myReviewsCache.length;
}

function openReviewSortSheet() {
  const list = document.getElementById('review-sort-list');
  if (!list) return;
  list.innerHTML = REVIEW_SORT_OPTIONS.map(opt => `
    <button type="button" class="review-sort-option ${opt.key === reviewSort ? 'selected' : ''}" onclick="selectReviewSort('${escapeAttr(opt.key)}', event); return false;">
      <span class="sort-icon"><svg class="icon"><use href="#icon-${escapeAttr(opt.icon)}"/></svg></span>
      <span>${escapeHtml(opt.label)}</span>
      <span class="check">${opt.key === reviewSort ? '<svg class="icon"><use href="#icon-check"/></svg>' : ''}</span>
    </button>`).join('');
  openSheet('review-sort');
}

function selectReviewSort(key, event) {
  event?.preventDefault?.();
  event?.stopPropagation?.();
  if (key === reviewSort) { closeSheet(); return false; }
  reviewSort = key;
  closeSheet();
  hapticSelection();

  if (reviewListCache.length) {
    reviewListCache = [...reviewListCache].sort((a,b) => {
      const da=new Date(a.created_at||0).getTime(), db=new Date(b.created_at||0).getTime();
      const ra=Number(a.rating||0), rb=Number(b.rating||0);
      if (key==='oldest') return da-db;
      if (key==='positive') return rb-ra || db-da;
      if (key==='negative') return ra-rb || db-da;
      return db-da;
    });
    renderReviewsPage({reviews:reviewListCache, stats:lastReviewsStats||{}, has_more:lastReviewsHasMore});
  }
  loadReviews(false, {silentIfSame:true});
  return false;
}

function openMyReviewsSheet() {
  openSheet('my-reviews');
  renderMyReviewsList();
}

function renderMyReviewsList() {
  const container = document.getElementById('my-reviews-list');
  if (!container) return;
  if (!myReviewsCache.length) {
    container.innerHTML = `<div class="empty-state"><h3>Пока нет отзывов</h3><p>Отзыв можно оставить после получения заказа.</p></div>`;
    return;
  }
  container.innerHTML = `<div class="my-reviews-list">
    ${myReviewsCache.map(r => `
      <div class="my-review-item">
        <div class="my-review-head">
          <div class="my-review-title">${escapeHtml(r.order_title || ('Заказ №' + r.order_id))}</div>
          <div class="my-review-date">${formatReviewDate(r.created_at)}</div>
        </div>
        <div class="my-review-stars">${[1,2,3,4,5].map(i => `<svg class="icon ${i > Number(r.rating || 0) ? 'off' : ''}"><use href="#icon-star"/></svg>`).join('')}</div>
        ${r.text ? `<div class="my-review-text">${escapeHtml(r.text)}</div>` : ''}
        ${(r.photos && r.photos.length) ? `<div class="my-review-photos">
          ${r.photos.slice(0, 8).map((url, i) => `<img src="${escapeAttr(url)}" alt="" loading="eager" fetchpriority="high" decoding="async" onerror="this.onerror=null;this.src=this.src+(this.src.includes('?')?'&':'?')+'dl_retry=1'" onclick="openPhotoLightbox('myReviews', ${Number(r.id) || 0}, ${i})">`).join('')}
        </div>` : ''}
        <div style="font-size:10.5px;color:var(--text-secondary);margin-top:8px;">${r.is_anonymous ? 'Опубликован как анонимный' : 'Опубликован под вашим именем'}</div>
      </div>`).join('')}
  </div>`;
  stripAfterInsert(container);
}

/* ============ PUBLIC USER PROFILE ============ */
let publicProfileCache = {};
let publicProfileInflight = null;
let publicProfileLastUid = null;

function publicProfileSkeletonHTML() {
  return `
    <div class="profile-hero">
      <div class="profile-hero-avatar" style="background:var(--surface-soft); color:transparent;">·</div>
      <div class="skeleton-line" style="width:120px;height:14px;margin:0 auto 8px;"></div>
      <div class="skeleton-line" style="width:80px;height:10px;margin:0 auto;"></div>
    </div>
    <div class="profile-stats">
      <div class="profile-stat"><div class="skeleton-line" style="width:40px;height:16px;margin:0 auto 6px;"></div><div class="skeleton-line" style="width:56px;height:8px;margin:0 auto;"></div></div>
      <div class="profile-stat"><div class="skeleton-line" style="width:40px;height:16px;margin:0 auto 6px;"></div><div class="skeleton-line" style="width:56px;height:8px;margin:0 auto;"></div></div>
      <div class="profile-stat"><div class="skeleton-line" style="width:40px;height:16px;margin:0 auto 6px;"></div><div class="skeleton-line" style="width:56px;height:8px;margin:0 auto;"></div></div>
    </div>`;
}

function publicProfileErrorHTML(message, canRetry) {
  return `
    <div class="empty-state">
      <h3>${escapeHtml(message)}</h3>
      ${canRetry ? `<button class="btn btn-primary" onclick="retryUserProfile()">Повторить</button>` : ''}
    </div>`;
}

function publicProfileHTML(profile) {
  const name = (profile.display_name || 'Покупатель').trim() || 'Покупатель';
  const uname = (profile.username || '').trim();
  const letter = initialFromName(name);
  const avatarHTML = profile.avatar_url
    ? `<img src="${escapeAttr(profile.avatar_url)}" alt="" decoding="async" onerror="this.parentElement.innerHTML='${escapeAttr(letter)}'">`
    : escapeHtml(letter);

  const ordersCount = Number(profile.orders_count || 0);
  const firstOrderDate = String(profile.first_order_date || '').trim();
  const reviewsCount = Number(profile.reviews_count || 0);
  const avg = Number(profile.average_rating || 0);
  const reviews = Array.isArray(profile.reviews) ? profile.reviews : [];

  const reviewsBlock = reviews.length
    ? `<div class="profile-review-list">
        ${reviews.map((r, index) => {
          const rid = `profile-${String(r.id || index)}`;
          const rawText = String(r.text || '');
          const long = rawText.length > 260;
          return `
          <article class="review-card">
            ${starsHTML(r.rating)}
            ${rawText ? `<div class="review-text ${long ? 'clamped' : ''}" id="review-text-${escapeAttr(rid)}">${escapeHtml(rawText)}</div>` : ''}
            ${long ? `<button type="button" class="review-read-more" id="review-read-more-${escapeAttr(rid)}" onclick="toggleReviewText('${escapeAttr(rid)}')" aria-expanded="false">Читать полностью</button>` : ''}
            ${reviewPhotoGridHTML({...r, photos: r.photos || []}, 'profile')}
            <div class="review-order-meta">${r.order_title ? escapeHtml(r.order_title) + ' · ' : ''}Заказ №${escapeHtml(String(r.order_id || ''))}</div>
            <div class="review-date" style="margin-top:6px;">${formatReviewDate(r.created_at)}</div>
          </article>`;
        }).join('')}
      </div>`
    : `<div class="empty-state" style="padding-top:8px;">
        <h3>Пока нет опубликованных отзывов</h3>
        <p>Когда пользователь оставит первый публичный отзыв, он появится здесь.</p>
      </div>`;

  return `
    <div class="profile-hero">
      <div class="profile-hero-avatar">${avatarHTML}</div>
      <div class="profile-hero-name">${escapeHtml(name)}</div>
      ${uname ? `<div class="profile-hero-username">${escapeHtml(uname)}</div>` : '<div class="profile-hero-username-label">Пользователь Telegram</div>'}
    </div>

    <div class="profile-stats">
      <div class="profile-stat">
        <div class="profile-stat-num">${ordersCount}</div>
        <div class="profile-stat-label">${pluralize(ordersCount, 'заказ', 'заказа', 'заказов')}</div>
      </div>
      <div class="profile-stat">
        <div class="profile-stat-num">${reviewsCount}</div>
        <div class="profile-stat-label">${pluralize(reviewsCount, 'отзыв', 'отзыва', 'отзывов')}</div>
      </div>
      <div class="profile-stat">
        ${avg ? `<div class="profile-stat-rating"><svg class="icon"><use href="#icon-star"/></svg>${avg.toFixed(1)}</div>` : `<div class="profile-stat-num accent">—</div>`}
        <div class="profile-stat-label">средний рейтинг</div>
      </div>
    </div>

    ${firstOrderDate ? `<div class="profile-member-since"><svg class="icon"><use href="#icon-calendar"/></svg><span>Первый заказ · ${escapeHtml(firstOrderDate)}</span></div>` : ''}

    <div class="profile-reviews-title">Отзывы</div>
    ${reviewsBlock}
  `;
}

async function openUserProfile(uid) {
  if (!uid) return;
  publicProfileLastUid = String(uid);
  const content = document.getElementById('user-profile-content');
  const headerTitle = document.getElementById('user-profile-header-title');
  if (!content) return;

  headerTitle.textContent = 'Профиль';
  content.innerHTML = publicProfileSkeletonHTML();

  if (publicProfileCache[uid]) {
    const cached = publicProfileCache[uid];
    if (cached.__hidden) {
      content.innerHTML = publicProfileErrorHTML('Профиль скрыт пользователем', false);
    } else if (cached.__notfound) {
      content.innerHTML = publicProfileErrorHTML('Профиль не найден', false);
    } else {
      renderPublicProfileInto(content, headerTitle, cached);
    }
    openSheet('user-profile');
    return;
  }

  openSheet('user-profile');

  if (publicProfileInflight === uid) return;
  publicProfileInflight = uid;

  try {
    const data = await apiFetch('/api/users/' + encodeURIComponent(uid) + '/public-profile', {}, { timeoutMs: 10000, retries: 1 });
    if (!data?.ok || !data.profile) {
      content.innerHTML = publicProfileErrorHTML('Профиль недоступен', false);
      return;
    }
    publicProfileCache[uid] = data.profile;
    renderPublicProfileInto(content, headerTitle, data.profile);
  } catch (e) {
    const status = e?.status;
    if (status === 404 || /profile_hidden/.test(e?.message || '')) {
      publicProfileCache[uid] = { __hidden: true };
      content.innerHTML = publicProfileErrorHTML('Профиль скрыт пользователем', false);
    } else if (status === 403) {
      content.innerHTML = publicProfileErrorHTML('Профиль недоступен', false);
    } else {
      content.innerHTML = publicProfileErrorHTML('Не удалось загрузить профиль', true);
    }
  } finally {
    if (publicProfileInflight === uid) publicProfileInflight = null;
  }
}

function retryUserProfile() {
  const uid = publicProfileLastUid;
  if (!uid) return;
  delete publicProfileCache[uid];
  const content = document.getElementById('user-profile-content');
  if (content) content.innerHTML = publicProfileSkeletonHTML();
  openUserProfile(uid);
}

function renderPublicProfileInto(content, headerTitle, profile) {
  const name = (profile.display_name || 'Покупатель').trim() || 'Покупатель';
  headerTitle.textContent = name;
  content.innerHTML = publicProfileHTML(profile);
  stripAfterInsert(content);
}

/* ============ PRIVACY ============ */
let privacyState = null;
let privacyInflight = false;

function privacyHTML() {
  const on = privacyState ? !!privacyState.public_profile : false;
  const me = user;
  const myName = me?.first_name ? `${me.first_name}${me.last_name ? ' ' + me.last_name : ''}` : 'Вы';
  const myUname = me?.username ? '@' + me.username : '';

  const totalOrders = ordersCache.length;
  const totalReviews = myReviewsCache.length;
  const avg = totalReviews
    ? (myReviewsCache.reduce((s, r) => s + (Number(r.rating) || 0), 0) / totalReviews).toFixed(1)
    : '';

  return `
    <div class="privacy-card">
      <div class="privacy-row">
        <div class="privacy-row-text">
          <div class="privacy-row-title">Публичный профиль</div>
          <div class="privacy-row-desc">
            ${on
              ? 'Другие пользователи смогут открыть ваш профиль из опубликованных отзывов и увидеть общую статистику заказов и ваши опубликованные отзывы.'
              : 'Ваш профиль скрыт. Другие пользователи не смогут открыть его из ваших отзывов.'}
          </div>
        </div>
        <button type="button" class="toggle-switch ${on ? 'on' : ''}" id="privacy-toggle" onclick="togglePublicProfile()" aria-pressed="${on ? 'true' : 'false'}" aria-label="Публичный профиль"></button>
      </div>
    </div>

    <div class="privacy-preview-label">Так вас будут видеть другие</div>
    <div class="privacy-preview">
      <div class="avatar letter">${escapeHtml(initialFromName(myName))}</div>
      <div class="privacy-preview-main">
        <div class="privacy-preview-name">${escapeHtml(myName)}</div>
        ${myUname ? `<div class="privacy-preview-stats">${escapeHtml(myUname)}</div>` : ''}
        <div class="privacy-preview-stats">${totalOrders} ${pluralize(totalOrders, 'заказ', 'заказа', 'заказов')} · ${totalReviews} ${pluralize(totalReviews, 'отзыв', 'отзыва', 'отзывов')}</div>
        ${avg ? `<div class="privacy-preview-rating"><svg class="icon"><use href="#icon-star"/></svg>${avg}</div>` : ''}
      </div>
    </div>

    <p style="font-size:11.5px;color:var(--text-secondary);margin-top:16px;line-height:1.5;">
      Ваши Dollies, история транзакций и суммы заказов никогда не показываются другим пользователям.
    </p>
  `;
}

function renderPrivacyContent() {
  const container = document.getElementById('privacy-content');
  if (!container) return;
  container.innerHTML = privacyHTML();
}

async function openPrivacySheet() {
  openSheet('privacy');
  const container = document.getElementById('privacy-content');
  if (container) {
    container.innerHTML = `<div class="privacy-card"><div class="privacy-row"><div class="privacy-row-text"><div class="skeleton-line" style="width:160px;height:14px;margin-bottom:8px;"></div><div class="skeleton-line" style="width:100%;height:10px;"></div></div></div></div>`;
  }
  try {
    const data = await apiFetch('/api/me/privacy', {}, { timeoutMs: 8000, retries: 1 });
    privacyState = data?.ok ? { public_profile: !!data.public_profile } : { public_profile: true };
  } catch (e) {
    privacyState = null;
    if (container) {
      container.innerHTML = `<div class="empty-state" style="padding-top:8px;"><h3>Не удалось загрузить настройку</h3><p>Проверьте соединение и попробуйте ещё раз.</p><button class="btn btn-primary" onclick="openPrivacySheet()">Повторить</button></div>`;
    }
    return;
  }
  renderPrivacyContent();
}

async function togglePublicProfile() {
  if (privacyInflight) return;
  const toggleEl = document.getElementById('privacy-toggle');
  const current = !!(privacyState && privacyState.public_profile);
  const next = !current;
  privacyInflight = true;
  toggleEl?.classList.add('busy');

  privacyState = { public_profile: next };
  renderPrivacyContent();
  document.getElementById('privacy-toggle')?.classList.add('busy');

  try {
    const res = await apiPatch('/api/me/privacy', { public_profile: next });
    if (!res?.ok) throw new Error(res?.error || 'save_failed');
    privacyState = { public_profile: !!res.public_profile };
    hapticNotification('success');
    showToast(next ? 'Публичный профиль включён' : 'Публичный профиль скрыт');
    reviewsRenderFingerprint = '';
    publicProfileCache = {};
    if (reviewsLoadedOnce) loadReviews(true);
  } catch (e) {
    privacyState = { public_profile: current };
    hapticNotification('error');
    showToast('Не удалось сохранить настройку');
  } finally {
    privacyInflight = false;
    renderPrivacyContent();
    document.getElementById('privacy-toggle')?.classList.remove('busy');
  }
}

/* Lightbox */
let lightboxState = { photos: [], index: 0, source: 'reviews', reviewId: null };

function getReviewById(id, source) {
  if (source === 'myReviews') return myReviewsCache.find(r => Number(r.id) === Number(id));
  return reviewListCache.find(r => Number(r.id) === Number(id));
}

function buildLightboxPhotos(source, reviewId) {
  if (source === 'catalog') return catalogLightboxPhotos();
  if (source === 'search') return (searchLightboxList || []).map(url => ({ url, review: null }));
  if (source === 'allPhotos') {
    const all = [];
    reviewListCache.forEach(review => {
      (review.photos || []).forEach(url => all.push({ url, review }));
    });
    return all;
  }
  if (source === 'myReviews') {
    const review = getReviewById(reviewId, 'myReviews');
    if (!review) return [];
    return (review.photos || []).map(url => ({ url, review }));
  }
  const review = getReviewById(reviewId, 'reviews');
  if (!review) return [];
  return (review.photos || []).map(url => ({ url, review }));
}

function openPhotoLightbox(source, reviewId, index) {
  const photos = buildLightboxPhotos(source, reviewId);
  if (!photos.length) return;
  lightboxState = { photos, index: Math.max(0, Math.min(index || 0, photos.length - 1)), source, reviewId };
  renderLightbox();
  document.getElementById('photo-lightbox')?.classList.add('open');
  lightboxOpen = true;
  hapticImpact('light');
  syncBackButton();
}

function renderLightbox() {
  const track = document.getElementById('photo-lightbox-track');
  const counter = document.getElementById('photo-lightbox-counter');
  if (!track) return;
  const { photos, index } = lightboxState;
  track.innerHTML = photos.map(p => `
    <div class="photo-lightbox-slide"><img src="${escapeAttr(p.url)}" alt="" loading="eager" decoding="async"></div>
  `).join('');
  track.style.transition = 'none';
  track.style.transform = `translate3d(-${index * 100}%, 0, 0)`;
  requestAnimationFrame(() => { track.style.transition = ''; });
  if (counter) counter.textContent = `${index + 1}/${photos.length}`;
  updateLightboxBottom();
}

function updateLightboxBottom() {
  const { photos, index } = lightboxState;
  const current = photos[index];
  if (!current) return;
  const bottomEl = document.querySelector('.photo-lightbox-bottom');
  if (bottomEl) bottomEl.style.display = current.review ? '' : 'none';
  if (!current.review) return;
  const review = current.review || {};
  const publicName = publicReviewName(review);
  const publicUsername = publicReviewUsername(review);
  document.getElementById('photo-lightbox-author').textContent = publicName;
  const uEl = document.getElementById('photo-lightbox-username');
  uEl.textContent = publicUsername || '';
  uEl.style.display = publicUsername ? '' : 'none';
  const starsEl = document.getElementById('photo-lightbox-stars');
  const rating = Math.round(Number(review.rating) || 0);
  starsEl.innerHTML = [1,2,3,4,5].map(i => `<svg class="icon ${i > rating ? 'off' : ''}"><use href="#icon-star"/></svg>`).join('');
  const textEl = document.getElementById('photo-lightbox-text');
  const toggleEl = document.getElementById('photo-lightbox-text-toggle');
  const text = review.text || '';
  textEl.textContent = text;
  textEl.classList.remove('expanded');
  const isLong = text.length > 180;
  toggleEl.hidden = !isLong;
  toggleEl.textContent = 'Читать полностью';
  document.getElementById('photo-lightbox-order').textContent =
    (review.order_title ? review.order_title + ' · ' : '') + (review.order_id ? 'Заказ №' + review.order_id : '');
}

function toggleLightboxText() {
  const textEl = document.getElementById('photo-lightbox-text');
  const toggleEl = document.getElementById('photo-lightbox-text-toggle');
  if (!textEl) return;
  const expanded = textEl.classList.toggle('expanded');
  toggleEl.textContent = expanded ? 'Свернуть' : 'Читать полностью';
}

function closePhotoLightbox() {
  document.getElementById('photo-lightbox')?.classList.remove('open');
  lightboxOpen = false;
  lightboxState = { photos: [], index: 0, source: 'reviews', reviewId: null };
  syncBackButton();
}

(function setupLightboxSwipe() {
  const viewport = document.getElementById('photo-lightbox-viewport');
  const track = document.getElementById('photo-lightbox-track');
  if (!viewport || !track) return;
  let startX = 0, startY = 0, deltaX = 0, dragging = false, isHorizontal = null;

  function onStart(clientX, clientY) {
    if (!lightboxState.photos.length) return;
    dragging = true; startX = clientX; startY = clientY; deltaX = 0; isHorizontal = null;
    track.classList.add('dragging');
  }
  function onMove(clientX, clientY) {
    if (!dragging) return;
    const dx = clientX - startX;
    const dy = clientY - startY;
    if (isHorizontal === null && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
      isHorizontal = Math.abs(dx) > Math.abs(dy);
    }
    if (!isHorizontal) return;
    deltaX = dx;
    const base = -lightboxState.index * viewport.clientWidth;
    track.style.transform = `translate3d(${base + deltaX}px, 0, 0)`;
  }
  function onEnd() {
    if (!dragging) return;
    dragging = false;
    track.classList.remove('dragging');
    if (isHorizontal) {
      const threshold = viewport.clientWidth * 0.18;
      if (deltaX < -threshold && lightboxState.index < lightboxState.photos.length - 1) lightboxState.index++;
      else if (deltaX > threshold && lightboxState.index > 0) lightboxState.index--;
      const counter = document.getElementById('photo-lightbox-counter');
      if (counter) counter.textContent = `${lightboxState.index + 1}/${lightboxState.photos.length}`;
      updateLightboxBottom();
      track.style.transition = '';
      track.style.transform = `translate3d(-${lightboxState.index * 100}%, 0, 0)`;
      hapticSelection();
    }
    deltaX = 0;
  }
  viewport.addEventListener('touchstart', e => { if (e.touches.length === 1) onStart(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
  viewport.addEventListener('touchmove', e => { if (e.touches.length === 1) onMove(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
  viewport.addEventListener('touchend', onEnd);
  viewport.addEventListener('touchcancel', onEnd);
  let mouseDown = false;
  viewport.addEventListener('mousedown', e => { mouseDown = true; onStart(e.clientX, e.clientY); });
  window.addEventListener('mousemove', e => { if (mouseDown) onMove(e.clientX, e.clientY); });
  window.addEventListener('mouseup', () => { if (mouseDown) { mouseDown = false; onEnd(); } });
})();

/* Review form */
let reviewFormRevision = 0;
let reviewPhotosBusy = false;
function resetReviewPhotos() {
  ++reviewFormRevision;
  reviewPhotosBusy = false;
  for (const item of selectedReviewPhotoFiles) URL.revokeObjectURL(item.url);
  selectedReviewPhotoFiles = [];
}

async function openReviewSheet(orderId = null, opts = {}) {
  const { skipFetch = false, orderHint = null } = opts;
  if (reviewSubmitInFlight) { showToast('Отзыв ещё публикуется'); return; }
  openSheet('review');
  resetReviewPhotos();
  const revision = reviewFormRevision;
  selectedReviewOrderId = orderId;
  selectedReviewRating = 0;
  const body = document.getElementById('review-sheet-body');
  if (!body) return;
  body.innerHTML = reviewSkeletonHTML(2);
  if (!userId) { body.textContent = 'Войдите через Telegram, чтобы оставить отзыв.'; return; }

  if (skipFetch && orderId) {
    const order = orderHint || { id: orderId, title: '', received_at: null };
    reviewableOrdersCache = [{ id: order.id, title: order.title || '', received_at: order.received_at || null }];
    renderReviewForm();
    return;
  }

  try {
    const data = await apiFetch('/api/me/reviewable_orders', {}, {timeoutMs: 10000, retries: 1});
    if (revision !== reviewFormRevision) return;
    if (!data?.ok || !Array.isArray(data.orders)) throw new Error('bad response');
    reviewableOrdersCache = data.orders.filter(o => o?.id != null);
    if (selectedReviewOrderId && !reviewableOrdersCache.some(o => String(o.id) === String(selectedReviewOrderId))) {
      selectedReviewOrderId = null;
    }
    if (selectedReviewOrderId) renderReviewForm();
    else if (reviewableOrdersCache.length === 0) {
      body.innerHTML = `<div class="empty-state" style="padding-top:6px;"><h3>Пока нечего оценить</h3><p>Отзыв можно оставить после получения заказа.</p></div>`;
    } else if (reviewableOrdersCache.length === 1) {
      selectedReviewOrderId = reviewableOrdersCache[0].id;
      renderReviewForm();
    } else renderReviewOrderPicker();
  } catch (e) {
    if (revision !== reviewFormRevision) return;
    body.innerHTML = `<div class="empty-state" style="padding-top:8px;"><h3>Не удалось загрузить заказы</h3><button class="btn btn-secondary" onclick="openReviewSheet()">Повторить</button></div>`;
  }
}

function renderReviewOrderPicker() {
  const body = document.getElementById('review-sheet-body');
  body.innerHTML = `<div class="dollie-section-title">О каком заказе рассказать?</div>
    ${reviewableOrdersCache.map(o => `
      <button class="review-order-pick" onclick="selectReviewOrder('${escapeAttr(String(o.id))}')">
        <div class="review-order-pick-title">${escapeHtml(o.title || ('Заказ №' + o.id))}</div>
        <div class="review-order-pick-meta">№ ${escapeHtml(String(o.id))}${o.received_at ? ' · получен ' + escapeHtml(formatReviewDate(o.received_at)) : ''}</div>
      </button>`).join('')}`;
}

function selectReviewOrder(orderId) {
  selectedReviewOrderId = orderId;
  selectedReviewRating = 0;
  hapticSelection();
  renderReviewForm();
}

function reviewDraftKey(orderId) { return REVIEW_DRAFT_PREFIX + String(orderId); }
function loadReviewDraft(orderId) {
  try { return JSON.parse(localStorage.getItem(reviewDraftKey(orderId)) || '{}'); } catch (_) { return {}; }
}
function saveReviewDraft() {
  if (!selectedReviewOrderId) return;
  const text = document.getElementById('review-text-input')?.value || '';
  const anon = document.querySelector('input[name="review-anon"]:checked')?.value === 'anonymous';
  try { localStorage.setItem(reviewDraftKey(selectedReviewOrderId), JSON.stringify({text, rating: selectedReviewRating, is_anonymous: anon})); } catch (_) {}
}
function clearReviewDraft(orderId) { try { localStorage.removeItem(reviewDraftKey(orderId)); } catch (_) {} }

function reviewRatingText(n) {
  return ['', 'Совсем не понравилось', 'Есть что улучшить', 'Нормально', 'Очень понравилось', 'Всё прекрасно'][n] || 'Выберите оценку';
}

function renderReviewForm() {
  const body = document.getElementById('review-sheet-body');
  const order = reviewableOrdersCache.find(o => String(o.id) === String(selectedReviewOrderId));
  if (!order) return;
  const draft = loadReviewDraft(order.id);
  selectedReviewRating = Number(draft.rating || 0);
  resetReviewPhotos();
  body.innerHTML = `
    <div class="dollie-section-title">${escapeHtml(order.title || ('Заказ №' + order.id))}</div>
    <div style="font-size:10.5px;color:var(--text-secondary);margin-top:-10px;margin-bottom:10px">Заказ №${escapeHtml(String(order.id))}</div>
    <div class="review-star-row" id="review-star-row">
      ${[1,2,3,4,5].map(n => `<button type="button" class="review-star-btn ${selectedReviewRating >= n ? 'active' : ''}" data-star="${n}" onclick="setReviewRating(${n})" aria-label="${n} из 5"><svg class="icon"><use href="#icon-star"/></svg></button>`).join('')}
    </div>
    <div class="review-rating-hint" id="review-rating-hint">${selectedReviewRating ? reviewRatingText(selectedReviewRating) : 'Выберите оценку'}</div>
    <textarea class="review-textarea" id="review-text-input" maxlength="${REVIEW_MAX_TEXT}" placeholder="Расскажите о покупке — что особенно понравилось?">${escapeHtml(draft.text || '')}</textarea>
    <div class="review-char-count"><span id="review-char-count">${(draft.text || '').length}</span>/${REVIEW_MAX_TEXT}</div>

    <div class="review-photo-picker">
      <div class="dollie-section-title" style="margin-bottom:0">Фотографии <span style="font-weight:500;color:var(--text-secondary)">· до ${REVIEW_MAX_PHOTOS}</span></div>
      <div class="review-photo-grid" id="review-photo-grid">
        <label class="review-upload-tile" id="review-upload-tile">
          <svg class="icon"><use href="#icon-camera"/></svg><span>Добавить</span>
          <input id="review-photo-input" type="file" accept="image/jpeg,image/png,image/webp" multiple style="display:none">
        </label>
      </div>
    </div>

    <div class="review-anon">
      <div class="review-anon-title">Показывать данные в опубликованном отзыве</div>
      <div class="review-anon-options">
        <label class="review-anon-option"><input type="radio" name="review-anon" value="public" ${draft.is_anonymous ? '' : 'checked'}> Показывать моё имя и @username</label>
        <label class="review-anon-option"><input type="radio" name="review-anon" value="anonymous" ${draft.is_anonymous ? 'checked' : ''}> Скрыть имя и @username</label>
      </div>
      <div class="review-form-note">При анонимном отзыве другие пользователи увидят только «Аноним». Профиль автора и @username недоступны. Администратор всё равно видит автора.</div>
    </div>

    <button type="button" class="btn btn-primary btn-block review-publish-btn" id="review-submit-btn" onclick="submitReview(event); return false;">
      <svg class="icon" style="width:16px;height:16px"><use href="#icon-send"/></svg> Опубликовать отзыв
    </button>
  `;
  const textarea = document.getElementById('review-text-input');
  textarea?.addEventListener('input', () => {
    const c = document.getElementById('review-char-count'); if (c) c.textContent = textarea.value.length;
    saveReviewDraft();
  });
  textarea?.addEventListener('focus', () => {
    setTimeout(() => {
      const sheet = document.getElementById('sheet-review');
      if (!sheet || !textarea) return;
      const r = textarea.getBoundingClientRect();
      const viewportH = window.visualViewport?.height || window.innerHeight;
      if (r.bottom > viewportH - 18) {
        sheet.scrollTo({ top: sheet.scrollTop + (r.bottom - viewportH) + 28, behavior: 'smooth' });
      }
    }, 220);
  });
  document.querySelectorAll('input[name="review-anon"]').forEach(el => el.addEventListener('change', saveReviewDraft));
  document.getElementById('review-photo-input')?.addEventListener('change', onReviewPhotoChange);
  renderReviewPhotoPreviews();
}

function setReviewRating(n) {
  selectedReviewRating = n;
  hapticSelection();
  document.querySelectorAll('#review-star-row .review-star-btn').forEach(btn => btn.classList.toggle('active', Number(btn.dataset.star) <= n));
  const hint = document.getElementById('review-rating-hint');
  if (hint) hint.textContent = reviewRatingText(n);
  saveReviewDraft();
}

async function compressReviewImage(file) {
  if (!file || !/^image\/(jpeg|png|webp)$/.test(file.type)) throw new Error('bad_photo_format');
  if (file.size > 12 * 1024 * 1024) throw new Error('photo_too_large');
  let bitmap;
  try { bitmap = await createImageBitmap(file); }
  catch (_) { throw new Error('photo_processing_failed'); }
  const maxSide = 2200;
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const ctx = canvas.getContext('2d', {alpha:false});
  try { ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height); }
  finally { bitmap.close?.(); }
  const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', .86));
  if (!blob) throw new Error('photo_processing_failed');
  return new File([blob], `dollie-review-${Date.now()}-${Math.random().toString(16).slice(2)}.jpg`, {type:'image/jpeg'});
}

async function onReviewPhotoChange(e) {
  const input = e.target;
  const incoming = Array.from(input.files || []);
  input.value = '';
  if (!incoming.length) return;
  const remaining = REVIEW_MAX_PHOTOS - selectedReviewPhotoFiles.length;
  if (incoming.length > remaining) showToast(`Можно добавить максимум ${REVIEW_MAX_PHOTOS} фото`);
  const files = incoming.slice(0, remaining);
  if (reviewPhotosBusy || reviewSubmitInFlight) return;
  const revision = reviewFormRevision;
  reviewPhotosBusy = true;
  input.disabled = true;
  try {
    for (const file of files) {
      try {
        const compressed = await compressReviewImage(file);
        if (revision !== reviewFormRevision) return;
        selectedReviewPhotoFiles.push({file: compressed, url: URL.createObjectURL(compressed)});
      } catch (err) {
        if (revision !== reviewFormRevision) return;
        showToast(err?.message === 'photo_too_large' ? 'Фото слишком большое' : 'Не удалось обработать фото');
      }
    }
    renderReviewPhotoPreviews();
  } finally {
    if (revision === reviewFormRevision) reviewPhotosBusy = false;
    input.disabled = false;
  }
}

function renderReviewPhotoPreviews() {
  const grid = document.getElementById('review-photo-grid');
  const tile = document.getElementById('review-upload-tile');
  if (!grid || !tile) return;
  grid.querySelectorAll('.review-upload-preview').forEach(x => x.remove());
  selectedReviewPhotoFiles.forEach((item, i) => {
    const wrap = document.createElement('div');
    wrap.className = 'review-upload-preview';
    wrap.innerHTML = `
      <img src="${escapeAttr(item.url)}" alt="">
      <button type="button" class="review-photo-remove" onclick="removeReviewPhoto(${i})" aria-label="Удалить"><svg class="icon"><use href="#icon-x"/></svg></button>
      <div class="review-photo-move">
        <button onclick="moveReviewPhoto(${i}, -1)" ${i === 0 ? 'disabled' : ''}><svg class="icon"><use href="#icon-chevron-left"/></svg></button>
        <button onclick="moveReviewPhoto(${i}, 1)" ${i === selectedReviewPhotoFiles.length - 1 ? 'disabled' : ''}><svg class="icon"><use href="#icon-chevron-right"/></svg></button>
      </div>`;
    grid.insertBefore(wrap, tile);
  });
  tile.style.display = selectedReviewPhotoFiles.length >= REVIEW_MAX_PHOTOS ? 'none' : 'flex';
}

function removeReviewPhoto(index) {
  const item = selectedReviewPhotoFiles[index];
  if (item?.url) URL.revokeObjectURL(item.url);
  selectedReviewPhotoFiles.splice(index, 1);
  renderReviewPhotoPreviews();
}
function moveReviewPhoto(index, delta) {
  const target = index + delta;
  if (target < 0 || target >= selectedReviewPhotoFiles.length) return;
  [selectedReviewPhotoFiles[index], selectedReviewPhotoFiles[target]] = [selectedReviewPhotoFiles[target], selectedReviewPhotoFiles[index]];
  renderReviewPhotoPreviews();
  hapticSelection();
}

async function submitReview(event) {
  event?.preventDefault?.();
  event?.stopPropagation?.();
  if (reviewSubmitInFlight) return;
  if (reviewPhotosBusy) { showToast('Дождитесь обработки фото'); return; }
  if (!selectedReviewOrderId) { showToast('Выберите заказ'); return; }
  if (!selectedReviewRating) { showToast('Поставьте оценку'); hapticNotification('warning'); return; }

  reviewSubmitInFlight = true;
  const submittedId = selectedReviewOrderId;
  const revision = reviewFormRevision;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 60000);
  const textEl = document.getElementById('review-text-input');
  const text = textEl?.value.trim() || '';
  const isAnonymous = document.querySelector('input[name="review-anon"]:checked')?.value === 'anonymous';
  const btn = document.getElementById('review-submit-btn');
  if (btn) { btn.disabled = true; btn.innerHTML = '<svg class="icon" style="width:16px;height:16px"><use href="#icon-refresh"/></svg> Публикуем…'; }

  try {
    saveReviewDraft();

    const fd = new FormData();
    fd.append('order_id', selectedReviewOrderId);
    fd.append('rating', String(selectedReviewRating));
    fd.append('text', text);
    fd.append('is_anonymous', isAnonymous ? 'true' : 'false');
    selectedReviewPhotoFiles.forEach(item => fd.append('photos', item.file, item.file.name));

    const headers = {};
    Object.assign(headers, sessionHeaders());

    const res = await fetch(API_BASE + '/api/me/reviews', {method:'POST', headers, body: fd, signal: controller.signal});
    let data = {};
    const rawResponse = await res.text();
    try { data = rawResponse ? JSON.parse(rawResponse) : {}; } catch (_) {
      data = {ok: false, error: `server_${res.status}`, detail: rawResponse.slice(0, 180)};
    }
    if (!res.ok || !data.ok) {
      const messages = {
        already_reviewed: 'На этот заказ уже есть отзыв',
        order_not_completed: 'Отзыв можно оставить только на полученный заказ',
        not_your_order: 'Это не ваш заказ',
        invalid_rating: 'Поставьте оценку от 1 до 5',
        bad_photo_format: 'Один из файлов имеет неподдерживаемый формат',
        photo_too_large: 'Одно из фото слишком большое',
        too_many_photos: `Можно прикрепить максимум ${REVIEW_MAX_PHOTOS} фото`,
        photo_processing_failed: 'Не удалось обработать одно из фото',
        text_too_long: `Текст не должен быть длиннее ${REVIEW_MAX_TEXT} символов`,
      };
      const serverMessage = data.detail ? String(data.detail).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim() : '';
      showToast(messages[data.error] || serverMessage || `Не удалось отправить отзыв (${res.status || 'ошибка'})`);
      hapticNotification('error');
      if (btn) { btn.disabled = false; btn.innerHTML = '<svg class="icon" style="width:16px;height:16px"><use href="#icon-send"/></svg> Повторить публикацию'; }
      reviewSubmitInFlight = false;
      return;
    }

    clearReviewDraft(submittedId);
    if (revision === reviewFormRevision) resetReviewPhotos();
    hapticNotification('success');
    const awarded = Number(data.review?.awarded_amount || 0);
    document.getElementById('review-sheet-body').innerHTML = `
      <div class="empty-state" style="padding-top:10px;">
        <h3>Спасибо за отзыв</h3>
        <p>${awarded > 0 ? `+${awarded} Dollies уже начислены на ваш баланс.` : 'Ваш отзыв опубликован.'}</p>
        <button class="btn btn-primary btn-block" onclick="closeSheet(); switchTab('reviews')">Смотреть отзывы</button>
      </div>`;
    loadLoyalty();
    if (dollieHistoryLoadedOnce) loadLoyaltyHistory(true);
    loadDollieRecent();
    reviewableOrdersCache = reviewableOrdersCache.filter(o => String(o.id) !== String(selectedReviewOrderId));
    selectedReviewOrderId = null;
    reviewsRenderFingerprint = '';
    await loadReviews(false, {force: true});
  } catch (e) {
    showToast('Не удалось отправить отзыв. Текст сохранён — попробуйте ещё раз.');
    hapticNotification('error');
    if (btn) { btn.disabled = false; btn.innerHTML = '<svg class="icon" style="width:16px;height:16px"><use href="#icon-send"/></svg> Повторить публикацию'; }
  } finally {
    clearTimeout(timer);
    reviewSubmitInFlight = false;
  }
}

/* Review prompt */
function openReviewPrompt(order) {
  reviewPromptOrder = order;
  const overlay = document.getElementById('review-prompt-overlay');
  document.getElementById('review-prompt-order').textContent = `${order.title || 'Заказ'} · №${order.id}`;
  document.getElementById('review-prompt-reward').textContent = `+${order.reward || 10} Dollies`;
  overlay?.classList.add('open');
  reviewPromptOpen = true;
  hapticNotification('success');
  syncBackButton();
}
function dismissReviewPrompt() {
  const order = reviewPromptOrder;
  document.getElementById('review-prompt-overlay')?.classList.remove('open');
  reviewPromptOrder = null;
  reviewPromptOpen = false;
  if (order?.id) apiPost(`/api/me/review_prompt/${encodeURIComponent(order.id)}`, {action:'later'}).catch(()=>{});
  showToast('Хорошо, напомним позже');
  syncBackButton();
}
function startReviewFromPrompt() {
  const order = reviewPromptOrder;
  document.getElementById('review-prompt-overlay')?.classList.remove('open');
  reviewPromptOrder = null;
  reviewPromptOpen = false;
  if (!order?.id) return;
  apiPost(`/api/me/review_prompt/${encodeURIComponent(order.id)}`, {action:'started'}).catch(()=>{});
  openReviewSheet(String(order.id), { skipFetch: true, orderHint: order });
}
let reviewPromptInflight = false;
async function checkReviewPrompt() {
  if (!userId) return;
  if (isTypingField(document.activeElement)) return;
  if (document.getElementById('tab-search')?.classList.contains('active')) return;
  if (reviewPromptInflight || lightboxOpen || document.querySelector('#order-page.open')) return;
  if (reviewPromptOpen) return;
  if (document.querySelector('.bottom-sheet.open')) return;
  reviewPromptInflight = true;
  try {
    const data = await apiFetch('/api/me/review_prompt', {}, {timeoutMs: 8000, retries: 0});
    if (data?.ok && data.show && data.order) {
      setTimeout(() => openReviewPrompt({...data.order, reward: Number(data.reward || 10)}), 400);
    }
  } catch (e) {
  } finally {
    reviewPromptInflight = false;
  }
}

/* ============ КАТАЛОГ (витрина + заявки) ============ */
let catalogCache = [];
let catalogLoadedOnce = false;
let catalogLoadInflight = false;
let catalogCurrentProduct = null;
let catalogRequestQty = 1;
let catalogRequestInFlight = false;
const CATALOG_MAX_QTY = 10;
const CATALOG_MAX_COMMENT = 1000;

function formatRub(n) {
  return (Number(n) || 0).toLocaleString('ru-RU') + ' ₽';
}
/* «Вес» — примерная стоимость международной доставки из США, в рублях */
function formatCatalogWeight(p) {
  const a = p.weight_min, b = p.weight_max;
  const rub = v => (Number(v) || 0).toLocaleString('ru-RU');
  if (a == null && b == null) return '';
  if (a != null && b != null && Number(a) !== Number(b)) return `${rub(a)}–${rub(b)} ₽`;
  return `≈ ${rub(a != null ? a : b)} ₽`;
}
function catalogImages(p) {
  const list = Array.isArray(p.images) ? p.images.filter(Boolean) : [];
  if (!list.length && p.image_url) list.push(p.image_url);
  return list.map(assetUrl);
}

/* Галерея: листается свайпом (scroll-snap), точки и счётчик обновляются при прокрутке */
function catalogGalleryHTML(p, mode) {
  const allImgs = catalogImages(p);
  const pid = escapeAttr(String(p.id));
  const total = Math.max(allImgs.length, Number(p.image_count) || 0);
  // В сетке показываем только обложку. Полная галерея создаётся только
  // в подробном просмотре, чтобы сотни товаров не создавали тысячи img-узлов.
  const imgs = mode === 'card' ? allImgs.slice(0, 1) : allImgs;
  if (!imgs.length) {
    return `<div class="cat-gallery ${mode}"><div class="cat-gallery-empty"><svg class="icon"><use href="#icon-shop"/></svg></div></div>`;
  }
  const click = i => mode === 'card'
    ? `openCatalogProduct('${pid}')`
    : `openCatalogLightbox('${pid}', ${i})`;
  return `
    <div class="cat-gallery ${mode}" data-count="${mode === 'card' ? total : imgs.length}">
      <div class="cat-gallery-track">
        ${imgs.map((url, i) => `
          <button type="button" class="cat-slide" onclick="${click(i)}" aria-label="Фото ${i + 1}">
            <img src="${escapeAttr(url)}" alt="" loading="lazy" decoding="async">
          </button>`).join('')}
      </div>
      ${mode === 'card' && total > 1 ? `<div class="cat-counter">${total} фото</div>` : (mode !== 'card' && imgs.length > 1 ? `
        <div class="cat-counter">1/${imgs.length}</div>
        <div class="cat-dots">${imgs.map((_, i) => `<span class="cat-dot ${i === 0 ? 'active' : ''}"></span>`).join('')}</div>` : '')}
    </div>`;
}
function bindCatalogGalleries(root) {
  (root || document).querySelectorAll('.cat-gallery-track').forEach(track => {
    if (track.__bound) return;
    track.__bound = true;
    let t = null;
    track.addEventListener('scroll', () => {
      clearTimeout(t);
      t = setTimeout(() => {
        const gallery = track.parentElement;
        const count = Number(gallery.dataset.count || 1);
        const idx = Math.max(0, Math.min(count - 1, Math.round(track.scrollLeft / Math.max(1, track.clientWidth))));
        gallery.querySelectorAll('.cat-dot').forEach((d, i) => d.classList.toggle('active', i === idx));
        const counter = gallery.querySelector('.cat-counter');
        if (counter) counter.textContent = `${idx + 1}/${count}`;
        if (track.__lastIdx !== idx) { track.__lastIdx = idx; hapticSelection(); }
      }, 60);
    }, { passive: true });
  });
}

/* Полноэкранный просмотр фото — используем существующий лайтбокс */
let catalogLightboxProductId = null;
function catalogLightboxPhotos() {
  const p = catalogCache.find(x => String(x.id) === String(catalogLightboxProductId));
  return p ? catalogImages(p).map(url => ({ url, review: null })) : [];
}
function openCatalogLightbox(productId, index) {
  catalogLightboxProductId = productId;
  openPhotoLightbox('catalog', 0, index);
}

const WEIGHT_FAQ_HTML = `
  <p>Это стоимость международной доставки куклы из США в Россию. Она рассчитывается с учётом физического и объёмного веса посылки.</p>
  <p>Оплата веса производится после поступления куклы на склад в США, перед её отправкой в Россию.</p>
  <p class="weight-faq-important"><b>Важно:</b> вес — это стоимость международной доставки из США в Россию. Не путайте её со стоимостью доставки по России.</p>
  <h4>Доставка по России</h4>
  <p>Доставка по России осуществляется из Москвы с помощью служб Яндекс, Авито, 5Post и СДЭК.</p>
  <p>Стоимость доставки рассчитывается отдельно и зависит от расстояния до получателя и размера посылки.</p>`;

function toggleWeightFaq() {
  document.getElementById('weight-faq')?.classList.toggle('open');
  hapticSelection();
}

function catalogCardHTML(p) {
  const w = formatCatalogWeight(p);
  const pid = escapeAttr(String(p.id));
  return `
    <article class="catalog-card">
      ${catalogGalleryHTML(p, 'card')}
      <div class="catalog-card-body">
        <div class="catalog-card-title">${escapeHtml(p.name)}</div>
        <div class="catalog-price">${escapeHtml(formatRub(p.price))}</div>
        ${w ? `<div class="catalog-weight">Примерный вес: <b>${escapeHtml(w)}</b></div>` : ''}
        ${p.short_description ? `<div class="catalog-short">${escapeHtml(p.short_description)}</div>` : ''}
        <div class="catalog-actions">
          <button type="button" class="btn btn-secondary" onclick="openCatalogProduct('${pid}')">Подробнее</button>
          <button type="button" class="btn btn-primary" onclick="openCatalogRequest('${pid}')">Оставить заявку</button>
        </div>
      </div>
    </article>`;
}

function renderCatalog() {
  const list = document.getElementById('catalog-list');
  if (!list) return;
  if (!catalogCache.length) {
    list.innerHTML = `<div class="empty-state"><h3>Скоро здесь появятся куклы</h3><p>Загляните чуть позже — мы готовим новые поступления.</p></div>`;
    return;
  }
  list.innerHTML = `<div class="catalog-grid">${catalogCache.map(catalogCardHTML).join('')}</div>`;
  bindCatalogGalleries(list);
  stripAfterInsert(list);
}

async function loadCatalog(isManual) {
  if (catalogLoadInflight) return;
  const list = document.getElementById('catalog-list');
  const btn = document.getElementById('catalog-refresh-btn');
  if (!list) return;
  if (!userId) { list.innerHTML = `<div class="empty-state"><h3>Откройте приложение из Telegram</h3></div>`; return; }
  catalogLoadInflight = true;
  if (isManual) { btn?.classList.add('spinning'); btn?.setAttribute('disabled', ''); }
  if (!catalogLoadedOnce) list.innerHTML = skeletonOrdersHTML(2);
  try {
    const data = await apiFetch('/api/catalog', {}, { timeoutMs: 10000, retries: 1 });
    if (!data?.ok) throw new Error('catalog');
    catalogCache = data.products || [];
    catalogLoadedOnce = true;
    renderCatalog();
  } catch (e) {
    if (!catalogLoadedOnce) {
      list.innerHTML = `<div class="empty-state"><h3>Не удалось загрузить каталог</h3><p>Проверьте соединение и попробуйте ещё раз.</p><button class="btn btn-primary" onclick="loadCatalog(true)">Повторить</button></div>`;
    } else showToast('Не удалось обновить каталог');
  } finally {
    btn?.classList.remove('spinning'); btn?.removeAttribute('disabled');
    catalogLoadInflight = false;
  }
}

function catalogDescriptionHTML(p) {
  const value = String(p.description || p.short_description || '').trim();
  if (!value) return '';
  const id = 'catalog-desc-' + escapeAttr(String(p.id));
  // Always use explicit max-height toggling: works consistently inside Telegram WebView.
  if (value.length <= 220) return `<div class="catalog-desc">${escapeHtml(value)}</div>`;
  return `<div class="catalog-desc catalog-desc-collapsed" id="${id}" data-expanded="false">${escapeHtml(value)}</div><button type="button" class="catalog-desc-toggle" aria-expanded="false" onclick="return window.toggleCatalogDescription('${id}', this)">Читать полностью <span aria-hidden="true">⌄</span></button>`;
}
window.toggleCatalogDescription = function(id, btn) {
  const el = document.getElementById(id);
  if (!el) return false;
  const expanded = el.dataset.expanded !== 'true';
  el.dataset.expanded = expanded ? 'true' : 'false';
  el.classList.toggle('catalog-desc-expanded', expanded);
  el.classList.toggle('catalog-desc-collapsed', !expanded);
  el.style.maxHeight = expanded ? 'none' : '';
  el.style.overflow = expanded ? 'visible' : 'hidden';
  if (btn) {
    btn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    btn.innerHTML = expanded ? 'Свернуть <span aria-hidden="true">⌃</span>' : 'Читать полностью <span aria-hidden="true">⌄</span>';
  }
  if (typeof hapticSelection === 'function') hapticSelection();
  return false;
};
window.selectCatalogSize = function(value, btn) {
  const select = document.getElementById('catalog-selected-size');
  if (!select) return;
  select.value = String(value);
  document.querySelectorAll('#catalog-size-options .catalog-size-option').forEach(el => {
    const active = el.dataset.size === String(value);
    el.classList.toggle('selected', active);
    el.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  const error = document.getElementById('catalog-size-error');
  if (error) error.hidden = true;
  if (typeof hapticSelection === 'function') hapticSelection();
};

function catalogDetailHTML(p) {
  const w = formatCatalogWeight(p);
  const extra = Array.isArray(p.extra_params) ? p.extra_params.filter(x => x && x.label) : [];
  const pid = escapeAttr(String(p.id));
  return `
    <div class="sheet-header">
      <h2>${escapeHtml(p.name)}</h2>
      <button class="sheet-close-btn" onclick="closeSheet()" aria-label="Закрыть"><svg class="icon"><use href="#icon-x"/></svg></button>
    </div>
    ${catalogGalleryHTML(p, 'detail')}
    <div class="catalog-detail-price">${escapeHtml(formatRub(p.price))}</div>
    ${catalogDescriptionHTML(p)}
    ${p.size ? `<div class="info-row"><svg class="icon"><use href="#icon-layers"/></svg>Размер: <b>&nbsp;${escapeHtml(p.size)}</b></div>` : ''}
    ${w ? `<div class="info-row"><svg class="icon"><use href="#icon-package"/></svg>Примерный вес: <b>&nbsp;${escapeHtml(w)}</b></div>` : ''}
    ${extra.map(x => `<div class="info-row"><svg class="icon"><use href="#icon-check"/></svg>${escapeHtml(x.label)}${x.value ? `: <b>&nbsp;${escapeHtml(x.value)}</b>` : ''}</div>`).join('')}
    ${w ? `<div class="catalog-weight-note"><svg class="icon"><use href="#icon-alert-circle"/></svg><span>Вес указан примерно. Итоговая стоимость определяется после взвешивания куклы на складе в США и может отличаться.</span></div>` : ''}
    <div class="help-item weight-faq" id="weight-faq">
      <button type="button" class="help-item-head" onclick="toggleWeightFaq()">
        <svg class="icon"><use href="#icon-help-circle"/></svg>
        <span class="label">Что такое вес?</span>
        <svg class="icon chev"><use href="#icon-chevron-down"/></svg>
      </button>
      <div class="help-item-body">${WEIGHT_FAQ_HTML}</div>
    </div>
    <button type="button" class="btn btn-primary btn-block" style="margin-top:14px" onclick="openCatalogRequest('${pid}')">Оставить заявку</button>
  `;
}

const catalogDetailCache = new Map();          // id → { product, at }
const CATALOG_DETAIL_TTL = 5 * 60 * 1000;
const catalogDetailInFlight = new Map();

function catalogDetailSig(p, withImages) {
  if (withImages) return JSON.stringify(p);
  const copy = { ...p };
  ['images', 'image_url', 'image_count', 'thumbnail', 'thumbnail_url', 'photos'].forEach(k => delete copy[k]);
  return JSON.stringify(copy);
}

/* Дописывает недостающие фото в уже открытую галерею, не трогая первое фото */
function upgradeCatalogGallery(content, product) {
  const gallery = content.querySelector('.cat-gallery.detail');
  const track = gallery?.querySelector('.cat-gallery-track');
  if (!gallery || !track) return false;
  const urls = catalogImages(product);
  const have = Array.from(track.querySelectorAll('img')).map(i => i.getAttribute('src'));
  if (!urls.length) return true;
  const missing = urls.filter(url => !have.includes(url));
  if (!have.length) return false;
  if (!missing.length && have.length === urls.length) return true;
  const pid = escapeAttr(String(product.id));
  missing.forEach(url => {
    const i = urls.indexOf(url);
    track.insertAdjacentHTML('beforeend', `<button type="button" class="cat-slide" onclick="openCatalogLightbox('${pid}', ${i})" aria-label="Фото ${i + 1}">
      <img src="${escapeAttr(url)}" alt="" loading="lazy" decoding="async"></button>`);
  });
  gallery.dataset.count = urls.length;
  gallery.querySelector('.cat-counter')?.remove();
  gallery.querySelector('.cat-dots')?.remove();
  if (urls.length > 1) {
    const idx = Math.max(0, Math.round(track.scrollLeft / Math.max(1, track.clientWidth)));
    gallery.insertAdjacentHTML('beforeend',
      `<div class="cat-counter">${idx + 1}/${urls.length}</div>
       <div class="cat-dots">${urls.map((_, i) => `<span class="cat-dot ${i === idx ? 'active' : ''}"></span>`).join('')}</div>`);
  }
  return true;
}

async function openCatalogProduct(productId) {
  const content = document.getElementById('sheet-catalog-product-content');
  if (!content) return;
  const id = String(productId);
  const listItem = catalogCache.find(p => String(p.id) === id);
  const entry = catalogDetailCache.get(id);
  const shown = entry?.product || listItem;

  content.dataset.pid = id;
  content.innerHTML = shown ? catalogDetailHTML(shown) : skeletonOrdersHTML(1);
  bindCatalogGalleries(content);
  stripAfterInsert(content);
  openSheet('catalog-product');

  if (entry && Date.now() - entry.at < CATALOG_DETAIL_TTL) return;   // свежие данные уже есть
  if (catalogDetailInFlight.has(id)) return;

  const request = apiFetch('/api/catalog/' + encodeURIComponent(id), {}, { timeoutMs: 10000, retries: 1 });
  catalogDetailInFlight.set(id, request);
  try {
    const data = await request;
    if (!data?.ok || !data.product) return;
    const fresh = data.product;
    catalogDetailCache.set(id, { product: fresh, at: Date.now() });
    const idx = catalogCache.findIndex(p => String(p.id) === id);
    if (idx !== -1) catalogCache[idx] = fresh;

    // Пользователь уже закрыл окно или перешёл на другой товар
    if (currentOpenSheetId !== 'catalog-product' || content.dataset.pid !== id) return;
    if (shown && catalogDetailSig(shown, true) === catalogDetailSig(fresh, true)) return;
    if (shown && catalogDetailSig(shown, false) === catalogDetailSig(fresh, false)
        && upgradeCatalogGallery(content, fresh)) return;

    // Изменилось что-то кроме фото (цена, наличие…) — перерисовываем
    const sheet = document.getElementById('sheet-catalog-product');
    const scroll = sheet ? sheet.scrollTop : 0;
    const faqOpen = document.getElementById('weight-faq')?.classList.contains('open');
    const template = document.createElement('template');
    template.innerHTML = catalogDetailHTML(fresh);
    const nextGallery = template.content.querySelector('.cat-gallery.detail');
    const oldTrack = content.querySelector('.cat-gallery.detail .cat-gallery-track');
    let position = 0;
    if (nextGallery && oldTrack && upgradeCatalogGallery(content, fresh)) {
      position = oldTrack.scrollLeft;
      nextGallery.replaceWith(oldTrack.closest('.cat-gallery'));
    }
    content.replaceChildren(template.content);
    if (oldTrack?.isConnected) oldTrack.scrollLeft = position;
    if (faqOpen) document.getElementById('weight-faq')?.classList.add('open');
    bindCatalogGalleries(content);
    stripAfterInsert(content);
    if (sheet) sheet.scrollTop = scroll;
  } catch (e) {
    if (content.dataset.pid !== id) return;
    if (e?.status === 404) {
      catalogDetailCache.delete(id);
      content.innerHTML = `<div class="empty-state"><h3>Эта кукла больше недоступна</h3><p>Возможно, её уже забронировали.</p><button class="btn btn-secondary" onclick="closeSheet()">Закрыть</button></div>`;
      loadCatalog(true);
    } else if (!shown) {
      content.innerHTML = `<div class="empty-state"><h3>Не удалось загрузить</h3><button class="btn btn-primary" onclick="openCatalogProduct('${escapeAttr(id)}')">Повторить</button></div>`;
    }
  } finally {
    if (catalogDetailInFlight.get(id) === request) catalogDetailInFlight.delete(id);
  }
}
function openCatalogRequest(productId) {
  const p = catalogCache.find(x => String(x.id) === String(productId));
  if (!p) { showToast('Кукла недоступна'); loadCatalog(false); return; }
  catalogCurrentProduct = p;
  catalogRequestQty = 1;
  catalogRequestInFlight = false;
  renderCatalogRequestForm();
  openSheet('catalog-request');
}

function renderCatalogRequestForm() {
  const body = document.getElementById('catalog-request-body');
  const p = catalogCurrentProduct;
  if (!body || !p) return;
  body.innerHTML = `
    <div class="catalog-req-product">
      <div class="catalog-req-thumb">${catalogImages(p)[0] ? `<img src="${escapeAttr(catalogImages(p)[0])}" alt="" onerror="this.remove()">` : `<svg class="icon"><use href="#icon-shop"/></svg>`}</div>
      <div style="min-width:0">
        <div class="catalog-req-name">${escapeHtml(p.name)}</div>
        <div class="catalog-req-price">${escapeHtml(formatRub(p.price))}</div>
        ${formatCatalogWeight(p) ? `<div style="font-size:11px;color:var(--text-secondary);margin-top:2px;">Примерный вес: ${escapeHtml(formatCatalogWeight(p))}</div>` : ''}
      </div>
    </div>
    <div class="dollie-section-title" style="margin-bottom:8px">Количество</div>
    <div class="qty-stepper">
      <button type="button" id="catalog-qty-minus" onclick="changeCatalogQty(-1)" aria-label="Меньше">−</button>
      <span class="qty-val" id="catalog-qty-val">${catalogRequestQty}</span>
      <button type="button" id="catalog-qty-plus" onclick="changeCatalogQty(1)" aria-label="Больше">+</button>
    </div>
    <div class="dollie-section-title" style="margin-bottom:8px">Комментарий или пожелание</div>
    <textarea class="review-textarea catalog-req-textarea" id="catalog-comment" maxlength="${CATALOG_MAX_COMMENT}" placeholder="Например: хочу в подарок, удобное время для связи…"></textarea>
    <div class="review-char-count"><span id="catalog-comment-count">0</span>/${CATALOG_MAX_COMMENT}</div>
    <p class="review-form-note">Это заявка, а не оплата. Администратор свяжется с вами в Telegram, чтобы уточнить детали и наличие.</p>
    <button type="button" class="btn btn-primary btn-block" id="catalog-submit-btn" style="margin-top:14px" onclick="submitCatalogRequest(event); return false;">
      <svg class="icon" style="width:16px;height:16px"><use href="#icon-send"/></svg> Отправить заявку
    </button>`;
  const ta = document.getElementById('catalog-comment');
  ta?.addEventListener('input', () => {
    const c = document.getElementById('catalog-comment-count'); if (c) c.textContent = ta.value.length;
  });
  updateCatalogQtyButtons();
}

function updateCatalogQtyButtons() {
  const v = document.getElementById('catalog-qty-val');
  if (v) v.textContent = catalogRequestQty;
  const minus = document.getElementById('catalog-qty-minus');
  const plus = document.getElementById('catalog-qty-plus');
  if (minus) minus.disabled = catalogRequestQty <= 1;
  if (plus) plus.disabled = catalogRequestQty >= CATALOG_MAX_QTY;
}
function changeCatalogQty(delta) {
  const next = Math.max(1, Math.min(CATALOG_MAX_QTY, catalogRequestQty + delta));
  if (next === catalogRequestQty) return;
  catalogRequestQty = next;
  hapticSelection();
  updateCatalogQtyButtons();
}

async function submitCatalogRequest(event) {
  event?.preventDefault?.();
  event?.stopPropagation?.();
  if (catalogRequestInFlight || !catalogCurrentProduct) return;
  if (!userId) { showToast('Откройте приложение из Telegram'); return; }
  catalogRequestInFlight = true;
  const btn = document.getElementById('catalog-submit-btn');
  const comment = (document.getElementById('catalog-comment')?.value || '').trim();
    const sizeControl = document.getElementById('catalog-selected-size');
    if (sizeControl && !sizeControl.value) { const err = document.getElementById('catalog-size-error'); if (err) err.hidden = false; showToast('Выберите размер'); catalogRequestInFlight = false; return; }
  if (btn) { btn.disabled = true; btn.textContent = 'Отправляем…'; }
  try {
    // Telegram ID НЕ передаём — сервер берёт его из подписанного initData.
    const res = await apiPost('/api/catalog/requests', {
      product_id: catalogCurrentProduct.id,
      quantity: catalogRequestQty,
      comment,
    });
    if (!res?.ok) {
      const messages = {
        product_unavailable: 'Эта кукла больше недоступна',
        invalid_quantity: `Количество — от 1 до ${CATALOG_MAX_QTY}`,
        comment_too_long: `Комментарий не длиннее ${CATALOG_MAX_COMMENT} символов`,
        too_many_requests: 'Слишком много заявок подряд. Попробуйте чуть позже',
        consent_required: 'Сначала примите условия использования',
        unauthorized: 'Откройте приложение из Telegram',
      };
      showToast(messages[res?.error] || 'Не удалось отправить заявку. Попробуйте ещё раз');
      hapticNotification('error');
      if (res?.error === 'product_unavailable') { closeSheet(); loadCatalog(false); }
      if (btn) { btn.disabled = false; btn.innerHTML = '<svg class="icon" style="width:16px;height:16px"><use href="#icon-send"/></svg> Отправить заявку'; }
      return;
    }
    hapticNotification('success');
    document.getElementById('catalog-request-body').innerHTML = `
      <div class="empty-state" style="padding-top:10px;">
        <div class="review-prompt-icon" style="margin:0 auto 12px;"><svg class="icon"><use href="#icon-check"/></svg></div>
        <h3>Заявка отправлена</h3>
        <p>Заявка отправлена. Мы свяжемся с вами для уточнения деталей.</p>
        <p style="margin-top:-8px;font-size:11.5px;">Номер заявки: <b>${escapeHtml(res.request?.id || '')}</b></p>
        <button class="btn btn-primary btn-block" onclick="closeSheet()">Хорошо</button>
      </div>`;
    loadNotifications(false);
  } catch (e) {
    showToast('Нет соединения. Попробуйте ещё раз');
    hapticNotification('error');
    if (btn) { btn.disabled = false; btn.innerHTML = '<svg class="icon" style="width:16px;height:16px"><use href="#icon-send"/></svg> Отправить заявку'; }
  } finally {
    catalogRequestInFlight = false;
  }
}

/* ============ ФОРТУНА ============
   Результат определяет только сервер (POST /api/fortune/spin); анимация лишь
   доезжает до сектора, который вернул сервер. Ограничение «1 раз в сутки» —
   только серверное. Все изображения — SVG-символы из общего набора
   (dl-coin, dl-coin-2, dl-coin-5, dl-coin-100, dl-medal-500, dl-secret-doll,
   dl-fortune, icon-fortune), без эмодзи. */

/* ---------- SVG-компоненты (один источник разметки для всех мест) ---------- */
const DL_REWARD_ICON = {
  dollies_1: 'dl-coin', dollies_2: 'dl-coin-2', dollies_5: 'dl-coin-5',
  dollies_100: 'dl-coin-100', dollies_500: 'dl-medal-500', secret_doll: 'dl-secret-doll',
};
function DLIcon(symbolId, cls) {
  return `<svg class="dl-ico ${cls || ''}" viewBox="0 0 48 48" aria-hidden="true"><use href="#${symbolId}"/></svg>`;
}
const DollieIcon     = cls => DLIcon('dl-coin', cls);
const Reward100Icon  = cls => DLIcon('dl-coin-100', cls);
const Reward500Icon  = cls => DLIcon('dl-medal-500', cls);
const SecretDollIcon = cls => DLIcon('dl-secret-doll', cls);
const FortuneIcon    = cls => DLIcon('dl-fortune', cls);
const RewardIcon     = (key, cls) => DLIcon(DL_REWARD_ICON[key] || 'dl-coin', cls);

function FortunePointer() {
  return `<svg class="fw-pointer" viewBox="0 0 40 52" aria-hidden="true">
    <path d="M20 50C15 39 6 31 6 20a14 14 0 0 1 28 0c0 11-9 19-14 30z" fill="url(#dlg-pointer)" stroke="#FFFFFF" stroke-width="2.6" stroke-linejoin="round"/>
    <circle cx="20" cy="20" r="5.6" fill="#FFFFFF"/>
    <path d="M12.5 15.5a8.5 8.5 0 0 1 4.5-4.4" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-opacity=".7"/>
  </svg>`;
}
function FortuneCenter(enabled) {
  return `<button type="button" class="fw-center" id="fw-center" ${enabled ? '' : 'disabled'} onclick="spinFortune()" aria-label="Крутить">
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="48" fill="#FFFFFF" filter="url(#dlf-soft)"/>
      <circle cx="50" cy="50" r="41" fill="url(#dlg-center)"/>
      <circle cx="50" cy="50" r="35" fill="none" stroke="#FFFFFF" stroke-opacity=".55" stroke-width="1.4" stroke-dasharray="2 4"/>
      <path d="M22 41a29 29 0 0 1 17-17" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" stroke-opacity=".5"/>
      <text x="50" y="52" font-family="Fraunces, Georgia, serif" font-style="italic" font-weight="600" font-size="42" fill="#FFFFFF" text-anchor="middle" dominant-baseline="central">D</text>
    </svg>
  </button>`;
}

/* Порядок секторов по часовой стрелке от указателя */
const FORTUNE_WHEEL_ORDER = ['dollies_1', 'dollies_100', 'dollies_2', 'secret_doll', 'dollies_5', 'dollies_500'];
const FORTUNE_SEG = 360 / FORTUNE_WHEEL_ORDER.length;
const FORTUNE_SECTOR_STYLE = {
  dollies_1:   { fill: 'url(#dlg-seg-a)',    caption: '1',      color: '#B9577B', size: 64 },
  dollies_2:   { fill: 'url(#dlg-seg-a)',    caption: '2',      color: '#B9577B', size: 66 },
  dollies_5:   { fill: 'url(#dlg-seg-a)',    caption: '',       color: '#B9577B', size: 70 },
  dollies_100: { fill: 'url(#dlg-seg-b)',    caption: '',       color: '#B9577B', size: 74 },
  dollies_500: { fill: 'url(#dlg-seg-gold)', caption: '',       color: '#8F5F14', size: 80 },
  secret_doll: { fill: 'url(#dlg-seg-doll)', caption: 'Secret', color: '#7A3F62', size: 74 },
};

function FortuneWheel(enabled) {
  const C = 200, R = 176;
  const p = (deg, r) => { const a = (deg - 90) * Math.PI / 180; return [(C + r * Math.cos(a)).toFixed(2), (C + r * Math.sin(a)).toFixed(2)]; };
  const bulbs = Array.from({ length: 24 }, (_, i) => {
    const [x, y] = p(i * 15 + 7.5, 189);
    return `<circle class="fw-bulb ${i % 2 ? 'odd' : 'even'}" cx="${x}" cy="${y}" r="3.7" fill="${i % 2 ? '#FFF3D6' : '#FFFFFF'}" stroke="#FFFFFF" stroke-opacity=".6" stroke-width="1"/>`;
  }).join('');
  const sectors = FORTUNE_WHEEL_ORDER.map((key, i) => {
    const st = FORTUNE_SECTOR_STYLE[key];
    const a0 = i * FORTUNE_SEG, a1 = a0 + FORTUNE_SEG, mid = a0 + FORTUNE_SEG / 2;
    const [x0, y0] = p(a0, R), [x1, y1] = p(a1, R);
    return `
      <path d="M${C} ${C}L${x0} ${y0}A${R} ${R} 0 0 1 ${x1} ${y1}Z" fill="${st.fill}"/>
      <g transform="rotate(${mid} ${C} ${C})">
        <use href="#${DL_REWARD_ICON[key]}" x="${C - st.size / 2}" y="${C - 118 - st.size / 2}" width="${st.size}" height="${st.size}"/>
        ${st.caption ? `<text x="${C}" y="${C - 72}" font-size="${st.caption.length > 3 ? 12 : 14}" fill="${st.color}" text-anchor="middle" dominant-baseline="central" letter-spacing=".4">${st.caption}</text>` : ''}
      </g>`;
  }).join('');
  const spokes = FORTUNE_WHEEL_ORDER.map((_, i) => { const [x, y] = p(i * FORTUNE_SEG, R); return `<line x1="${C}" y1="${C}" x2="${x}" y2="${y}" stroke="#FFFFFF" stroke-width="3"/>`; }).join('');
  return `
    <div class="fw" id="fortune-wheel-wrap">
      <svg class="fw-layer" viewBox="0 0 400 400" aria-hidden="true">
        <circle cx="${C}" cy="${C}" r="197" fill="url(#dlg-rim)" filter="url(#dlf-soft)"/>
        <circle cx="${C}" cy="${C}" r="182" fill="none" stroke="#FFFFFF" stroke-opacity=".55" stroke-width="1.5"/>
        ${bulbs}
        <circle cx="${C}" cy="${C}" r="${R + 2}" fill="#FFFFFF"/>
      </svg>
      <svg class="fw-layer fw-rotor" id="fortune-wheel" viewBox="0 0 400 400" style="transform:rotate(${fortuneWheelRotation}deg)" aria-label="Колесо Фортуны" role="img">
        ${sectors}
        ${spokes}
        <circle cx="${C}" cy="${C}" r="${R}" fill="none" stroke="#FFFFFF" stroke-width="2.5"/>
        <circle cx="${C}" cy="${C}" r="58" fill="#FFFFFF" fill-opacity=".55"/>
      </svg>
      ${FortuneCenter(enabled)}
      ${FortunePointer()}
    </div>`;
}

/* ---------- Состояние ---------- */
let fortuneStatus = null;
let fortuneReturnTab = 'home';
let fortuneWheelRotation = 0;
let fortuneSpinInFlight = false;
let fortuneCountdownTimer = null;
let fortuneClockOffset = 0;   // серверное время − локальное: отсчёт идёт по часам сервера

function fortuneNow() { return Date.now() + fortuneClockOffset; }
function syncFortuneClock(serverIso) {
  const t = new Date(serverIso).getTime();
  if (isFinite(t)) fortuneClockOffset = t - Date.now();
}

function isFortuneScreenOpen() {
  return !!document.getElementById('tab-fortune')?.classList.contains('active');
}
function openFortune() {
  const active = document.querySelector('.tab-screen.active');
  const name = active ? active.id.replace('tab-', '') : 'home';
  if (name !== 'fortune') fortuneReturnTab = name;
  switchTab('fortune');
}
function closeFortune() { switchTab(fortuneReturnTab || 'home'); }

const FORTUNE_LABELS = {
  dollies_1: '1 Dollie', dollies_2: '2 Dollies', dollies_5: '5 Dollies',
  dollies_100: '100 Dollies', dollies_500: '500 Dollies', secret_doll: 'Secret Doll',
};
function fortuneRewardInfo(key) {
  const s = (fortuneStatus?.rewards || []).find(r => r.key === key);
  return { key, label: s?.label || FORTUNE_LABELS[key] || key, probability: s?.probability, amount: s?.amount };
}
function fortunePrizeText(reward) {
  if (!reward) return '';
  if (reward.type === 'secret_doll') return 'Secret Doll';
  return `+${reward.amount} ${reward.amount === 1 ? 'Dollie' : 'Dollies'}`;
}
function fortuneRewardKey(reward) {
  return reward?.key || (reward?.type === 'secret_doll' ? 'secret_doll' : `dollies_${reward?.amount}`);
}

function fortuneNextLabel(iso) {
  const d = new Date(iso);
  if (!iso || isNaN(d)) return 'завтра';
  return 'завтра в ' + d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
}
function fortuneCountdownText(iso) {
  const ms = new Date(iso).getTime() - fortuneNow();
  if (!isFinite(ms) || ms <= 0) return 'Попытка уже доступна';
  const h = Math.floor(ms / 3600000), m = Math.floor((ms % 3600000) / 60000);
  const at = new Date(iso).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  return `в ${at} · осталось ` + (h > 0 ? `${h} ч ${String(m).padStart(2, '0')} мин` : `${Math.max(1, m)} мин`);
}

/* ---------- Отрисовка ---------- */
function renderFortuneEntry() {
  const st = fortuneStatus;
  const ready = !!(st && st.enabled && st.available);
  const sub = document.getElementById('fortune-entry-sub');
  if (sub) {
    sub.classList.toggle('ready', ready);
    sub.textContent = !st ? 'Ежедневный бесплатный подарок'
      : (!st.enabled ? 'Скоро вернётся' : (st.available_attempts > 0 ? `Доступно попыток: ${st.available_attempts}` : 'Следующая попытка — ' + fortuneNextLabel(st.next_spin_at)));
  }
  const dot = document.getElementById('fortune-entry-dot');
  if (dot) dot.hidden = !ready;
  const headerBtn = document.getElementById('fortune-header-btn');
  if (headerBtn) {
    headerBtn.classList.toggle('ready', ready);
    headerBtn.setAttribute('aria-label', ready ? 'Фортуна — попытка доступна' : 'Фортуна');
  }
  const headerDot = document.getElementById('fortune-header-dot');
  if (headerDot) headerDot.hidden = !ready;
}

function renderFortune() {
  const box = document.getElementById('fortune-content');
  if (!box) return;
  clearInterval(fortuneCountdownTimer);
  const st = fortuneStatus;
  if (!st) return;
  if (!st.enabled) {
    box.innerHTML = `<div class="empty-state">${FortuneIcon('empty-illustration')}<h3>Фортуна временно недоступна</h3><p>Загляни чуть позже — колесо скоро снова закрутится.</p></div>`;
    return;
  }
  const action = st.available ? `
      <button type="button" class="btn btn-primary btn-block fortune-spin-btn" id="fortune-spin-btn" onclick="spinFortune()">
        <svg class="icon"><use href="#icon-fortune"/></svg> Крутить
      </button>
      <div class="fortune-hint">Доступно попыток: <b>${Number(st.available_attempts || 0)}</b>${st.bonus_spins ? ` · бонусных: ${Number(st.bonus_spins)}` : ''}</div>
      <div class="fortune-attempt-info"><span class="info-dot">i</span><span><b>Ежедневная попытка не переносится.</b> Если сегодня не зайти в приложение, она сгорит в 00:00 МСК.</span></div>`
    : `
      <div class="fortune-used">Сегодняшняя попытка использована</div>
      ${st.last_reward ? `<div class="fortune-today-prize">${RewardIcon(fortuneRewardKey(st.last_reward))}${escapeHtml(fortunePrizeText(st.last_reward))}</div>` : ''}
      <button type="button" class="btn btn-block fortune-spin-btn" disabled>Следующее вращение завтра</button>
      <div class="fortune-countdown" id="fortune-countdown">${escapeHtml(fortuneCountdownText(st.next_spin_at))}</div>
      <div class="fortune-attempt-info"><span class="info-dot">i</span><span><b>Ежедневная попытка не переносится.</b> Если сегодня не зайти в Mini App, она сгорит в 00:00 МСК.</span></div>`;
  const prizes = Object.keys(FORTUNE_LABELS).map(key => `
      <div class="fortune-prize ${key === 'dollies_500' || key === 'secret_doll' ? 'rare' : ''}">
        ${RewardIcon(key)}<div class="t">${escapeHtml(fortuneRewardInfo(key).label)}</div>
      </div>`).join('');
  box.innerHTML = `
    <div class="fortune-stage">
      ${FortuneWheel(st.available)}
      ${action}
    </div>
    <div class="dollie-section" style="margin-top:20px">
      <div class="dollie-section-title">Награды</div>
      <div class="fortune-prizes">${prizes}</div>
    </div>
    <div class="fortune-rules-link">
      <button type="button" class="text-link" onclick="openFortuneRules()">Правила акции и вероятности <svg class="icon"><use href="#icon-chevron-right"/></svg></button>
    </div>`;
  if (!st.available && st.next_spin_at) {
    fortuneCountdownTimer = setInterval(() => {
      const el = document.getElementById('fortune-countdown');
      if (!el || !isFortuneScreenOpen()) { clearInterval(fortuneCountdownTimer); return; }
      if (new Date(st.next_spin_at).getTime() <= fortuneNow()) { clearInterval(fortuneCountdownTimer); loadFortuneStatus(); return; }
      el.textContent = fortuneCountdownText(st.next_spin_at);
    }, 20000);
  }
}

let fortuneStatusInflight = false;
async function loadFortuneStatus(opts) {
  const { silent = false, offer = false } = opts || {};
  if (fortuneSpinInFlight || fortuneStatusInflight) return;
  const box = document.getElementById('fortune-content');
  if (!userId) {
    if (box && !silent) box.innerHTML = `<div class="empty-state"><h3>Откройте приложение из Telegram</h3></div>`;
    return;
  }
  fortuneStatusInflight = true;
  if (!fortuneStatus && box && !silent) box.innerHTML = skeletonOrdersHTML(2);
  try {
    const data = await apiFetch('/api/fortune/status', {}, { timeoutMs: 10000, retries: 1 });
    if (!data?.ok) throw new Error('fortune');
    if (data.server_time) syncFortuneClock(data.server_time);
    fortuneStatus = { ...data, available_attempts: Number(data.available_attempts ?? ((data.free_spin_available ? 1 : 0) + Number(data.bonus_attempts || data.bonus_spins || 0))), bonus_spins: Number(data.bonus_spins ?? data.bonus_attempts ?? 0) };
    renderFortuneEntry();
    if (isFortuneScreenOpen()) renderFortune();
    if (offer) setTimeout(() => maybeOfferFortune(), 1400);
  } catch (e) {
    if (box && !silent && !fortuneStatus) {
      box.innerHTML = `<div class="empty-state"><h3>Не удалось загрузить Фортуну</h3><p>Проверьте соединение и попробуйте ещё раз.</p><button class="btn btn-primary" onclick="loadFortuneStatus()">Повторить</button></div>`;
    }
  } finally {
    fortuneStatusInflight = false;
  }
}

/* ---------- Вращение ---------- */
function setFortuneWheel(deg, transition) {
  const el = document.getElementById('fortune-wheel');
  if (!el) return;
  el.style.transition = transition;
  el.style.transform = `rotate(${deg}deg)`;
}
const fortuneSleep = ms => new Promise(r => setTimeout(r, ms));

const FORTUNE_ERRORS = {
  already_spun_today: 'Сегодняшняя попытка уже использована',
  fortune_unavailable: 'Фортуна сейчас недоступна',
  consent_required: 'Сначала примите условия использования',
  user_not_found: 'Не удалось найти ваш профиль. Перезапустите приложение',
  unauthorized: 'Откройте приложение из Telegram',
  invalid_configuration: 'Фортуна временно на настройке. Попробуйте позже',
  internal_error: 'Что-то пошло не так. Попробуйте ещё раз',
};

async function spinFortune() {
  if (fortuneSpinInFlight || !fortuneStatus?.available) return;
  fortuneSpinInFlight = true;
  const btn = document.getElementById('fortune-spin-btn');
  const center = document.getElementById('fw-center');
  const wrap = document.getElementById('fortune-wheel-wrap');
  if (btn) { btn.disabled = true; btn.innerHTML = '<svg class="icon"><use href="#icon-fortune"/></svg> Крутим…'; }
  if (center) center.disabled = true;
  wrap?.classList.add('spinning');
  hapticImpact('medium');

  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // 1) Пока ждём сервер — колесо только разгоняется. Результат ещё неизвестен.
  let waiting = true, stepEnd = Date.now() + 900, spinTimer = null;
  fortuneWheelRotation += 360;
  setFortuneWheel(fortuneWheelRotation, 'transform 0.9s cubic-bezier(.5,0,1,1)');
  const keepSpinning = () => {
    if (!waiting) return;
    fortuneWheelRotation += 360;
    setFortuneWheel(fortuneWheelRotation, 'transform 0.45s linear');
    stepEnd = Date.now() + 450;
    spinTimer = setTimeout(keepSpinning, 450);
  };
  spinTimer = setTimeout(keepSpinning, 900);

  let res;
  try { res = await apiPost('/api/fortune/spin', {}); }   // тело пустое: всё решает сервер
  catch (e) { res = { ok: false, error: 'network' }; }
  waiting = false;
  clearTimeout(spinTimer);
  await fortuneSleep(Math.max(0, stepEnd - Date.now()));

  if (!res?.ok || !res.reward) {
    fortuneWheelRotation += 40;
    setFortuneWheel(fortuneWheelRotation, 'transform 0.9s cubic-bezier(.1,.7,.2,1)');
    wrap?.classList.remove('spinning');
    hapticNotification('error');
    showToast(res?.error === 'network' ? 'Нет соединения. Попробуйте ещё раз' : (FORTUNE_ERRORS[res?.error] || FORTUNE_ERRORS.internal_error));
    fortuneSpinInFlight = false;
    await loadFortuneStatus();
    if (fortuneStatus?.available) renderFortune();
    return;
  }
  if (res.server_time) syncFortuneClock(res.server_time);

  // 2) Сервер вернул награду — докручиваем колесо ровно до её сектора.
  const key = fortuneRewardKey(res.reward);
  const idx = Math.max(0, FORTUNE_WHEEL_ORDER.indexOf(key));
  const target = (360 - (idx * FORTUNE_SEG + FORTUNE_SEG / 2)) % 360;
  const jitter = (Math.random() - 0.5) * FORTUNE_SEG * 0.55;   // косметика внутри того же сектора
  const current = ((fortuneWheelRotation % 360) + 360) % 360;
  const delta = (((target + jitter - current) % 360) + 360) % 360;
  fortuneWheelRotation += 360 * 4 + delta;
  const duration = reduced ? 300 : 4400;
  setFortuneWheel(fortuneWheelRotation, `transform ${duration}ms cubic-bezier(.12,.67,.15,1)`);
  await fortuneSleep(duration + 250);
  wrap?.classList.remove('spinning');

  // 3) Фактическая награда; баланс — из ответа сервера.
  fortuneStatus = { ...fortuneStatus, available: Number(res.available_attempts ?? res.bonus_attempts ?? 0) > 0, available_attempts: Number(res.available_attempts ?? res.bonus_attempts ?? 0), bonus_spins: Number(res.bonus_spins ?? res.bonus_attempts ?? 0), next_spin_at: res.next_spin_at, last_reward: res.reward, last_spin_at: new Date(fortuneNow()).toISOString() };
  if (res.reward.type === 'dollies' && typeof res.balance === 'number') {
    loyaltyBalance = res.balance;
    updateLoyaltyBalanceUI();
  }
  fortuneSpinInFlight = false;
  renderFortune();
  renderFortuneEntry();
  openFortuneResult(res);
  hapticNotification('success');
  loadLoyalty();
  loadNotifications(false);
  if (dollieHistoryLoadedOnce) loadLoyaltyHistory(true);
}

/* ---------- Окна ---------- */
function openFortuneResult(res) {
  const body = document.getElementById('sheet-fortune-result-content');
  if (!body) return;
  const r = res.reward;
  const balance = typeof res.balance === 'number'
    ? `<div class="fortune-result-balance">Баланс обновлён · <b>${Number(res.balance)} Dollies</b></div>` : '';
  let html;
  if (r.type === 'secret_doll') {
    html = `
      <div class="fortune-result">
        <div class="fortune-result-art doll">${SecretDollIcon()}</div>
        <h3>Секретная кукла</h3>
        <div class="lead">Ты получил особенный подарок.</div>
        <div class="fortune-result-note">Подарок уже закреплён за твоим аккаунтом. Администратор DollieLand свяжется с тобой в Telegram, чтобы договориться о получении.</div>
        <button type="button" class="btn btn-primary btn-block" style="margin-top:16px" onclick="closeSheet()">Чудесно</button>
        <button type="button" class="btn btn-secondary btn-block" onclick="closeSheet(); openSheet('contact');">Написать DollieLand</button>
      </div>`;
  } else {
    const amount = Number(r.amount) || 0;
    const key = fortuneRewardKey(r);
    const title = amount >= 500 ? 'Главная награда' : (amount >= 100 ? 'Большая награда' : 'Поздравляем');
    html = `
      <div class="fortune-result">
        <div class="fortune-result-art ${amount >= 500 ? 'gold' : ''}">${RewardIcon(key)}</div>
        <h3>${title}</h3>
        <div class="fortune-result-amount ${amount >= 500 ? 'gold' : ''}">+${amount} ${amount === 1 ? 'Dollie' : 'Dollies'}</div>
        ${balance}
        <button type="button" class="btn btn-primary btn-block" style="margin-top:18px" onclick="closeSheet()">Отлично</button>
        <button type="button" class="btn btn-secondary btn-block" onclick="closeSheet(); openDolliesSheet();">Мои Dollies</button>
      </div>`;
  }
  body.innerHTML = `
    <div class="sheet-header"><h2>Фортуна</h2>
      <button class="sheet-close-btn" onclick="closeSheet()" aria-label="Закрыть"><svg class="icon"><use href="#icon-x"/></svg></button>
    </div>${html}`;
  openSheet('fortune-result');
}

function openFortuneRules() {
  const body = document.getElementById('fortune-rules-content');
  if (!body) return;
  const odds = Object.keys(FORTUNE_LABELS).map(key => {
    const info = fortuneRewardInfo(key);
    return `<tr><td><span class="row">${RewardIcon(key)}${escapeHtml(info.label)}</span></td><td>${escapeHtml(String(info.probability ?? '—').replace('.', ','))} %</td></tr>`;
  }).join('');
  body.innerHTML = `
    <div class="fortune-rules">
      <p>«Фортуна» — бесплатная промо-механика DollieLand. Для участия не нужно ничего покупать или платить, Dollies за вращение не списываются, дополнительные попытки не продаются.</p>
      <p>Каждый пользователь Telegram может сделать <b>одно вращение в сутки</b>. Сутки считаются по московскому времени: новая попытка появляется в 00:00 МСК.</p>
      <p>Ежедневная попытка не накапливается: если не зайти в Mini App в этот день, она сгорает и не переносится на следующий.</p>
      <p>Результат определяется на сервере случайным образом с вероятностями, указанными ниже. Анимация колеса только показывает уже определённый результат.</p>
      <p>Выигранные Dollies сразу зачисляются на баланс Dollie Club и действуют по его правилам, включая срок действия.</p>
      <p>Secret Doll закрепляется за аккаунтом победителя. Администратор свяжется с победителем, чтобы согласовать получение приза.</p>
      <p>DollieLand вправе изменять вероятности и набор призов или приостановить акцию. Актуальные условия всегда опубликованы в этом разделе.</p>
      <h4>Вероятности</h4>
      <table class="fortune-odds">${odds}</table>
      <button type="button" class="btn btn-secondary btn-block" style="margin-top:16px" onclick="openConsentDocsSheet()">Документы и соглашения</button>
    </div>`;
  openSheet('fortune-rules');
}

/* Предложение покрутить при входе: не чаще одного раза в календарный день
   по московскому времени. Закрытие окна не позволяет повторно показать его
   при следующем запуске приложения в тот же день. */
let fortuneOfferShown = false;
function fortuneOfferDayKey() {
  try {
    const iso = fortuneStatus?.server_time;
    const d = iso ? new Date(iso) : new Date();
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Moscow', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
  } catch (_) {
    return new Date().toISOString().slice(0, 10);
  }
}
function maybeOfferFortune(attempt) {
  attempt = attempt || 0;
  const st = fortuneStatus;
  // Ежедневная бесплатная попытка — поле free_spin_available (daily_available сервер не отдаёт)
  if (fortuneOfferShown || !st?.enabled || !st.free_spin_available) return;
  const offerKey = `dollieland_fortune_offer_${fortuneOfferDayKey()}`;
  try {
    if (localStorage.getItem(offerKey) === '1') return;
  } catch (_) {}
  const busy = !consentAccepted || isFortuneScreenOpen() || lightboxOpen || reviewPromptOpen
    || window.__dlInstallOfferPending
    || isTypingField(document.activeElement)
    || document.getElementById('tab-search')?.classList.contains('active')
    || !!document.querySelector('.bottom-sheet.open')
    || document.getElementById('consent-gate')?.classList.contains('open')
    || !!document.getElementById('preloader') && !document.getElementById('preloader').classList.contains('hidden');
  if (busy) {
    if (attempt < 60) setTimeout(() => maybeOfferFortune(attempt + 1), 3000);   // ждём до ~3 минут
    return;
  }
  fortuneOfferShown = true;
  try { localStorage.setItem(offerKey, '1'); } catch (_) {}
  const prizes = document.getElementById('fortune-offer-prizes');
  if (prizes) prizes.innerHTML = Object.keys(FORTUNE_LABELS).map(k => RewardIcon(k)).join('');
  openSheet('fortune-offer');
}
function acceptFortuneOffer() {
  closeSheet();
  openFortune();
}

/* Track / Contact / Help / Toast */
async function trackOrder() {
  const input = document.getElementById('track-input').value.trim();
  const result = document.getElementById('track-result');
  if (!input) { showToast('Введите номер заказа'); return; }
  result.innerHTML = skeletonOrdersHTML(1);
  try {
    const data = await apiFetch('/api/order_status', { order_id: input }, { timeoutMs: 10000, retries: 1 });
    if (data.ok && data.order) {
      result.innerHTML = orderCardHTML(data.order);
      stripAfterInsert(result);
      if (!ordersCache.find(o => String(o.id) === String(data.order.id))) {
        ordersCache = [...ordersCache, data.order];
        renderOrdersList();
      }
      hapticNotification('success');
    } else {
      result.innerHTML = `<div class="empty-state"><h3>Заказ не найден</h3><p>Проверьте номер или напишите <b>@Darielune</b>.</p></div>`;
    }
  } catch (e) {
    result.innerHTML = `<div class="empty-state"><h3>Ошибка соединения</h3></div>`;
  }
}

function callAdmin() {
  if (tg) {
    tg.sendData(JSON.stringify({ action: 'call_admin' }));
    showToast('Администратор уведомлён');
    hapticNotification('success');
  } else window.open('https://t.me/Darielune', '_blank');
}

const HELP_DATA = [
  { id: 'shipping', label: 'Как работает доставка', icon: 'truck', body: 'Куклы заказываются у продавцов в США или Китае, затем едут на наш склад, а после — к вам в Россию. Доставка из США обычно 4–5 недель, из Китая — 3–4 недели.' },
  { id: 'statuses', label: 'Что означает статус заказа', icon: 'help-circle', body: STATUS_STEPS.map((s, i) => `${i + 1}. ${escapeHtml(s.label)}`).join('<br>') },
  { id: 'pay-weight', label: 'Как оплатить вес', icon: 'alert-circle', body: 'Когда кукла прибывает на склад, мы взвешиваем посылку и присылаем итоговую сумму. Оплата — через администратора в чате с ботом.' },
  { id: 'shipping-time', label: 'Когда заказ будет отправлен', icon: 'clock', body: 'Отправка в Россию происходит сразу после оплаты веса.' },
  { id: 'stuck-status', label: 'Что делать, если статус не меняется', icon: 'refresh', body: 'Международная логистика иногда идёт с задержками. Напишите нам, и мы уточним актуальную информацию.' }
];

function renderHelpList() {
  const container = document.getElementById('help-list');
  if (!container) return;
  container.innerHTML = HELP_DATA.map(item => `
    <div class="help-item" id="help-item-${escapeAttr(item.id)}">
      <button class="help-item-head" onclick="toggleHelpItem('${escapeAttr(item.id)}')">
        <svg class="icon"><use href="#icon-${escapeAttr(item.icon)}"/></svg>
        <span class="label">${escapeHtml(item.label)}</span>
        <svg class="icon chev"><use href="#icon-chevron-down"/></svg>
      </button>
      <div class="help-item-body">${item.body}</div>
    </div>
  `).join('') + `
    <button class="menu-item" style="border-radius:var(--r-md);box-shadow:var(--shadow-soft);margin-top:4px" onclick="closeSheet(); openSheet('contact');">
      <svg class="icon"><use href="#icon-message-circle"/></svg>
      <span class="label">Связаться с DollieLand</span>
      <svg class="icon chev"><use href="#icon-chevron-right"/></svg>
    </button>`;
  stripAfterInsert(container);
}

function toggleHelpItem(id) {
  document.getElementById('help-item-' + id).classList.toggle('open');
  hapticSelection();
}

let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

document.getElementById('track-input')?.addEventListener('keydown', e => { if (e.key === 'Enter') trackOrder(); });


/* ============ ПОИСК ДЛЯ МЕНЯ ============
   Только интерфейс раздела. Все запросы к API — те же, что и раньше:
   /api/me/search_requests (GET, POST), /<id> (GET, PATCH), /<id>/images,
   /<id>/results/<rid>/open|select|reject, /<id>/more, /<id>/delete. */
let searchRequestsCache = [];
let searchCurrent = null;
let searchFormType = null;          // null | 'specific' | 'similar' | 'edit' | 'loading'
let searchSelectedFiles = [];
let searchViewRevision = 0;
function resetSearchFiles() {
  ++searchViewRevision;
  searchSelectedFiles.forEach(srRevokePreview);
  searchSelectedFiles = [];
}
let searchReturnTab = 'catalog';
let searchLightboxList = [];
const srGalleries = {};
let srDollies = { use: false, balance: null, rate: 100, cap: 300, price: 0, resultId: null };

const SEARCH_STATUS_LABELS = {
  NEW: 'Запрос создан', SEARCHING: 'Ищем варианты', FOUND: 'Найден вариант',
  WAITING_USER: 'Ждём вашего решения', MORE_SEARCH: 'Ищем другие варианты',
  SELECTED: 'Вариант выбран', ORDERED: 'Заказ оформлен', CLOSED: 'Запрос закрыт'
};
const SEARCH_BRANDS = ['Monster High', 'Bratz', 'Barbie', 'Ever After High', 'Rainbow High', 'Shadow High', 'Другое'];
const SEARCH_CONDITIONS = [['new', 'Новая'], ['like_new', 'Как новая'], ['good', 'Хорошее'], ['minor_defects', 'Можно с небольшими дефектами'], ['any', 'Неважно']];
const SEARCH_COMPLETENESS = [['full', 'Полная'], ['prefer_full', 'Желательно полная'], ['any', 'Неважно']];
const SEARCH_URGENCY = [['not_urgent', 'Не срочно'], ['normal', 'Обычный поиск'], ['notify_fast', 'Если появится — сообщите сразу']];
const SEARCH_FEATURES = [['face', 'Лицо'], ['hair', 'Волосы'], ['clothing', 'Одежда'], ['style', 'Стиль'], ['colors', 'Цветовая гамма'], ['outfit', 'Образ'], ['all', 'Всё вместе']];
const SEARCH_MAX_PHOTOS = 8;
const SEARCH_DELETE_REASONS = [['not_relevant', 'Уже неактуально'], ['found_myself', 'Нашла сама'], ['too_expensive', 'Не подходит по цене'], ['changed_mind', 'Передумала'], ['other', 'Другое']];
const SEARCH_REJECT_REASONS = [['price', 'Слишком дорого'], ['condition', 'Не подходит состояние'], ['completeness', 'Не та комплектация'], ['other_doll', 'Хочу другую куклу'], ['other', 'Другое']];

/* ---------- Утилиты ---------- */
function searchDate(iso) {
  if (!iso) return '';
  const d = new Date(iso); if (isNaN(d)) return '';
  return d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
}
function searchStatus(status) { return SEARCH_STATUS_LABELS[status] || status || ''; }
function srRub(n) { return (Math.round(Number(n) || 0)).toLocaleString('ru-RU') + ' ₽'; }
function srIcon(id, cls) { return `<svg class="icon ${cls || ''}"><use href="#icon-${id}"/></svg>`; }
function srStage(status) {
  if (status === 'CLOSED') return 'closed';
  if (status === 'FOUND' || status === 'WAITING_USER') return 'action';
  if (status === 'SELECTED' || status === 'ORDERED') return 'done';
  return 'search';
}
function srChip(r) {
  return `<span class="sr-chip ${srStage(r.status)}"><span class="sr-chip-dot"></span>${escapeHtml(searchStatus(r.status))}</span>`;
}
function srTitle(r) {
  return r.title || r.character || (r.type === 'similar' ? 'Похожая кукла' : 'Поиск куклы');
}
function srActive(r) { return !['CLOSED', 'ORDERED', 'SELECTED'].includes(r.status); }
function srEditable(r) { return !['CLOSED', 'ORDERED', 'SELECTED'].includes(r.status); }
function srDeletable(r) { return !['CLOSED', 'ORDERED'].includes(r.status); }
function srResultState(x) {
  if (x.selected_at) return 'selected';
  if (x.rejection_reason) return 'rejected';
  return 'active';
}
function srSubtitle(r) {
  if (r.type === 'similar') return 'Подбираем похожую куклу по вашим фото';
  const cond = {
    new: 'новую куклу', like_new: 'куклу в состоянии «как новая»', good: 'куклу в хорошем состоянии',
    minor_defects: 'куклу, можно с небольшими дефектами'
  }[r.condition] || 'куклу';
  const compl = { full: ' в полной комплектации', prefer_full: ', желательно в полной комплектации' }[r.completeness] || '';
  return `Ищем ${cond}${compl}`;
}
function srPlural(n, one, few, many) { return pluralize(Number(n) || 0, one, few, many); }

function searchContent() { return document.getElementById('search-screen-content'); }
function srScrollTop() { try { window.scrollTo(0, 0); } catch (_) {} }

/* ---------- Вход в раздел ---------- */
function rememberSearchReturn() {
  const active = document.querySelector('.tab-screen.active');
  const name = active ? active.id.replace('tab-', '') : 'catalog';
  if (name !== 'search') searchReturnTab = name;
}
function openSearchRequests() {
  rememberSearchReturn();
  searchCurrent = null; searchFormType = null;
  switchTab('search');
}
function openMySearchRequests() {
  rememberSearchReturn();
  searchCurrent = null; searchFormType = null;
  switchTab('search');
  setTimeout(() => document.getElementById('search-my-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
}
function leaveSearch() {
  resetSearchFiles();
  searchCurrent = null; searchFormType = null;
  switchTab(searchReturnTab && searchReturnTab !== 'search' ? searchReturnTab : 'catalog');
}

/* ---------- Главный экран раздела ---------- */
function renderSearchHome() {
  searchFormType = null; searchCurrent = null; resetSearchFiles();
  const c = searchContent(); if (!c) return;
  const backLabel = searchReturnTab === 'profile' ? 'Профиль' : (searchReturnTab === 'home' ? 'Главная' : 'Каталог');
  c.innerHTML = `
  <div class="sr">
    <button type="button" class="sr-back" onclick="leaveSearch()">${srIcon('chevron-right')} ${backLabel}</button>
    <div class="sr-kicker">Поиск для меня</div>
    <h1 class="sr-h1">Найдём куклу специально для вас</h1>
    <p class="sr-lead">Расскажите, какую куклу вы ищете. DollieLand подберёт варианты, а вы выберете лучший.</p>
    <div class="sr-how" aria-label="Как это работает">
      ${['Запрос', 'Ищем', 'Варианты', 'Выбор'].map((t, i) => `<div class="sr-how-step"><div class="sr-how-num">${i + 1}</div><div class="sr-how-text">${t}</div></div>`).join('')}
    </div>
    <div class="sr-choices">
      <button type="button" class="sr-choice" onclick="openSearchForm('specific')">
        <span class="sr-choice-icon">${srIcon('search')}</span>
        <span class="sr-choice-title">Конкретная кукла</span>
        <span class="sr-choice-desc">Знаю, какую куклу хочу</span>
        <span class="sr-choice-cta">Создать запрос ${srIcon('chevron-right')}</span>
      </button>
      <button type="button" class="sr-choice" onclick="openSearchForm('similar')">
        <span class="sr-choice-icon">${srIcon('image')}</span>
        <span class="sr-choice-title">Похожая по фото</span>
        <span class="sr-choice-desc">Покажу фото — подберите похожую</span>
        <span class="sr-choice-cta">Подобрать ${srIcon('chevron-right')}</span>
      </button>
    </div>
    <div class="sr-section-head" id="search-my-section"><b>Мои запросы</b><span id="search-my-count"></span></div>
    <div id="search-my-list">${skeletonOrdersHTML(1)}</div>
  </div>`;
  loadSearchRequests();
}

async function loadSearchRequests() {
  const revision = searchViewRevision;
  try {
    const d = await apiFetch('/api/me/search_requests', {}, { timeoutMs: 10000, retries: 1 });
    if (revision !== searchViewRevision) return;
    if (!d?.ok || !Array.isArray(d.requests)) throw new Error('load');
    searchRequestsCache = d.requests.filter(r => r?.id != null);
    renderSearchMyList();
  } catch (e) {
    if (revision !== searchViewRevision) return;
    const el = document.getElementById('search-my-list');
    if (el) el.innerHTML = `<div class="sr-card sr-waiting"><h3>Не удалось загрузить запросы</h3><p>Проверьте соединение и попробуйте ещё раз.</p><button type="button" class="btn btn-secondary" style="margin-top:12px" onclick="loadSearchRequests()">Повторить</button></div>`;
  }
}

function updateSearchBadge() {
  const countEl = document.getElementById('my-search-requests-count');
  if (countEl) countEl.textContent = String(searchRequestsCache.filter(r => r.status !== 'CLOSED').length);
}

function renderSearchMyList() {
  updateSearchBadge();
  const el = document.getElementById('search-my-list'); if (!el) return;
  const count = document.getElementById('search-my-count');
  if (count) count.textContent = searchRequestsCache.length ? `${searchRequestsCache.length} ${srPlural(searchRequestsCache.length, 'запрос', 'запроса', 'запросов')}` : '';
  if (!searchRequestsCache.length) {
    el.innerHTML = `<div class="sr-card sr-waiting"><h3>Пока запросов нет</h3><p>Создайте первый запрос — и мы начнём искать куклу для вас.</p></div>`;
    return;
  }
  const order = { action: 0, search: 1, done: 2, closed: 3 };
  const list = [...searchRequestsCache].sort((a, b) => order[srStage(a.status)] - order[srStage(b.status)]);
  el.innerHTML = `<div class="sr-list">${list.map(r => {
    const first = (r.images || [])[0];
    const cnt = (r.results || []).length;
    const thumb = first
      ? `<img src="${escapeAttr(assetUrl(first))}" alt="" loading="lazy" decoding="async">`
      : srIcon(r.type === 'similar' ? 'image' : 'search');
    return `<button type="button" class="sr-row ${r.status === 'CLOSED' ? 'closed' : ''}" onclick="openSearchRequest('${escapeAttr(String(r.id))}')">
      <span class="sr-row-thumb">${thumb}</span>
      <span class="sr-row-main">
        <span class="sr-row-title">${escapeHtml(srTitle(r))}</span>
        ${srChip(r)}
        <span class="sr-row-meta" style="display:block">${cnt ? `${cnt} ${srPlural(cnt, 'вариант', 'варианта', 'вариантов')} · ` : ''}${escapeHtml(searchDate(r.created_at))}</span>
      </span>
      <svg class="icon chev"><use href="#icon-chevron-right"/></svg>
    </button>`;
  }).join('')}</div>`;
}

async function refreshSearchBadge() {
  if (!userId) return;
  try {
    const d = await apiFetch('/api/me/search_requests', {}, { timeoutMs: 10000, retries: 0 });
    if (d?.ok) { searchRequestsCache = d.requests || []; updateSearchBadge(); }
  } catch (_) {}
}

/* ---------- Форма: одна и та же для создания и изменения ---------- */
function srOptsHTML(group, items, selected, multi) {
  const sel = Array.isArray(selected) ? selected : [selected];
  return `<div class="sr-chips" data-group="${group}">${items.map(([v, l]) =>
    `<button type="button" class="sr-opt ${sel.includes(v) ? 'selected' : ''}" data-value="${v}" onclick="${multi ? 'srToggleFeature(this)' : 'srPickOpt(this)'}">${escapeHtml(l)}</button>`
  ).join('')}</div>`;
}
function srPickOpt(el) {
  const wasSelected = el.classList.contains('selected');
  el.parentElement.querySelectorAll('.sr-opt').forEach(x => x.classList.remove('selected'));
  if (!wasSelected) el.classList.add('selected');
  hapticSelection();
}
function srToggleFeature(el) {
  el.classList.toggle('selected');
  const box = el.parentElement;
  if (el.dataset.value === 'all' && el.classList.contains('selected')) {
    box.querySelectorAll('.sr-opt').forEach(x => { if (x !== el) x.classList.remove('selected'); });
  } else if (el.classList.contains('selected')) {
    box.querySelector('.sr-opt[data-value="all"]')?.classList.remove('selected');
  }
  hapticSelection();
}
function srGroupValue(group) {
  return document.querySelector(`.sr-chips[data-group="${group}"] .sr-opt.selected`)?.dataset.value || '';
}
function srGroupValues(group) {
  return Array.from(document.querySelectorAll(`.sr-chips[data-group="${group}"] .sr-opt.selected`)).map(x => x.dataset.value);
}

function searchFormHTML(type, r) {
  const edit = !!r;
  const similar = type === 'similar';
  const v = k => escapeAttr(r && r[k] != null ? String(r[k]) : '');
  const existing = edit ? (r.images || []) : [];
  const head = edit
    ? { kicker: 'Изменить запрос', h1: escapeHtml(srTitle(r)), lead: 'Обновите пожелания — запрос и найденные варианты сохранятся.' }
    : similar
      ? { kicker: 'Похожая по фото', h1: 'Покажите, что вам нравится', lead: 'Добавьте фото и отметьте, что в кукле важно. Подберём похожую.' }
      : { kicker: 'Конкретная кукла', h1: 'Какую куклу ищем?', lead: 'Если не знаете точное название — просто добавьте фото.' };
  return `
  <div class="sr">
    <button type="button" class="sr-back" onclick="${edit ? 'renderSearchDetail()' : 'renderSearchHome()'}">${srIcon('chevron-right')} ${edit ? 'К запросу' : 'Назад'}</button>
    <div class="sr-kicker">${head.kicker}</div>
    <h1 class="sr-h1">${head.h1}</h1>
    <p class="sr-lead">${head.lead}</p>
    <form class="sr-card sr-form" id="search-form" onsubmit="submitSearchForm(event, '${type}', ${edit ? `'${escapeAttr(String(r.id))}'` : 'null'})" novalidate>
      <div>
        <span class="sr-field-label">Фотографии <small>${similar ? 'обязательно хотя бы одно' : 'по желанию'} · до ${SEARCH_MAX_PHOTOS}</small></span>
        <label class="sr-upload" for="search-files" id="search-upload-label">
          ${srIcon('camera')}
          <span class="sr-upload-title">Добавить фото</span>
          <span class="sr-upload-sub">Можно выбрать несколько сразу</span>
        </label>
        <input id="search-files" type="file" accept="image/jpeg,image/png,image/webp" multiple hidden onchange="previewSearchFiles(this)">
        <div class="sr-previews" id="search-previews" data-existing="${existing.length}"></div>
        ${edit && existing.length ? `<div class="sr-form-note">Уже загруженные фото сохранятся. Новые добавятся к ним.</div>` : ''}
      </div>

      ${similar ? `
      <div>
        <span class="sr-field-label">Что нравится в этой кукле?</span>
        ${srOptsHTML('features', SEARCH_FEATURES, edit ? (r.similar_features || []) : [], true)}
      </div>` : `
      <div class="sr-two">
        <div><label class="sr-field-label" for="sr-character">Кукла / персонаж</label><input class="sr-input" id="sr-character" name="character" value="${v('character') || v('title')}" placeholder="Rochelle Goyle" maxlength="180"></div>
        <div><label class="sr-field-label" for="sr-line">Серия <small>если знаете</small></label><input class="sr-input" id="sr-line" name="line" value="${v('line')}" placeholder="Dawn of the Dance" maxlength="180"></div>
      </div>`}

      <div>
        <label class="sr-field-label" for="sr-brand">Бренд</label>
        <select class="sr-select" id="sr-brand" name="brand"><option value="">Неважно</option>${SEARCH_BRANDS.map(x => `<option ${edit && String(r.brand || '') === x ? 'selected' : ''}>${escapeHtml(x)}</option>`).join('')}</select>
      </div>

      <div>
        <span class="sr-field-label">Состояние</span>
        ${srOptsHTML('condition', SEARCH_CONDITIONS, edit ? (r.condition || '') : '')}
      </div>

      ${similar ? '' : `
      <div>
        <span class="sr-field-label">Комплектация</span>
        ${srOptsHTML('completeness', SEARCH_COMPLETENESS, edit ? (r.completeness || '') : '')}
      </div>`}

      <div>
        <label class="sr-field-label" for="sr-budget">Бюджет на куклу <small>по желанию</small></label>
        <input class="sr-input" id="sr-budget" name="budget_max" value="${edit && r.budget_max ? escapeAttr(String(r.budget_max)) : ''}" inputmode="numeric" placeholder="До 8 000 ₽">
        <div class="sr-form-note">Без учёта веса и доставки по России.</div>
      </div>

      <div>
        <label class="sr-field-label" for="sr-important">${similar ? 'Расскажите подробнее' : 'Что особенно важно?'}</label>
        <textarea class="sr-textarea" id="sr-important" name="important" maxlength="3000" placeholder="${similar ? 'Например: хочу похожую по атмосфере, не обязательно именно эту куклу.' : 'Например: нужна именно оригинальная кукла, желательно NRFB.'}">${edit ? escapeHtml(r.important || '') : ''}</textarea>
      </div>

      <div>
        <span class="sr-field-label">Срочность</span>
        ${srOptsHTML('urgency', SEARCH_URGENCY, edit ? (r.urgency || '') : '')}
      </div>

      <div class="sr-notify-section">
        <span class="sr-field-label">Уведомления</span>
        <label class="sr-notify-toggle ${(!edit || r.notifications_enabled !== false) ? 'on' : ''}">
          <input type="checkbox" id="sr-notify-enabled" name="notifications_enabled"
            onchange="this.closest('.sr-notify-toggle').classList.toggle('on', this.checked)"
            ${(!edit || r.notifications_enabled !== false) ? 'checked' : ''}>
          <span class="sr-notify-box">${srIcon('bell')}</span>
          <span class="sr-notify-copy">
            <b>Уведомлять меня о найденных куклах</b>
            <small>Новый вариант, изменение статуса или сообщение от DollieLand — сразу сообщим вам.</small>
          </span>
          <span class="sr-check-mark">${srIcon('check')}</span>
        </label>
      </div>

      <button type="submit" class="btn btn-primary btn-block" id="search-submit-btn" style="margin-top:2px">${edit ? 'Сохранить изменения' : 'Отправить запрос'}</button>
    </form>
  </div>`;
}

function openSearchForm(type) {
  searchFormType = type; searchCurrent = null; resetSearchFiles();
  const c = searchContent(); if (c) c.innerHTML = searchFormHTML(type, null);
  renderSearchFilePreviews();
  srScrollTop();
}
function openEditSearchRequest() {
  const r = searchCurrent; if (!r || !srEditable(r)) return;
  searchFormType = 'edit'; resetSearchFiles();
  const c = searchContent(); if (c) c.innerHTML = searchFormHTML(r.type === 'similar' ? 'similar' : 'specific', r);
  renderSearchFilePreviews();
  srScrollTop();
}

const srPreviewUrls = new WeakMap();
function srPreviewUrl(f) {
  let u = srPreviewUrls.get(f);
  if (!u) { u = URL.createObjectURL(f); srPreviewUrls.set(f, u); }
  return u;
}
function srRevokePreview(f) {
  const u = srPreviewUrls.get(f);
  if (u) { URL.revokeObjectURL(u); srPreviewUrls.delete(f); }
}

function previewSearchFiles(input) {
  const existing = searchFormType === 'edit' && searchCurrent ? (searchCurrent.images || []).length : 0;
  const room = SEARCH_MAX_PHOTOS - existing - searchSelectedFiles.length;
  const incoming = Array.from(input.files || []).filter(f => /^image\/(jpeg|png|webp)$/.test(f.type));
  if (incoming.length > room) showToast(`Можно прикрепить максимум ${SEARCH_MAX_PHOTOS} фото`);
  searchSelectedFiles = searchSelectedFiles.concat(incoming.slice(0, Math.max(0, room)));
  input.value = '';
  renderSearchFilePreviews();
}
function renderSearchFilePreviews() {
  const box = document.getElementById('search-previews'); if (!box) return;
  const existing = searchFormType === 'edit' && searchCurrent ? (searchCurrent.images || []) : [];
  box.innerHTML = existing.map(u => `<div class="sr-preview"><img src="${escapeAttr(assetUrl(u))}" alt=""><span class="sr-preview-badge">Загружено</span></div>`).join('')
    + searchSelectedFiles.map((f, i) => `<div class="sr-preview"><img src="${srPreviewUrl(f)}" alt="" decoding="async"><button type="button" class="sr-preview-remove" aria-label="Удалить фото" onclick="removeSearchFile(${i})">${srIcon('x')}</button></div>`).join('');
  const label = document.getElementById('search-upload-label');
  if (label) label.style.display = existing.length + searchSelectedFiles.length >= SEARCH_MAX_PHOTOS ? 'none' : '';
}
function removeSearchFile(index) {
  if (index < 0 || index >= searchSelectedFiles.length) return;
  srRevokePreview(searchSelectedFiles[index]);
  searchSelectedFiles.splice(index, 1);
  renderSearchFilePreviews();
}

async function uploadSearchImages(rid, files) {
  if (!files.length) return;
  const fd = new FormData();
  files.forEach(f => fd.append('images', f, f.name));
  const h = {}; Object.assign(h, sessionHeaders());
  const res = await fetch(API_BASE + '/api/me/search_requests/' + encodeURIComponent(rid) + '/images', { method: 'POST', headers: h, body: fd, signal: AbortSignal.timeout?.(60000) });
  let data = {}; try { data = await res.json(); } catch (_) {}
  if (!data.ok) throw new Error(data.error || 'photo_failed');
}

const SEARCH_FORM_ERRORS = {
  too_many_images: `Можно прикрепить максимум ${SEARCH_MAX_PHOTOS} фото`,
  photo_too_large: 'Одно из фото слишком большое',
  bad_photo_format: 'Формат фото не поддерживается',
  photo_processing_failed: 'Не удалось обработать фото',
  text_too_long: 'Слишком длинный текст',
  request_locked: 'Этот запрос уже нельзя изменить',
};

async function submitSearchForm(event, type, editId) {
  event.preventDefault();
  if (!userId) { showToast('Откройте приложение из Telegram'); return; }
  const form = event.target, btn = document.getElementById('search-submit-btn');
  const fd = new FormData(form);
  const similar = type === 'similar';
  const existingCount = editId && searchCurrent ? (searchCurrent.images || []).length : 0;
  const character = String(fd.get('character') || '').trim();
  if (similar && !existingCount && !searchSelectedFiles.length) { showToast('Добавьте хотя бы одно фото'); return; }
  if (!similar && !character && !existingCount && !searchSelectedFiles.length) { showToast('Укажите куклу или добавьте фото'); return; }
  const brand = String(fd.get('brand') || '');
  const important = String(fd.get('important') || '').trim();
  const payload = {
    brand,
    budget_max: String(fd.get('budget_max') || '').replace(/[^\d]/g, ''),
    condition: srGroupValue('condition'),
    completeness: similar ? '' : srGroupValue('completeness'),
    urgency: srGroupValue('urgency'),
    important, description: important,
    similar_features: similar ? srGroupValues('features') : [],
    notifications_enabled: document.getElementById('sr-notify-enabled')?.checked !== false,
  };
  if (similar) {
    if (!editId) payload.title = brand ? `Похожая по фото · ${brand}` : 'Похожая по фото';
  } else {
    payload.title = character; payload.character = character;
    payload.line = String(fd.get('line') || '').trim();
  }
  const revision = searchViewRevision;
  const files = searchSelectedFiles.slice();
  const label = editId ? 'Сохранить изменения' : 'Отправить запрос';
  if (btn) { btn.disabled = true; btn.textContent = editId ? 'Сохраняем…' : 'Отправляем…'; }
  try {
    let rid = editId;
    if (editId) {
      const d = await apiPatch('/api/me/search_requests/' + encodeURIComponent(editId), payload);
      if (!d.ok) throw new Error(d.error || 'save_failed');
      if (revision === searchViewRevision) searchCurrent = d.request || searchCurrent;
    } else {
      const d = await apiPost('/api/me/search_requests', { type, ...payload });
      if (!d.ok) throw new Error(d.error || 'create_failed');
      rid = d.request.id;
    }
    let uploadError = '';
    try { await uploadSearchImages(rid, files); }
    catch (e) { uploadError = SEARCH_FORM_ERRORS[e.message] || 'Запрос сохранён, но фото не загрузились'; }
    if (revision !== searchViewRevision) return;
    resetSearchFiles();
    hapticNotification('success');
    showToast(uploadError || (editId ? 'Запрос обновлён' : 'Запрос отправлен — начинаем поиск'));
    if (document.getElementById('tab-search')?.classList.contains('active')) await openSearchRequest(rid);
    else { searchFormType = null; searchCurrent = null; }
  } catch (e) {
    showToast(SEARCH_FORM_ERRORS[e.message] || (editId ? 'Не удалось сохранить изменения' : 'Не удалось создать запрос'));
    hapticNotification('error');
    if (btn) { btn.disabled = false; btn.textContent = label; }
  }
}

/* ---------- Открыть запрос ---------- */
async function openSearchRequest(id, resultId) {
  resetSearchFiles();
  const revision = searchViewRevision;
  const tabActive = document.getElementById('tab-search')?.classList.contains('active');
  if (!tabActive) { rememberSearchReturn(); searchFormType = 'loading'; searchCurrent = null; switchTab('search'); }
  searchFormType = 'loading';
  const c = searchContent(); if (!c) return;
  c.innerHTML = `<div class="sr">${skeletonOrdersHTML(2)}</div>`;
  try {
    const d = await apiFetch('/api/me/search_requests/' + encodeURIComponent(id), {}, { timeoutMs: 10000, retries: 1 });
    if (revision !== searchViewRevision) return;
    if (!d?.ok || String(d.request?.id) !== String(id)) throw new Error('load_failed');
    searchCurrent = d.request;
    searchFormType = null;
    const idx = searchRequestsCache.findIndex(x => String(x.id) === String(d.request.id));
    if (idx >= 0) searchRequestsCache[idx] = d.request;
    renderSearchDetail(resultId);
  } catch (e) {
    if (revision !== searchViewRevision) return;
    searchFormType = null;
    c.innerHTML = `<div class="sr"><button type="button" class="sr-back" onclick="renderSearchHome()">${srIcon('chevron-right')} Все запросы</button>
      <div class="sr-card sr-waiting"><h3>Не удалось открыть запрос</h3><p>Проверьте соединение и попробуйте ещё раз.</p>
      <button type="button" class="btn btn-primary" style="margin-top:12px" onclick="openSearchRequest('${escapeAttr(String(id))}')">Повторить</button></div></div>`;
  }
}

/* ---------- Детальный экран ---------- */
function srTrackHTML(status) {
  let idx = { NEW: 0, SEARCHING: 1, MORE_SEARCH: 1, FOUND: 2, WAITING_USER: 2, SELECTED: 3, ORDERED: 4 }[status];
  if (idx == null) idx = 0;
  const labels = ['Создан', 'Ищем', 'Нашли', 'Выбор'];
  return `<ol class="sr-track" aria-label="Этапы поиска">${labels.map((l, i) => {
    const st = i < idx ? 'done' : (i === idx ? 'current' : '');
    return `<li class="sr-step ${st}"${i === idx ? ' aria-current="step"' : ''}><span class="sr-step-dot"></span><span class="sr-step-label">${l}</span></li>`;
  }).join('')}</ol>`;
}

function srNextStepHTML(r) {
  const cnt = (r.results || []).filter(x => srResultState(x) === 'active').length;
  const map = {
    NEW: ['clock', 'Запрос получен', 'Скоро начнём поиск. Вам ничего делать не нужно — сообщим в боте, когда найдём варианты.'],
    SEARCHING: ['search', 'Ищем варианты', 'Проверяем магазины и коллекционеров. Как только найдём подходящую куклу, она появится здесь.'],
    MORE_SEARCH: ['refresh', 'Ищем другие варианты', 'Продолжаем поиск с учётом ваших пожеланий. Новые варианты появятся здесь.'],
    FOUND: ['star', 'Нужно ваше решение', cnt ? 'Посмотрите найденные варианты ниже и выберите подходящий.' : 'Посмотрите найденные варианты ниже.'],
    WAITING_USER: ['star', 'Нужно ваше решение', 'Посмотрите найденные варианты ниже и выберите подходящий.'],
    SELECTED: ['check', 'Вариант выбран', 'Администратор свяжется с вами в Telegram, чтобы оформить заказ.'],
    ORDERED: ['package', 'Заказ оформлен', 'Следите за доставкой в разделе «Мои заказы».'],
  };
  const m = map[r.status]; if (!m) return '';
  const accent = r.status === 'FOUND' || r.status === 'WAITING_USER';
  return `<div class="sr-next ${accent ? 'accent' : ''}"><span class="sr-next-icon">${srIcon(m[0])}</span><div style="min-width:0;flex:1"><div class="sr-next-title">${m[1]}</div><div class="sr-next-text">${m[2]}</div>${r.status === 'ORDERED' ? `<button type="button" class="text-link" style="margin-top:8px" onclick="switchTab('orders')">Мои заказы ${srIcon('chevron-right')}</button>` : ''}</div></div>`;
}

function srGalleryHTML(key, images, mode) {
  const urls = (images || []).map(assetUrl);
  srGalleries[key] = urls;
  if (!urls.length) return '';
  const safeKey = escapeAttr(String(key));
  const isCard = mode === 'card';
  const galleryMode = isCard ? 'card' : 'detail';
  const click = isCard
    ? `openSearchResultFromGallery('${safeKey}')`
    : `openSearchGallery('${safeKey}', ${0})`;
  return `<div class="sr-gallery ${galleryMode}" data-count="${urls.length}" data-gallery-key="${safeKey}">
    <div class="sr-gallery-track">
      ${urls.map((url, i) => `<button type="button" class="sr-slide" onclick="${isCard ? click : `openSearchGallery('${safeKey}', ${i})`}" aria-label="Фото ${i + 1}">
        <img src="${escapeAttr(url)}" alt="" ${isCard && i > 0 ? 'loading="lazy"' : ''} decoding="async">
      </button>`).join('')}
    </div>
    ${urls.length > 1 ? `
      <div class="sr-gallery-count"><span class="sr-gallery-count-num">1</span>/${urls.length}</div>
      <div class="sr-dots">${urls.map((_, i) => `<span class="sr-dot ${i === 0 ? 'active' : ''}"></span>`).join('')}</div>` : ''}
  </div>`;
}
function bindSearchGalleries(root) {
  (root || document).querySelectorAll('.sr-gallery-track').forEach(track => {
    if (track.__bound) return;
    track.__bound = true;
    let t = null;
    track.addEventListener('scroll', () => {
      clearTimeout(t);
      t = setTimeout(() => {
        const gallery = track.parentElement;
        const count = Number(gallery.dataset.count || 1);
        const idx = Math.max(0, Math.min(count - 1, Math.round(track.scrollLeft / Math.max(1, track.clientWidth))));
        gallery.querySelectorAll('.sr-dot').forEach((d, i) => d.classList.toggle('active', i === idx));
        const counter = gallery.querySelector('.sr-gallery-count-num');
        if (counter) counter.textContent = String(idx + 1);
        if (track.__lastIdx !== idx) { track.__lastIdx = idx; hapticSelection(); }
      }, 60);
    }, { passive: true });
  });
}
function openSearchResultFromGallery(key) {
  const resultId = String(key).replace(/^res/, '');
  const r = searchCurrent;
  const x = r?.results?.find(y => String(y.id).replace(/[^\w-]/g, '') === resultId || String(y.id) === resultId);
  if (x) openSearchResult(r.id, x.id);
}
function selectSearchThumb(key, i) {
  const urls = srGalleries[key] || []; if (!urls[i]) return;
  const track = document.querySelector(`.sr-gallery[data-gallery-key="${CSS.escape(String(key))}"] .sr-gallery-track`);
  if (!track) return;
  track.scrollTo({ left: track.clientWidth * i, behavior: 'smooth' });
  hapticSelection();
}
function openSearchGallery(key, index) {
  const urls = srGalleries[key] || []; if (!urls.length) return;
  const i = index != null ? index : 0;
  searchLightboxList = urls;
  openPhotoLightbox('search', 0, i);
}
/* Совместимость со старыми вызовами */
function openSearchPhotoLightbox(src) { searchLightboxList = [src]; openPhotoLightbox('search', 0, 0); }

function srFactsHTML(r) {
  const facts = [];
  const similar = r.type === 'similar';
  if (!similar && (r.character || r.title)) facts.push(['Кукла', r.character || r.title, true]);
  if (similar && (r.similar_features || []).length) {
    const lbl = r.similar_features_labels || {};
    facts.push(['Нравится', r.similar_features.map(f => lbl[f] || f).join(', '), true]);
  }
  facts.push(['Бренд', r.brand || 'Неважно']);
  if (r.line) facts.push(['Серия', r.line]);
  facts.push(['Состояние', r.condition_label || 'Неважно']);
  if (!similar) facts.push(['Комплектация', r.completeness_label || 'Неважно']);
  facts.push(['Бюджет', r.budget_max ? 'до ' + srRub(r.budget_max) : 'Не указан']);
  facts.push(['Срочность', r.urgency_label || 'Не указана']);
  const odd = facts.filter(f => !f[2]).length % 2 === 1;
  let lastPlain = -1; facts.forEach((f, i) => { if (!f[2]) lastPlain = i; });
  return `<div class="sr-facts">${facts.map((f, i) => `<div class="sr-fact ${f[2] || (odd && i === lastPlain) ? 'wide' : ''}"><span>${escapeHtml(f[0])}</span><b>${escapeHtml(f[1])}</b></div>`).join('')}</div>`;
}

function srLongText(text, id, cls) {
  const t = String(text || '');
  const long = t.length > 220 || (t.match(/\n/g) || []).length > 4;
  return `<div class="${cls} ${long ? 'clamped' : ''}" id="${id}">${escapeHtml(t)}</div>${long ? `<button type="button" class="sr-more-link" onclick="toggleSearchText('${id}', this)">Показать полностью</button>` : ''}`;
}
function toggleSearchText(id, btn) {
  const el = document.getElementById(id); if (!el) return;
  const clamped = el.classList.toggle('clamped');
  btn.textContent = clamped ? 'Показать полностью' : 'Свернуть';
}

function renderSearchDetail(resultId) {
  const r = searchCurrent, c = searchContent(); if (!r || !c) return;
  searchFormType = null;
  const results = (r.results || []).slice().sort((a, b) => {
    const o = { selected: 0, active: 1, rejected: 2 };
    return o[srResultState(a)] - o[srResultState(b)];
  });
  const activeResults = results.filter(x => srResultState(x) === 'active').length;
  const msgs = (r.messages || []).filter(m => m && m.direction === 'admin_to_user' && m.text);
  const closed = r.status === 'CLOSED';

  let resultsHTML = '';
  if (results.length) {
    resultsHTML = `<div class="sr-results-head"><b>Нашли для вас</b><span>${results.length} ${srPlural(results.length, 'вариант', 'варианта', 'вариантов')}</span></div>
      <div class="sr-results-carousel">${results.map((x, i) => searchResultCardHTML(x, r, 'list', results.length - i)).join('')}</div>
      ${srActive(r) && activeResults ? `<button type="button" class="btn btn-secondary btn-block" onclick="requestMoreSearch('${escapeAttr(String(r.id))}')">Показать другие варианты</button>` : ''}`;
  } else if (!closed && srActive(r)) {
    resultsHTML = `<div class="sr-card sr-waiting" style="margin-top:4px">
      <div class="sr-waiting-dots" aria-hidden="true"><i></i><i></i><i></i></div>
      <h3>Ищем варианты</h3>
      <p>Мы уже занимаемся поиском подходящей куклы. Как только что-то найдём — пришлём сообщение в бот.</p>
    </div>`;
  }

  c.innerHTML = `
  <div class="sr">
    <button type="button" class="sr-back" onclick="renderSearchHome()">${srIcon('chevron-right')} Все запросы</button>

    <section class="sr-card sr-hero">
      <div class="sr-hero-top">${srChip(r)}<span class="sr-id">Запрос #${escapeHtml(String(r.id))}</span></div>
      <h2 class="sr-title">${escapeHtml(srTitle(r))}</h2>
      <div class="sr-subtitle">${escapeHtml(srSubtitle(r))}${r.created_at ? ` · ${escapeHtml(searchDate(r.created_at))}` : ''}</div>
      ${closed ? '' : srTrackHTML(r.status)}
      ${srGalleryHTML('req', r.images)}
    </section>

    ${closed ? `<section class="sr-card"><div class="sr-closed"><span class="sr-closed-icon">${srIcon('x')}</span><div style="min-width:0"><h3>Запрос закрыт</h3>
      <p>${r.close_reason ? `Причина: <b>${escapeHtml(r.close_reason)}</b>` : 'Поиск по этому запросу больше не ведётся.'}${r.closed_at ? `<br>${escapeHtml(searchDate(r.closed_at))}` : ''}</p></div></div></section>` : srNextStepHTML(r)}

    <section class="sr-card">
      <div class="sr-block-title">${srIcon('search')} Что ищем</div>
      ${srFactsHTML(r)}
    </section>

    ${r.important ? `<section class="sr-card">
      <div class="sr-block-title">${srIcon('alert-circle')} Важно</div>
      ${srLongText(r.important, 'sr-important-text', 'sr-quote')}
    </section>` : ''}

    ${msgs.length ? `<section class="sr-card">
      <div class="sr-block-title">${srIcon('message-circle')} Сообщения от DollieLand</div>
      ${msgs.map(m => `<div class="sr-msg"><small>${escapeHtml(searchDate(m.created_at))}</small>${escapeHtml(m.text)}</div>`).join('')}
    </section>` : ''}

    ${resultsHTML}

    ${srEditable(r) ? `<div class="sr-request-actions"><button type="button" class="btn btn-secondary" onclick="openEditSearchRequest()">${srIcon('settings')} Изменить запрос</button></div>` : ''}

    ${srDeletable(r) ? `<div class="sr-danger-zone">
      <button type="button" class="sr-danger-link" onclick="openDeleteSearchReason('${escapeAttr(String(r.id))}')">${srIcon('x')} Удалить запрос</button>
      <div class="sr-danger-hint">Поиск остановится, а запрос переместится в закрытые</div>
    </div>` : ''}
  </div>`;
  stripAfterInsert(c);
  if (resultId) setTimeout(() => document.getElementById('sr-result-' + resultId)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
  else srScrollTop();
  bindSearchGalleries(c);
}

/* ---------- Карточка варианта ---------- */
function srPriceHTML(x, withDollies) {
  const price = x.price != null && x.price !== '' ? Number(x.price) : null;
  const cur = x.currency && x.currency !== '₽' && x.currency !== 'RUB' ? ' ' + x.currency : '';
  if (price == null || isNaN(price)) {
    return `<div class="sr-price"><div class="sr-price-label">Стоимость куклы</div><div class="sr-price-value" style="font-size:16px">Уточняется</div></div>`;
  }
  const fmt = n => cur ? (Math.round(n)).toLocaleString('ru-RU') + cur : srRub(n);
  const weight = x.weight_cost != null && x.weight_cost !== '' && Number(x.weight_cost) > 0
    ? `<div class="sr-weight">Вес (доставка из США) — примерно <b>${srRub(x.weight_cost)}</b>. Оплачивается отдельно, после взвешивания на складе.</div>` : '';
  return `<div class="sr-price">
    <div class="sr-price-label">Стоимость куклы</div>
    <div class="sr-price-row" ${withDollies ? 'id="sr-price-row"' : ''}><span class="sr-price-value">${fmt(price)}</span></div>
    <div class="sr-price-note">Без учёта веса и доставки по России</div>
    ${weight}
  </div>`;
}

function searchResultCardHTML(x, r, mode, num) {
  const state = srResultState(x);
  const full = mode === 'full';
  const rid = escapeAttr(String(r.id)), xid = escapeAttr(String(x.id));
  const imgs = (x.images || []).map(assetUrl);
  const gKey = 'res' + String(x.id).replace(/[^\w-]/g, '');
  let media = '';
  if (full) media = imgs.length ? `<div style="padding:12px 12px 0">${srGalleryHTML(gKey, x.images, 'detail')}</div>` : '';
  else if (imgs.length) {
    media = srGalleryHTML(gKey, x.images, 'card');
    if (state === 'selected') media = `<div style="position:relative">${media}<span class="sr-result-tag" style="z-index:2">${srIcon('check')} Ваш выбор</span></div>`;
  }
  const tags = [x.condition, x.completeness, x.country].filter(Boolean);
  const source = x.seller_info ? `<div class="sr-result-line">Источник: ${escapeHtml(x.seller_info)}</div>` : '';
  const canAct = srActive(r) && state === 'active';
  let actions = '';
  if (state === 'selected') {
    actions = `<div class="sr-result-note"><b>Вы выбрали этот вариант.</b> ${x.selected_dollies_discount_rub ? `Dollies учтены на ${srRub(x.selected_dollies_discount_rub)}. ` : ''}Администратор свяжется с вами для оформления заказа.</div>`;
  } else if (state === 'rejected') {
    actions = `<div class="sr-result-note">Вы отметили, что вариант не подходит${x.rejection_reason ? `: <b>${escapeHtml(x.rejection_reason)}</b>` : ''}.</div>`;
  } else if (canAct && !full) {
    actions = `<div class="sr-actions">
      <button type="button" class="btn btn-primary" onclick="openSearchResult('${rid}','${xid}')">Подробнее</button>
    </div>`;
  } else if (canAct && full) {
    actions = `
      <button type="button" class="sr-dollies" id="sr-dollies" onclick="toggleSearchDollies()" role="checkbox" aria-checked="false">
        <span class="sr-check">${srIcon('check')}</span>
        <span class="sr-dollies-text"><span class="sr-dollies-title">Учесть Dollies</span><span class="sr-dollies-sub" id="sr-dollies-sub">Загружаем баланс…</span></span>
        <span class="sr-dollies-gain" id="sr-dollies-gain"></span>
      </button>
      <div class="sr-actions">
        <button type="button" class="btn btn-primary" id="sr-select-btn" onclick="selectSearchResult('${rid}','${xid}')">Выбрать этот вариант</button>
        <button type="button" class="btn btn-secondary" onclick="requestMoreSearch('${rid}')">Показать другие варианты</button>
        <button type="button" class="btn btn-tertiary" onclick="openRejectSearchResult('${rid}','${xid}')">Не подходит</button>
      </div>`;
  }
  return `<article class="sr-result ${state}" id="sr-result-${xid}">
    ${media}
    <div class="sr-result-body">
      <div class="sr-result-kicker">Вариант${num ? ' ' + num : ''} · подобран DollieLand</div>
      <div class="sr-result-title">${escapeHtml(x.title || 'Найденный вариант')}</div>
      ${x.line ? `<div class="sr-result-line">${escapeHtml(x.line)}</div>` : ''}
      ${source}
      ${tags.length ? `<div class="sr-tags">${tags.map(t => `<span>${escapeHtml(t)}</span>`).join('')}</div>` : ''}
      ${x.description ? (full ? `<div class="sr-result-desc">${escapeHtml(x.description)}</div>` : srLongText(x.description, 'sr-desc-' + xid, 'sr-result-desc')) : ''}
      ${x.defects ? `<div class="sr-result-defects"><b>Обратите внимание:</b> ${escapeHtml(x.defects)}</div>` : ''}
      ${x.source_url ? `<button type="button" class="sr-source" onclick="openExternalSearchLink('${escapeAttr(x.source_url)}')">Посмотреть объявление ${srIcon('chevron-right')}</button>` : ''}
      ${srPriceHTML(x, full && canAct)}
      ${actions}
    </div>
  </article>`;
}

function openExternalSearchLink(url) {
  try { if (tg?.openLink) tg.openLink(url); else window.open(url, '_blank'); }
  catch (_) { window.open(url, '_blank'); }
}

/* ---------- Экран варианта: цена, Dollies, выбор ---------- */
function openSearchResult(rid, resultId) {
  const r = searchCurrent;
  const x = r?.results?.find(y => String(y.id) === String(resultId)); if (!x) return;
  apiPost('/api/me/search_requests/' + encodeURIComponent(rid) + '/results/' + encodeURIComponent(resultId) + '/open', {}).catch(() => {});
  searchFormType = 'result';
  const c = searchContent(); if (!c) return;
  c.innerHTML = `<div class="sr">
    <button type="button" class="sr-back" onclick="renderSearchDetail('${escapeAttr(String(resultId))}')">${srIcon('chevron-right')} К запросу</button>
    <div class="sr-kicker">${escapeHtml(srTitle(r))}</div>
    <h1 class="sr-h1" style="font-size:23px">Вариант для вас</h1>
    ${searchResultCardHTML(x, r, 'full')}
  </div>`;
  bindSearchGalleries(c);
  srDollies = { use: false, balance: null, rate: 100, cap: 300, price: Number(x.price) || 0, resultId: String(resultId) };
  updateSearchDolliesUI();
  loadSearchDolliesInfo();
  srScrollTop();
}

function srDolliesDiscount() {
  const d = srDollies;
  if (!d.balance || d.balance <= 0 || d.price <= 0) return 0;
  const byBalance = Math.floor(d.balance * d.rate / 100);
  const byCap = Math.floor(d.cap * d.rate / 100);
  return Math.max(0, Math.min(d.price, byBalance, byCap, 300));
}

async function loadSearchDolliesInfo() {
  try {
    const d = await apiFetch('/api/me/loyalty', {}, { timeoutMs: 8000, retries: 1 });
    if (!d?.ok) throw new Error('loyalty');
    srDollies.balance = Math.max(0, Number(d.balance) || 0);
    srDollies.rate = Number(d.redemption_rate_rub_per_100) || 100;
    srDollies.cap = Number(d.max_redeem_per_order) || 300;
  } catch (_) {
    srDollies.balance = Math.max(0, Number(loyaltyBalance) || 0);
  }
  updateSearchDolliesUI();
}

function updateSearchDolliesUI() {
  const d = srDollies;
  const box = document.getElementById('sr-dollies');
  const sub = document.getElementById('sr-dollies-sub');
  const gain = document.getElementById('sr-dollies-gain');
  const discount = srDolliesDiscount();
  if (discount <= 0) d.use = false;
  if (box) {
    box.classList.toggle('on', d.use);
    box.setAttribute('aria-checked', d.use ? 'true' : 'false');
    box.disabled = d.balance != null && discount <= 0;
  }
  if (sub) {
    if (d.balance == null) sub.textContent = 'Загружаем баланс…';
    else if (d.balance <= 0) sub.textContent = 'На балансе сейчас нет Dollies';
    else if (discount <= 0) sub.textContent = `На балансе ${d.balance} Dollies`;
    else sub.innerHTML = `На балансе ${d.balance} Dollies<br>Скидка ${srRub(discount)}${d.use ? ' — учтена' : ''}`;
  }
  if (gain) gain.textContent = discount > 0 ? `−${srRub(discount)}` : '';
  const row = document.getElementById('sr-price-row');
  if (row && d.price > 0) {
    const finalPrice = Math.max(0, d.price - (d.use ? discount : 0));
    row.innerHTML = d.use && discount > 0
      ? `<span class="sr-price-old">${srRub(d.price)}</span><span class="sr-price-value discounted">${srRub(finalPrice)}</span>`
      : `<span class="sr-price-value">${srRub(d.price)}</span>`;
  }
}

function toggleSearchDollies() {
  if (srDollies.balance == null) return;
  if (srDolliesDiscount() <= 0) { showToast(srDollies.balance > 0 ? 'Dollies нельзя применить к этому варианту' : 'На балансе сейчас нет Dollies'); return; }
  srDollies.use = !srDollies.use;
  hapticSelection();
  updateSearchDolliesUI();
}

function srApplyRequest(req) {
  if (!req) return;
  searchCurrent = req;
  const idx = searchRequestsCache.findIndex(x => String(x.id) === String(req.id));
  if (idx >= 0) searchRequestsCache[idx] = req;
}

let searchActionInFlight = false;
async function selectSearchResult(rid, resultId) {
  if (searchActionInFlight) return;
  searchActionInFlight = true;
  const btn = document.getElementById('sr-select-btn');
  if (btn) { btn.disabled = true; btn.textContent = 'Передаём выбор…'; }
  try {
    const d = await apiPost('/api/me/search_requests/' + encodeURIComponent(rid) + '/results/' + encodeURIComponent(resultId) + '/select', { use_dollies: !!srDollies.use });
    if (!d.ok) throw new Error(d.error || 'select_failed');
    hapticNotification('success');
    srApplyRequest(d.request);
    const used = Number(d.request?.results?.find(x => String(x.id) === String(resultId))?.selected_dollies_discount_rub) || 0;
    showToast(used ? `Выбор передан · Dollies учтены на ${srRub(used)}` : 'Выбор передан администратору');
    renderSearchDetail();
  } catch (e) {
    hapticNotification('error');
    showToast('Не удалось передать выбор. Попробуйте ещё раз');
    if (btn) { btn.disabled = false; btn.textContent = 'Выбрать этот вариант'; }
  } finally { searchActionInFlight = false; }
}

async function requestMoreSearch(rid) {
  if (searchActionInFlight) return;
  searchActionInFlight = true;
  try {
    const d = await apiPost('/api/me/search_requests/' + encodeURIComponent(rid) + '/more', {});
    if (!d.ok) throw new Error(d.error || 'more_failed');
    hapticNotification('success');
    srApplyRequest(d.request);
    showToast('Хорошо, продолжаем поиск');
    renderSearchDetail();
  } catch (_) {
    showToast('Не удалось отправить запрос. Попробуйте ещё раз');
  } finally { searchActionInFlight = false; }
}

/* ---------- Модальные окна раздела ---------- */
function srModal(html) {
  let m = document.getElementById('search-modal');
  if (!m) { m = document.createElement('div'); m.id = 'search-modal'; m.className = 'sr-modal'; document.body.appendChild(m); }
  m.innerHTML = `<div class="sr-modal-backdrop" onclick="closeSearchModal()"></div><div class="sr-modal-card" role="dialog" aria-modal="true">${html}</div>`;
  requestAnimationFrame(() => m.classList.add('open'));
  document.body.style.overflow = 'hidden';
}
function closeSearchModal() {
  const m = document.getElementById('search-modal'); if (m) m.classList.remove('open');
  document.body.style.overflow = '';
}
function srReasonList(items) {
  return `<div class="sr-radio-list">${items.map(([v, l]) => `<button type="button" class="sr-radio" data-reason="${v}" onclick="selectSearchReason(this)"><span class="sr-radio-dot"></span><span>${escapeHtml(l)}</span></button>`).join('')}</div>
  <textarea id="sr-reason-custom" class="sr-textarea" rows="3" maxlength="500" placeholder="Напишите причину" style="display:none;min-height:90px;margin-bottom:12px"></textarea>`;
}
function selectSearchReason(el) {
  el.parentElement.querySelectorAll('.sr-radio').forEach(x => x.classList.remove('selected'));
  el.classList.add('selected');
  const custom = document.getElementById('sr-reason-custom');
  if (custom) { custom.style.display = el.dataset.reason === 'other' ? 'block' : 'none'; if (el.dataset.reason === 'other') setTimeout(() => custom.focus(), 50); }
  const btn = document.getElementById('sr-modal-confirm'); if (btn) btn.disabled = false;
  hapticSelection();
}
function srSelectedReason() {
  const sel = document.querySelector('#search-modal .sr-radio.selected'); if (!sel) return null;
  const custom = (document.getElementById('sr-reason-custom')?.value || '').trim();
  return { code: sel.dataset.reason, label: sel.textContent.trim(), custom };
}

function openDeleteSearchReason(rid) {
  srModal(`<div class="sr-modal-title">Почему вы удаляете запрос?</div>
    <div class="sr-modal-sub">Поиск остановится. Ответ поможет нам искать лучше.</div>
    ${srReasonList(SEARCH_DELETE_REASONS)}
    <div class="sr-modal-actions">
      <button type="button" class="btn btn-secondary" onclick="closeSearchModal()">Отмена</button>
      <button type="button" class="btn btn-danger" id="sr-modal-confirm" disabled onclick="confirmDeleteSearchRequest('${escapeAttr(String(rid))}')">Удалить запрос</button>
    </div>`);
}
async function confirmDeleteSearchRequest(rid) {
  const r = srSelectedReason(); if (!r) return;
  if (r.code === 'other' && !r.custom) { showToast('Напишите причину'); document.getElementById('sr-reason-custom')?.focus(); return; }
  const btn = document.getElementById('sr-modal-confirm');
  if (btn) { btn.disabled = true; btn.textContent = 'Удаляем…'; }
  try {
    const d = await apiPost('/api/me/search_requests/' + encodeURIComponent(rid) + '/delete', { reason: r.code === 'other' ? r.custom : r.label, reason_code: r.code });
    if (!d.ok) throw new Error(d.error || 'delete_failed');
    closeSearchModal();
    searchRequestsCache = searchRequestsCache.filter(x => String(x.id) !== String(rid));
    searchCurrent = null;
    searchFormType = null;
    updateSearchBadge();
    hapticNotification('success');
    showToast('Запрос удалён');
    renderSearchHome();
  } catch (_) {
    showToast('Не удалось удалить запрос. Попробуйте ещё раз');
    if (btn) { btn.disabled = false; btn.textContent = 'Удалить запрос'; }
  }
}

function openRejectSearchResult(rid, resultId) {
  srModal(`<div class="sr-modal-title">Что не подошло?</div>
    <div class="sr-modal-sub">Мы учтём это и продолжим поиск. Запрос останется активным.</div>
    ${srReasonList(SEARCH_REJECT_REASONS)}
    <div class="sr-modal-actions">
      <button type="button" class="btn btn-secondary" onclick="closeSearchModal()">Отмена</button>
      <button type="button" class="btn btn-primary" id="sr-modal-confirm" disabled onclick="rejectSearchResult('${escapeAttr(String(rid))}','${escapeAttr(String(resultId))}')">Отправить</button>
    </div>`);
}
async function rejectSearchResult(rid, resultId) {
  const r = srSelectedReason(); if (!r) return;
  const btn = document.getElementById('sr-modal-confirm');
  if (btn) { btn.disabled = true; btn.textContent = 'Отправляем…'; }
  try {
    const d = await apiPost('/api/me/search_requests/' + encodeURIComponent(rid) + '/results/' + encodeURIComponent(resultId) + '/reject',
      { reason: r.code === 'other' ? (r.custom || 'Другое') : r.label, comment: r.code === 'other' ? '' : r.custom });
    if (!d.ok) throw new Error(d.error || 'reject_failed');
    closeSearchModal();
    srApplyRequest(d.request);
    showToast('Спасибо! Продолжаем поиск');
    renderSearchDetail();
  } catch (_) {
    showToast('Не удалось отправить ответ');
    if (btn) { btn.disabled = false; btn.textContent = 'Отправить'; }
  }
}

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSearchModal(); });

function handleSearchDeepLink() {
  const p = new URLSearchParams(location.search), rid = p.get('search_request'), res = p.get('search_result');
  if (rid && userId) setTimeout(() => openSearchRequest(rid, res), 500);
  else refreshSearchBadge();
}

/* Init */
function hidePreloader() {
  const p = document.getElementById('preloader');
  if (!p) return;
  try { p.classList.add('hidden'); } catch (_) {}
  setTimeout(() => {
    try { if (p.parentNode) p.remove(); } catch (_) {}
  }, 500);
}

async function loadAppData() {
  await Promise.allSettled([
    loadThemeConfig(),
    loadOrders(false),
    loadLoyalty(),
    loadBanners(),
    loadNotifications(false),
    loadFortuneStatus({ silent: true, offer: true }),
  ]);
}

function continueBootstrapAfterConsent() {
  startBootstrapRequest();
  setTimeout(recordMiniAppOpen, 6000);
  loadAppData().catch(err => console.error('DollieLand: ошибка после согласия —', err));
  try { handleSearchDeepLink(); } catch (_) {}
}

/* Аварийная страховка: прелоадер не может зависнуть навсегда. */
let preloaderSafetyTimer = setTimeout(() => {
  console.warn('DollieLand: сработал аварийный таймер прелоадера');
  if (userId && !consentAccepted) showConsentGate(true);
  hidePreloader();
}, 8000);

async function bootstrap() {
  try {
    try { initReviewTextToggle(); } catch (e) { console.error('DollieLand: initReviewTextToggle —', e); }
    try { renderHelpList(); } catch (e) { console.error('DollieLand: renderHelpList —', e); }
    try { watchAutoDetectLinks(); } catch (e) { console.error('DollieLand: watchAutoDetectLinks —', e); }
    try { applySeasonalIcons(); } catch (e) { console.error('DollieLand: applySeasonalIcons —', e); }
    try { updateOrdersSortLabel(); } catch (e) { console.error('DollieLand: updateOrdersSortLabel —', e); }

    if (userId) {
      try {
        localStorage.removeItem('dl_home_snap_v2_' + userId);
        localStorage.removeItem('dl_consent_ok_' + userId);
      } catch (_) {}
    }
    const accepted = await checkConsent();
    clearTimeout(preloaderSafetyTimer);
    preloaderSafetyTimer = null;

    if (accepted) {
      startBootstrapRequest();
      setTimeout(recordMiniAppOpen, 6000);
      try { await Promise.race([loadAppData(), new Promise(r => setTimeout(r, 650))]); }
      catch (e) { console.error('DollieLand: ошибка загрузки данных —', e); }
    }
    hidePreloader();

    if (!accepted) {
      try { showConsentGate(accepted === null); } catch (e) { console.error('DollieLand: ошибка consent gate —', e); }
      return;
    }


    try { handleSearchDeepLink(); } catch (e) { console.error('DollieLand: handleSearchDeepLink —', e); }
  } catch (err) {
    console.error('DollieLand: ошибка запуска приложения —', err);
    clearTimeout(preloaderSafetyTimer);
    preloaderSafetyTimer = null;
    hidePreloader();
    if (userId && !consentAccepted) showConsentGate(true);
  }
}

bootstrap().catch(err => {
  console.error('DollieLand: критическая ошибка bootstrap —', err);
  clearTimeout(preloaderSafetyTimer);
  preloaderSafetyTimer = null;
  hidePreloader();
});

setInterval(() => {
  if (document.visibilityState !== 'visible') return;
  if (!consentAccepted) return;
  if (document.querySelector('.bottom-sheet.open')) return;
  if (lightboxOpen || reviewPromptOpen) return;
  if (isTypingField(document.activeElement)) return;
  loadOrders(false);
}, 60000);

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && consentAccepted) {
    if (Date.now() - lastOrdersSync > 15000) loadOrders(false);
  }
});

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && consentAccepted) {
    fortuneOfferShown = false;                       // повтор в тот же день не даст ключ в localStorage
    loadFortuneStatus({ silent: true, offer: true });
  }
});

window.addEventListener('error', (e) => {
  console.error('DollieLand: unhandled error —', e.error || e.message);
});
window.addEventListener('unhandledrejection', (e) => {
  console.error('DollieLand: unhandled promise —', e.reason);
});
</script>



<!-- ===== DollieLand: Фортуна — иконки и цвета ===== -->
<style id="dl-fortune-theme-css">
  /* ---------- Цвета колеса: стандартная (розовая) тема ----------
     Всё колесо красится через переменные, поэтому при смене темы или режима
     (светлая / тёмная) цвета меняются сразу, без перерисовки. */
  :root {
    --fw-rim1:#F7B9CE; --fw-rim2:#E78EAD; --fw-rim3:#C9688D;
    --fw-bulb-a:#FFFFFF; --fw-bulb-b:#FFF3D6;
    --fw-inner:#FFFFFF;
    --fw-a1:#FFF6F9;    --fw-a2:#FBDCE7;
    --fw-b1:#F8C6D8;    --fw-b2:#EC9FBC;   /* сектор «100»: розовый, а не белый — иначе белые звёздочки сливаются */
    --fw-gold1:#FFF9EC; --fw-gold2:#F9E4B4;
    --fw-doll1:#F6DDEB; --fw-doll2:#E7B9D2;
    --fw-center1:#F6A9C3; --fw-center2:#D9719A; --fw-center-d:#FFFFFF;
    --fw-pointer1:#EE9BB9; --fw-pointer2:#C9688D;
    --fw-spoke:#FFFFFF; --fw-edge:#FFFFFF; --fw-ring:#FFFFFF;
    --fw-hub:#FFFFFF; --fw-hub-op:.55;
    --fw-cap:#B9577B; --fw-cap-gold:#8F5F14; --fw-cap-doll:#7A3F62;
    --fw-glow:#F7B9CE;
    --fw-pointer-shadow:rgba(180,88,124,.35);
  }

  /* ---------- Halloween · светлая тема ----------
     Тёмный обод с оранжевыми лампочками, светлые «тёплые» сектора:
     чёрные контуры иконок на них хорошо читаются. */
  html[data-seasonal-theme="halloween"] {
    --fw-rim1:#46306A; --fw-rim2:#241638; --fw-rim3:#100A1A;
    --fw-bulb-a:#FF9500; --fw-bulb-b:#FFE2B0;
    --fw-inner:#FFF6E8;
    --fw-a1:#FFF3E0;    --fw-a2:#FFD9A6;
    --fw-b1:#FFFAF0;    --fw-b2:#FFE8C8;
    --fw-gold1:#EBDDFF; --fw-gold2:#BFA1FF;
    --fw-doll1:#EAF6C8; --fw-doll2:#BEDB7A;
    --fw-center1:#FF9A1F; --fw-center2:#E24A00; --fw-center-d:#FFF7E8;
    --fw-pointer1:#FF9A1F; --fw-pointer2:#C93F00;
    --fw-spoke:#2A1B3D; --fw-edge:#FF9500; --fw-ring:#FFB347;
    --fw-hub:#FFF6E8; --fw-hub-op:.7;
    --fw-cap:#6B2F00; --fw-cap-gold:#4B2A8C; --fw-cap-doll:#3F5A0F;
    --fw-glow:#FF9500;
    --fw-pointer-shadow:rgba(226,74,0,.45);
  }
  /* ---------- Halloween · тёмная тема ----------
     Обод становится оранжевым и «светится» на тёмном фоне,
     сектора остаются светлыми, чтобы чёрные контуры иконок не терялись. */
  html[data-seasonal-theme="halloween"] {
    --fw-rim1:#FFB04A; --fw-rim2:#FF7A00; --fw-rim3:#BF3F00;
    --fw-bulb-a:#FFF3D6; --fw-bulb-b:#FFD27A;
    --fw-inner:#FFF1DC;
    --fw-a1:#F8E2C2;    --fw-a2:#E6BE8E;
    --fw-b1:#FCEFD8;    --fw-b2:#EDD0A6;
    --fw-gold1:#D8C6FF; --fw-gold2:#A689EC;
    --fw-doll1:#D6E8A6; --fw-doll2:#A6C462;
    --fw-spoke:#2A1B3D; --fw-edge:#1B1226; --fw-ring:#FFF1DC;
    --fw-hub:#FFF1DC; --fw-hub-op:.6;
    --fw-cap:#5C2A00; --fw-cap-gold:#3D2480; --fw-cap-doll:#34500C;
    --fw-glow:#FF9500;
    --fw-pointer-shadow:rgba(255,122,0,.5);
  }

  /* ---------- Части колеса ---------- */
  .fw-bulb.even { fill: var(--fw-bulb-a); }
  .fw-bulb.odd  { fill: var(--fw-bulb-b); }
  .fw-inner { fill: var(--fw-inner); }
  .fw-spoke { stroke: var(--fw-spoke); stroke-width: 3; }
  .fw-edge  { fill: none; stroke: var(--fw-edge); stroke-width: 2.5; }
  .fw-ring  { fill: none; stroke: var(--fw-ring); stroke-opacity: .55; stroke-width: 1.5; }
  .fw-hub   { fill: var(--fw-hub); fill-opacity: var(--fw-hub-op); }
  .fw-cap   { fill: var(--fw-cap); font-family: 'Manrope', sans-serif; font-weight: 800; letter-spacing: .3px; }
  .fw-cap.gold { fill: var(--fw-cap-gold); }
  .fw-cap.doll { fill: var(--fw-cap-doll); }
  .fw-c-outer { fill: var(--fw-inner); }
  .fw-p-dot   { fill: var(--fw-inner); }
  .fw-pointer { filter: drop-shadow(0 4px 6px var(--fw-pointer-shadow)); }

  /* ---------- Иконки наград (PNG) ---------- */
  .dl-reward-img { object-fit: contain; -webkit-user-drag: none; user-select: none; pointer-events: none; }
  .fortune-prize .dl-ico { width: 46px; height: 46px; }
  .fortune-result-art .dl-ico { width: 112px; height: 112px; }
  html:not([data-seasonal-theme="halloween"]) .fortune-prize { background: linear-gradient(160deg, var(--pink-soft), var(--surface-soft)); }

  /* ---------- Halloween: остальные детали раздела «Фортуна» ---------- */
  html[data-seasonal-theme="halloween"] .fortune-stage {
    background: radial-gradient(120% 70% at 50% 0%, rgba(255,122,0,.17) 0%, var(--surface) 70%);
    border-color: rgba(255,122,0,.32);
  }
  html[data-seasonal-theme="halloween"] .fortune-stage::before,
  html[data-seasonal-theme="halloween"] .fortune-stage::after { border-color: #FF7A00; }
  html[data-seasonal-theme="halloween"] .fortune-today-prize { background: rgba(255,122,0,.15); }
  html[data-seasonal-theme="halloween"] .fortune-countdown { color: #FF7A00; }
  html[data-seasonal-theme="halloween"] .fortune-prize.rare { background: linear-gradient(160deg, rgba(123,63,242,.15), var(--surface)); }
  html[data-seasonal-theme="halloween"] .fortune-result-amount { color: #FF7A00; }
  html[data-seasonal-theme="halloween"] .fortune-result-amount.gold { color: #E86A00; }
  html[data-seasonal-theme="halloween"] .fortune-result-art::before {
    background: radial-gradient(circle, rgba(255,149,0,.40) 0%, rgba(255,149,0,0) 70%);
  }
  html[data-seasonal-theme="halloween"] .fortune-result-art.gold::before {
    background: radial-gradient(circle, rgba(255,170,60,.75) 0%, rgba(255,170,60,0) 70%);
  }
  html[data-seasonal-theme="halloween"] .fortune-result-art.gold::after {
    background: conic-gradient(from 0deg, transparent 0 8%, rgba(255,149,0,.6) 10%, transparent 13% 33%, rgba(255,149,0,.6) 35%, transparent 38% 58%, rgba(255,149,0,.6) 60%, transparent 63% 83%, rgba(255,149,0,.6) 85%, transparent 88%);
  }
  html[data-seasonal-theme="halloween"] .fw-center:not(:disabled) { animation-name: fw-breathe-hw; }
  @keyframes fw-breathe-hw {
    0%, 100% { filter: drop-shadow(0 0 0 rgba(255,122,0,0)); }
    50%      { filter: drop-shadow(0 0 11px rgba(255,122,0,.65)); }
  }
</style>

<!-- Градиенты колеса и «хеллоуинская» маленькая иконка Фортуны.
     Цвета берутся из переменных выше. Не display:none — иначе градиенты не рисуются. -->
<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" style="position:absolute;width:0;height:0;overflow:hidden">
  <defs>
    <linearGradient id="fwg-rim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--fw-rim1)"/><stop offset=".5" style="stop-color:var(--fw-rim2)"/><stop offset="1" style="stop-color:var(--fw-rim3)"/></linearGradient>
    <linearGradient id="fwg-a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--fw-a1)"/><stop offset="1" style="stop-color:var(--fw-a2)"/></linearGradient>
    <linearGradient id="fwg-b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--fw-b1)"/><stop offset="1" style="stop-color:var(--fw-b2)"/></linearGradient>
    <linearGradient id="fwg-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--fw-gold1)"/><stop offset="1" style="stop-color:var(--fw-gold2)"/></linearGradient>
    <linearGradient id="fwg-doll" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--fw-doll1)"/><stop offset="1" style="stop-color:var(--fw-doll2)"/></linearGradient>
    <linearGradient id="fwg-center" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--fw-center1)"/><stop offset="1" style="stop-color:var(--fw-center2)"/></linearGradient>
    <linearGradient id="fwg-pointer" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--fw-pointer1)"/><stop offset="1" style="stop-color:var(--fw-pointer2)"/></linearGradient>
    <radialGradient id="fwg-glow" cx=".5" cy=".5" r=".5"><stop offset="0" style="stop-color:var(--fw-glow);stop-opacity:.9"/><stop offset="1" style="stop-color:var(--fw-glow);stop-opacity:0"/></radialGradient>
  </defs>

  <!-- Маленькая иконка Фортуны для Halloween (главная, шапка раздела, окна) -->
  <symbol id="dl-fortune-hw" viewBox="0 0 48 48">
    <circle cx="24" cy="26" r="22" fill="url(#fwg-glow)"/>
    <circle cx="24" cy="26" r="17.4" fill="url(#fwg-rim)"/>
    <path d="M24 26L24 10.5A15.5 15.5 0 0 1 37.42 18.25Z" fill="url(#fwg-a)"/><path d="M24 26L37.42 18.25A15.5 15.5 0 0 1 37.42 33.75Z" fill="url(#fwg-b)"/><path d="M24 26L37.42 33.75A15.5 15.5 0 0 1 24 41.5Z" fill="url(#fwg-gold)"/><path d="M24 26L24 41.5A15.5 15.5 0 0 1 10.58 33.75Z" fill="url(#fwg-a)"/><path d="M24 26L10.58 33.75A15.5 15.5 0 0 1 10.58 18.25Z" fill="url(#fwg-doll)"/><path d="M24 26L10.58 18.25A15.5 15.5 0 0 1 24 10.5Z" fill="url(#fwg-b)"/>
    <g style="stroke:var(--fw-spoke)" stroke-width="1.2"><line x1="24" y1="26" x2="24" y2="10.5"/><line x1="24" y1="26" x2="37.42" y2="18.25"/><line x1="24" y1="26" x2="37.42" y2="33.75"/><line x1="24" y1="26" x2="24" y2="41.5"/><line x1="24" y1="26" x2="10.58" y2="33.75"/><line x1="24" y1="26" x2="10.58" y2="18.25"/></g>
    <g style="fill:var(--fw-bulb-a)"><circle cx="29.1" cy="17.17" r="1.4"/><circle cx="34.2" cy="26" r="1.4"/><circle cx="29.1" cy="34.83" r="1.4"/><circle cx="18.9" cy="34.83" r="1.4"/><circle cx="13.8" cy="26" r="1.4"/><circle cx="18.9" cy="17.17" r="1.4"/></g>
    <circle cx="24" cy="26" r="15.5" fill="none" style="stroke:var(--fw-ring)" stroke-width="1.1"/>
    <circle cx="24" cy="26" r="4.4" fill="url(#fwg-center)" style="stroke:var(--fw-inner)" stroke-width="1.3"/>
    <path d="M24 13.6c-1.6-2.4-3.4-3.6-3.4-5.6a3.4 3.4 0 0 1 6.8 0c0 2-1.8 3.2-3.4 5.6z" fill="url(#fwg-pointer)" style="stroke:var(--fw-inner)" stroke-width="1.1"/>
  </symbol>
</svg>

<script id="dl-fortune-theme-js">
(function () {
  const VER = '20261013-3';                        // поменяйте, если замените PNG — обновится кэш
  const SYMBOL_SUFFIX = { 'dl-coin': '1', 'dl-coin-2': '2', 'dl-coin-5': '5', 'dl-coin-100': '100', 'dl-medal-500': '500', 'dl-secret-doll': 'secret' };
  const KEY_SUFFIX = { dollies_1: '1', dollies_2: '2', dollies_5: '5', dollies_100: '100', dollies_500: '500', secret_doll: 'secret' };
  const SUFFIXES = ['1', '2', '5', '100', '500', 'secret', 'center'];

  const isHalloween = () => document.documentElement.dataset.seasonalTheme === 'halloween';
  const imgUrl = suffix => `fortune/${isHalloween() ? 'halloween' : 'pink'}_${suffix}.png?v=${VER}`;

  /* ---------- Иконки наград ---------- */
  const origDLIcon = window.DLIcon;
  window.DLIcon = function (symbolId, cls) {
    const suffix = SYMBOL_SUFFIX[symbolId];
    if (suffix) {
      return `<img class="dl-ico dl-reward-img ${cls || ''}" src="${imgUrl(suffix)}" alt="" decoding="async" draggable="false">`;
    }
    if (symbolId === 'dl-fortune' && isHalloween()) return origDLIcon('dl-fortune-hw', cls);
    return origDLIcon(symbolId, cls);
  };

  /* ---------- Колесо ---------- */
  // g — какой градиент заливает сектор, cap — подпись под иконкой, size — размер иконки
  const WHEEL_STYLE = {
    dollies_1:   { g: 'a',    cap: '1',      capCls: '',     size: 72 },
    dollies_2:   { g: 'a',    cap: '2',      capCls: '',     size: 74 },
    dollies_5:   { g: 'a',    cap: '5',      capCls: '',     size: 76 },
    dollies_100: { g: 'b',    cap: '100',    capCls: '',     size: 76 },
    dollies_500: { g: 'gold', cap: '500',    capCls: 'gold', size: 80 },
    secret_doll: { g: 'doll', cap: 'Secret', capCls: 'doll', size: 78 },
  };

  window.FortuneWheel = function (enabled) {
    const C = 200, R = 176;
    const p = (deg, r) => { const a = (deg - 90) * Math.PI / 180; return [(C + r * Math.cos(a)).toFixed(2), (C + r * Math.sin(a)).toFixed(2)]; };
    const bulbs = Array.from({ length: 24 }, (_, i) => {
      const [x, y] = p(i * 15 + 7.5, 189);
      return `<circle class="fw-bulb ${i % 2 ? 'odd' : 'even'}" cx="${x}" cy="${y}" r="3.7" stroke="#FFFFFF" stroke-opacity=".5" stroke-width="1"/>`;
    }).join('');
    const sectors = FORTUNE_WHEEL_ORDER.map((key, i) => {
      const st = WHEEL_STYLE[key];
      const a0 = i * FORTUNE_SEG, a1 = a0 + FORTUNE_SEG, mid = a0 + FORTUNE_SEG / 2;
      const [x0, y0] = p(a0, R), [x1, y1] = p(a1, R);
      const s = st.size;
      return `
        <path d="M${C} ${C}L${x0} ${y0}A${R} ${R} 0 0 1 ${x1} ${y1}Z" fill="url(#fwg-${st.g})"/>
        <g transform="rotate(${mid} ${C} ${C})">
          <image href="${imgUrl(KEY_SUFFIX[key])}" x="${C - s / 2}" y="${C - 124 - s / 2}" width="${s}" height="${s}" preserveAspectRatio="xMidYMid meet"/>
          <text class="fw-cap ${st.capCls}" x="${C}" y="${C - 73}" font-size="${st.cap.length > 3 ? 12 : 15}" text-anchor="middle" dominant-baseline="central">${st.cap}</text>
        </g>`;
    }).join('');
    const spokes = FORTUNE_WHEEL_ORDER.map((_, i) => { const [x, y] = p(i * FORTUNE_SEG, R); return `<line class="fw-spoke" x1="${C}" y1="${C}" x2="${x}" y2="${y}"/>`; }).join('');

    const center = `<button type="button" class="fw-center" id="fw-center" ${enabled ? '' : 'disabled'} onclick="spinFortune()" aria-label="Крутить">
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle class="fw-c-outer" cx="50" cy="50" r="48" filter="url(#dlf-soft)"/>
        <image href="${imgUrl('center')}" x="5" y="5" width="90" height="90" preserveAspectRatio="xMidYMid meet"/>
      </svg>
    </button>`;
    const pointer = `<svg class="fw-pointer" viewBox="0 0 40 52" aria-hidden="true">
      <path d="M20 50C15 39 6 31 6 20a14 14 0 0 1 28 0c0 11-9 19-14 30z" fill="url(#fwg-pointer)" style="stroke:var(--fw-inner)" stroke-width="2.6" stroke-linejoin="round"/>
      <circle class="fw-p-dot" cx="20" cy="20" r="5.6"/>
    </svg>`;

    return `
      <div class="fw" id="fortune-wheel-wrap">
        <svg class="fw-layer" viewBox="0 0 400 400" aria-hidden="true">
          <circle cx="${C}" cy="${C}" r="197" fill="url(#fwg-rim)" filter="url(#dlf-soft)"/>
          <circle class="fw-ring" cx="${C}" cy="${C}" r="182"/>
          ${bulbs}
          <circle class="fw-inner" cx="${C}" cy="${C}" r="${R + 2}"/>
        </svg>
        <svg class="fw-layer fw-rotor" id="fortune-wheel" viewBox="0 0 400 400" style="transform:rotate(${fortuneWheelRotation}deg)" aria-label="Колесо Фортуны" role="img">
          ${sectors}
          ${spokes}
          <circle class="fw-edge" cx="${C}" cy="${C}" r="${R}"/>
          <circle class="fw-hub" cx="${C}" cy="${C}" r="58"/>
        </svg>
        ${center}
        ${pointer}
      </div>`;
  };

  /* ---------- Смена темы ---------- */
  function syncStaticIcons() {
    const target = isHalloween() ? '#dl-fortune-hw' : '#dl-fortune';
    document.querySelectorAll('svg.dl-ico use').forEach(u => {
      const h = u.getAttribute('href');
      if ((h === '#dl-fortune' || h === '#dl-fortune-hw') && h !== target) u.setAttribute('href', target);
    });
  }
  function preload() { SUFFIXES.forEach(s => { const i = new Image(); i.decoding = 'async'; i.src = imgUrl(s); }); }

  let lastSet = null;
  function refreshFortuneTheme() {
    syncStaticIcons();
    const set = isHalloween() ? 'halloween' : 'pink';
    if (set === lastSet) return;                       // цвета колеса уже сменились сами через CSS
    lastSet = set;
    preload();
    try {
      if (!fortuneSpinInFlight && fortuneStatus) renderFortune();   // перерисовываем только ради новых картинок
    } catch (_) {}
  }

  const prevApplyTheme = window.applyTheme;
  if (typeof prevApplyTheme === 'function') {
    window.applyTheme = function () {
      const r = prevApplyTheme.apply(this, arguments);
      refreshFortuneTheme();
      return r;
    };
  }
  refreshFortuneTheme();
})();
</script>
<!-- ===== конец блока «Фортуна: иконки и цвета» ===== -->

<!-- ===== DollieLand: привязка заказа по номеру ===== -->
<script>
(function () {
  /* ---------- Карточка «Добавить заказ» сверху вкладки «Мои заказы» ---------- */
  function injectAttachCard() {
    const tab = document.getElementById('tab-orders');
    const list = document.getElementById('orders-list');
    if (!tab || !list || document.getElementById('attach-card')) return;
    const card = document.createElement('div');
    card.className = 'attach-card';
    card.id = 'attach-card';
    card.innerHTML = `
      <div class="attach-card-head">
        <div class="attach-card-icon"><svg class="icon"><use href="#icon-package"/></svg></div>
        <div>
          <div class="attach-card-title">Добавить заказ</div>
          <div class="attach-card-sub">Введите номер заказа, который вам предоставили</div>
        </div>
      </div>
      <div class="attach-row">
        <input class="attach-input" id="attach-input" placeholder="Номер заказа" inputmode="text" autocomplete="off" enterkeyhint="go">
        <button type="button" class="btn btn-primary attach-btn" id="attach-btn" onclick="attachOrderFromMiniApp()">Привязать</button>
      </div>
      <div class="attach-error" id="attach-error"></div>`;
    tab.insertBefore(card, list);
    document.getElementById('attach-input').addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); attachOrderFromMiniApp(); }
    });
    document.getElementById('attach-input').addEventListener('input', () => setAttachError(''));
  }

  function setAttachError(msg) {
    const el = document.getElementById('attach-error');
    if (!el) return;
    el.textContent = msg || '';
    el.classList.toggle('show', !!msg);
  }

  window.focusAttachInput = function () {
    closeSheet();
    if (!document.getElementById('tab-orders')?.classList.contains('active')) switchTab('orders');
    const card = document.getElementById('attach-card');
    const input = document.getElementById('attach-input');
    if (!card || !input) return;
    card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    card.classList.remove('highlight'); void card.offsetWidth; card.classList.add('highlight');
    setTimeout(() => input.focus(), 250);
  };

  /* Пустое состояние «Мои заказы» — кнопка ведёт к полю номера заказа */
  window.ordersEmptyHTML = function () {
    return `
      <div class="empty-state">
        <svg class="empty-illustration" viewBox="0 0 120 120">
          <circle cx="60" cy="48" r="28" fill="#FCE5ED"/>
          <circle cx="60" cy="48" r="28" fill="none" stroke="#F2B3C7" stroke-width="2"/>
          <path d="M48 44h24M48 54h16" stroke="#E78EAD" stroke-width="3" stroke-linecap="round"/>
          <path d="M30 98c6-17 19-27 30-27s24 10 30 27" stroke="#F2B3C7" stroke-width="3" fill="none" stroke-linecap="round"/>
        </svg>
        <h3>Пока нет заказов</h3>
        <p>Если у вас есть номер заказа — введите его в поле выше, и заказ появится здесь.</p>
        <button class="btn btn-tertiary" onclick="focusAttachInput()">Ввести номер заказа</button>
      </div>`;
  };

  /* Старое окно «Найти заказ по номеру» теперь тоже привязывает заказ */
  window.trackOrder = function () {
    const v = (document.getElementById('track-input')?.value || '').trim();
    if (!v) { showToast('Введите номер заказа'); return; }
    closeSheet();
    switchTab('orders');
    const input = document.getElementById('attach-input');
    if (input) input.value = v;
    attachOrderFromMiniApp();
  };

  /* ---------- Привязка ---------- */
  let attachInFlight = false;
  const ATTACH_ERRORS = {
    order_not_found: 'Заказ с таким номером не найден. Проверьте номер или напишите @Darielune.',
    already_attached: 'Этот заказ уже привязан к другому аккаунту. Если это ваш заказ — напишите @Darielune.',
    invalid_order_id: 'Введите номер заказа.',
    too_many_attempts: 'Слишком много попыток. Попробуйте через 10 минут.',
    unauthorized: 'Откройте приложение из Telegram.',
    save_failed: 'Не удалось сохранить. Попробуйте ещё раз.',
  };

  window.attachOrderFromMiniApp = async function () {
    if (attachInFlight) return;
    const input = document.getElementById('attach-input');
    const btn = document.getElementById('attach-btn');
    const value = (input?.value || '').trim();
    if (!value) { setAttachError('Введите номер заказа.'); input?.focus(); return; }
    if (!userId) { setAttachError(ATTACH_ERRORS.unauthorized); return; }
    attachInFlight = true;
    setAttachError('');
    if (btn) { btn.disabled = true; btn.textContent = 'Ищем…'; }
    let res;
    try { res = await apiPost('/api/me/orders/attach', { order_id: value }); }
    catch (e) { res = { ok: false, error: 'network' }; }
    attachInFlight = false;
    if (btn) { btn.disabled = false; btn.textContent = 'Привязать'; }

    if (!res?.ok) {
      hapticNotification('error');
      setAttachError(res?.error === 'network' ? 'Нет соединения. Попробуйте ещё раз.' : (ATTACH_ERRORS[res?.error] || 'Не удалось привязать заказ. Попробуйте ещё раз.'));
      return;
    }
    hapticNotification('success');
    if (input) input.value = '';
    if (typeof res.balance === 'number') { loyaltyBalance = res.balance; updateLoyaltyBalanceUI(); }
    loadOrders(true);
    loadLoyalty();
    loadNotifications(false);
    loadFortuneStatus({ silent: true });
    if (typeof dollieHistoryLoadedOnce !== 'undefined' && dollieHistoryLoadedOnce) loadLoyaltyHistory(true);
    openAttachResult(res);
  };

  /* ---------- Окно результата ---------- */
  function ensureResultSheet() {
    let sheet = document.getElementById('sheet-order-attached');
    if (sheet) return sheet;
    sheet = document.createElement('div');
    sheet.className = 'bottom-sheet';
    sheet.id = 'sheet-order-attached';
    sheet.innerHTML = `<div class="sheet-handle-area"><div class="sheet-handle"></div></div><div class="sheet-content" id="sheet-order-attached-content"></div>`;
    document.body.appendChild(sheet);
    if (typeof setupSheetDrag === 'function') setupSheetDrag(sheet);
    return sheet;
  }

  function spinWord(n) {
    const m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return 'попытка';
    if ([2, 3, 4].includes(m10) && ![12, 13, 14].includes(m100)) return 'попытки';
    return 'попыток';
  }

  function openAttachResult(res) {
    ensureResultSheet();
    const content = document.getElementById('sheet-order-attached-content');
    const order = res.order || {};
    const rw = res.reward || {};
    const dollies = Number(rw.dollies) || 0;
    const first = Number(rw.first_order_bonus) || 0;
    const spins = Number(rw.fortune_spins) || 0;
    const totalDollies = dollies + first;
    const hasBonus = totalDollies > 0 || spins > 0;

    const bonusItems = [];
    if (dollies > 0) bonusItems.push(`
      <div class="attached-bonus">${RewardIcon(dollies >= 100 ? 'dollies_100' : 'dollies_5')}
        <div class="attached-bonus-main"><div class="attached-bonus-amount">+${dollies} Dollies</div><div class="attached-bonus-label">Бонус за заказ</div></div></div>`);
    if (first > 0) bonusItems.push(`
      <div class="attached-bonus">${RewardIcon('dollies_2')}
        <div class="attached-bonus-main"><div class="attached-bonus-amount">+${first} Dollies</div><div class="attached-bonus-label">За первый заказ</div></div></div>`);
    if (spins > 0) bonusItems.push(`
      <div class="attached-bonus">${FortuneIcon()}
        <div class="attached-bonus-main"><div class="attached-bonus-amount">+${spins} ${spinWord(spins)}</div><div class="attached-bonus-label">Дополнительные вращения в Фортуне</div></div></div>`);

    const buttons = [];
    if (spins > 0) buttons.push(`<button type="button" class="btn btn-primary btn-block" onclick="closeSheet(); openFortune();"><svg class="icon"><use href="#icon-fortune"/></svg> Крутить Фортуну</button>`);
    if (totalDollies > 0) buttons.push(`<button type="button" class="btn ${spins > 0 ? 'btn-secondary' : 'btn-primary'} btn-block" onclick="closeSheet(); openDolliesSheet();"><svg class="icon"><use href="#icon-heart"/></svg> Открыть Dollie Club</button>`);
    buttons.push(`<button type="button" class="btn ${hasBonus ? 'btn-tertiary' : 'btn-primary'} btn-block" onclick="closeSheet(); switchTab('orders');">${hasBonus ? 'Посмотреть заказ' : 'Отлично'}</button>`);

    content.innerHTML = `
      <div class="sheet-header">
        <h2>${res.already_attached ? 'Заказ уже ваш' : 'Заказ привязан'}</h2>
        <button class="sheet-close-btn" onclick="closeSheet()" aria-label="Закрыть"><svg class="icon"><use href="#icon-x"/></svg></button>
      </div>
      <div class="attached-result">
        <div class="attached-icon"><svg class="icon"><use href="#icon-check"/></svg></div>
        <h3>${hasBonus ? 'Вам начислены бонусы!' : (res.already_attached ? 'Этот заказ уже у вас' : 'Готово!')}</h3>
        <div class="attached-order">${escapeHtml(order.title || 'Заказ')} · №${escapeHtml(String(order.id || ''))}<br>Статус: ${escapeHtml(order.status || 'не определён')}</div>
        ${hasBonus ? `<div class="attached-bonus-title">За этот заказ</div><div class="attached-bonus-list">${bonusItems.join('')}</div>` : ''}
        ${!res.already_attached ? `<p class="attached-note">Уведомления о статусе заказа будут приходить в чат с ботом.</p>` : ''}
        ${buttons.join('')}
      </div>`;
    openSheet('order-attached');
  }

  injectAttachCard();
  if (Array.isArray(ordersCache) && !ordersCache.length && document.getElementById('orders-list')?.querySelector('.empty-state')) {
    renderOrdersList();
  }
})();
</script>
<!-- ===== конец блока привязки заказа ===== -->

<!-- ===== DollieLand: Dollies в заявке из каталога ===== -->
<script>
/* Переопределяет форму заявки из каталога: количество, Dollies с галочкой,
   лимит на один заказ и итоговая сумма со скидкой. Итоговую скидку всё равно
   рассчитывает и списывает только сервер. */
(function () {
  const DEFAULT_MAX_PER_ORDER = 300;
  let reqLoyalty = { balance: null, maxPerOrder: DEFAULT_MAX_PER_ORDER, rate: 100 };
  let reqUseDollies = false;

  function rub(n) { return (Number(n) || 0).toLocaleString('ru-RU') + ' ₽'; }

  function calcRequest() {
    const p = catalogCurrentProduct || {};
    const unit = Math.max(0, Number(p.price) || 0);
    const total = unit * catalogRequestQty;
    const balance = Math.max(0, Number(reqLoyalty.balance ?? loyaltyBalance ?? 0) || 0);
    const cap = Math.max(0, Number(reqLoyalty.maxPerOrder) || DEFAULT_MAX_PER_ORDER);
    const rate = Number(reqLoyalty.rate) || 100;
    const usable = Math.min(balance, cap, total);
    const used = reqUseDollies ? usable : 0;
    const discount = Math.min(total, Math.round(used * rate / 100));
    return { unit, total, balance, cap, usable, used, discount, final: Math.max(0, total - discount) };
  }

  async function refreshLoyaltyForRequest() {
    try {
      const d = await apiFetch('/api/me/loyalty', {}, { timeoutMs: 8000, retries: 1 });
      if (d && d.ok) {
        reqLoyalty.balance = Number(d.balance) || 0;
        if (d.max_redeem_per_order) reqLoyalty.maxPerOrder = Number(d.max_redeem_per_order);
        if (d.redemption_rate_rub_per_100) reqLoyalty.rate = Number(d.redemption_rate_rub_per_100);
        loyaltyBalance = reqLoyalty.balance;
        updateLoyaltyBalanceUI();
      }
    } catch (_) {}
    updateRequestSummary();
  }

  window.renderCatalogRequestForm = function () {
    const body = document.getElementById('catalog-request-body');
    const p = catalogCurrentProduct;
    if (!body || !p) return;
    reqUseDollies = false;
    reqLoyalty.balance = loyaltyBalance;
    const img = catalogImages(p)[0];
    const w = formatCatalogWeight(p);
    body.innerHTML = `
      <div class="catalog-req-product">
        <div class="catalog-req-thumb">${img ? `<img src="${escapeAttr(img)}" alt="" onerror="this.remove()">` : `<svg class="icon"><use href="#icon-shop"/></svg>`}</div>
        <div style="min-width:0">
          <div class="catalog-req-name">${escapeHtml(p.name)}</div>
          <div class="catalog-req-price">${escapeHtml(rub(p.price))} за шт.</div>
          ${w ? `<div style="font-size:11px;color:var(--text-secondary);margin-top:2px;">Примерный вес: ${escapeHtml(w)}</div>` : ''}
        </div>
      </div>

      <div class="req-section-title">Количество</div>
      <div class="req-qty-row">
        <div class="qty-stepper">
          <button type="button" id="catalog-qty-minus" onclick="changeCatalogQty(-1)" aria-label="Меньше">−</button>
          <span class="qty-val" id="catalog-qty-val">${catalogRequestQty}</span>
          <button type="button" id="catalog-qty-plus" onclick="changeCatalogQty(1)" aria-label="Больше">+</button>
        </div>
        <div class="req-qty-unit">до ${CATALOG_MAX_QTY} шт.<br>в одной заявке</div>
      </div>

      ${(p.product_type === 'clothing' || p.product_type === 'shoes') ? (() => { const sizes = Array.isArray(p.available_sizes) && p.available_sizes.length ? p.available_sizes : (p.product_type === 'shoes' ? ['35','36','37','38','39','40','41','42'] : ['XS','S','M','L','XL','2XL','3XL']); return `<div class="catalog-size-picker"><div class="req-section-title">${p.product_type === 'shoes' ? 'Выберите размер обуви' : 'Выберите размер одежды'} <span style="color:#C43C6B">*</span></div><div class="catalog-size-options" id="catalog-size-options">${sizes.map(sz => `<button type="button" class="catalog-size-option" data-size="${escapeAttr(String(sz))}" aria-pressed="false" onclick="selectCatalogSize('${escapeAttr(String(sz))}', this)">${escapeHtml(String(sz))}</button>`).join('')}</div><select class="form-select" id="catalog-selected-size" required aria-label="Размер" style="position:absolute;width:1px;height:1px;opacity:0;pointer-events:none"><option value="">Выберите размер</option>${sizes.map(sz => `<option value="${escapeAttr(String(sz))}">${escapeHtml(String(sz))}</option>`).join('')}</select><div id="catalog-size-error" class="catalog-size-help" hidden>Пожалуйста, выберите размер.</div>${p.product_type === 'shoes' ? '<div class="catalog-size-help">Размеры указаны по таблице товара. Перед выбором сверьтесь с последним фото.</div>' : '<div class="catalog-size-help">Выберите размер, который указан на странице товара.</div>'}</div>`; })() : ''}

      <div class="req-dollies" id="req-dollies">
        <div class="req-dollies-row" onclick="toggleRequestDollies()" role="checkbox" aria-checked="false" id="req-dollies-toggle" tabindex="0">
          <span class="req-dollies-check"><svg class="icon"><use href="#icon-check"/></svg></span>
          <span class="req-dollies-text">
            <span class="req-dollies-title" style="display:block">Использовать Dollies</span>
            <span class="req-dollies-sub" id="req-dollies-sub" style="display:block">Загружаем баланс…</span>
          </span>
          <span class="req-dollies-amount" id="req-dollies-amount"></span>
        </div>
        <div class="req-dollies-note">
          <svg class="icon"><use href="#icon-alert-circle"/></svg>
          <span>На один заказ можно использовать <b>не больше <span id="req-dollies-cap">${DEFAULT_MAX_PER_ORDER}</span> Dollies</b>. 1 Dollie = 1 ₽ скидки. Остальные Dollies останутся на балансе.</span>
        </div>
      </div>

      <div class="req-total" id="req-total"></div>

      <div class="req-section-title">Комментарий или пожелание</div>
      <textarea class="review-textarea catalog-req-textarea" id="catalog-comment" maxlength="${CATALOG_MAX_COMMENT}" placeholder="Например: хочу в подарок, удобное время для связи…"></textarea>
      <div class="review-char-count"><span id="catalog-comment-count">0</span>/${CATALOG_MAX_COMMENT}</div>
      <p class="review-form-note">Это заявка, а не оплата. Администратор свяжется с вами в Telegram, чтобы уточнить детали и наличие. Если заявку отменят, использованные Dollies вернутся на баланс.</p>
      <button type="button" class="btn btn-primary btn-block" id="catalog-submit-btn" style="margin-top:14px" onclick="submitCatalogRequest(event); return false;">
        <svg class="icon" style="width:16px;height:16px"><use href="#icon-send"/></svg> Отправить заявку
      </button>`;
    const ta = document.getElementById('catalog-comment');
    ta?.addEventListener('input', () => {
      const c = document.getElementById('catalog-comment-count'); if (c) c.textContent = ta.value.length;
    });
    document.getElementById('req-dollies-toggle')?.addEventListener('keydown', e => {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggleRequestDollies(); }
    });
    updateCatalogQtyButtons();
    refreshLoyaltyForRequest();
  };

  window.toggleRequestDollies = function () {
    const c = calcRequest();
    if (c.usable <= 0) { showToast(c.balance <= 0 ? 'У вас пока нет Dollies' : 'Dollies нельзя применить к этой заявке'); return; }
    reqUseDollies = !reqUseDollies;
    hapticSelection();
    updateRequestSummary();
  };

  function updateRequestSummary() {
    const c = calcRequest();
    if (c.usable <= 0) reqUseDollies = false;
    const r = calcRequest();
    const box = document.getElementById('req-dollies');
    const toggle = document.getElementById('req-dollies-toggle');
    const sub = document.getElementById('req-dollies-sub');
    const amount = document.getElementById('req-dollies-amount');
    const capEl = document.getElementById('req-dollies-cap');
    if (capEl) capEl.textContent = r.cap;
    if (box) {
      box.classList.toggle('on', reqUseDollies);
      box.classList.toggle('disabled', r.usable <= 0 && reqLoyalty.balance != null);
    }
    toggle?.setAttribute('aria-checked', reqUseDollies ? 'true' : 'false');
    if (sub) {
      if (reqLoyalty.balance == null) sub.textContent = 'Загружаем баланс…';
      else if (r.balance <= 0) sub.textContent = 'У вас пока нет Dollies';
      else if (reqUseDollies) sub.textContent = `Спишется ${r.used} из ${r.balance} Dollies`;
      else sub.textContent = `На балансе ${r.balance} Dollies · можно применить ${r.usable}`;
    }
    if (amount) amount.textContent = reqUseDollies && r.discount > 0 ? `−${r.discount.toLocaleString('ru-RU')} ₽` : '';

    const totalBox = document.getElementById('req-total');
    if (totalBox) {
      totalBox.innerHTML = `
        <div class="req-total-row"><span>${escapeHtml(rub(r.unit))} × ${catalogRequestQty} шт.</span><b>${escapeHtml(rub(r.total))}</b></div>
        ${r.discount > 0 ? `<div class="req-total-row discount"><span>Скидка Dollies (−${r.used})</span><b>−${escapeHtml(rub(r.discount))}</b></div>` : ''}
        <div class="req-total-row final"><span>Итого</span><span>${r.discount > 0 ? `<span class="req-total-old">${escapeHtml(rub(r.total))}</span>` : ''}<b>${escapeHtml(rub(r.final))}</b></span></div>
        <div class="req-total-hint">Без учёта веса (доставки из США) и доставки по России — их стоимость рассчитывается отдельно.</div>`;
    }
  }

  window.updateCatalogQtyButtons = function () {
    const v = document.getElementById('catalog-qty-val');
    if (v) v.textContent = catalogRequestQty;
    const minus = document.getElementById('catalog-qty-minus');
    const plus = document.getElementById('catalog-qty-plus');
    if (minus) minus.disabled = catalogRequestQty <= 1;
    if (plus) plus.disabled = catalogRequestQty >= CATALOG_MAX_QTY;
    updateRequestSummary();
  };

  window.changeCatalogQty = function (delta) {
    const next = Math.max(1, Math.min(CATALOG_MAX_QTY, catalogRequestQty + delta));
    if (next === catalogRequestQty) return;
    catalogRequestQty = next;
    hapticSelection();
    updateCatalogQtyButtons();
  };

  function resetSubmitBtn(btn) {
    if (btn) { btn.disabled = false; btn.innerHTML = '<svg class="icon" style="width:16px;height:16px"><use href="#icon-send"/></svg> Отправить заявку'; }
  }

  window.submitCatalogRequest = async function (event) {
    event?.preventDefault?.();
    event?.stopPropagation?.();
    if (catalogRequestInFlight || !catalogCurrentProduct) return;
    if (!userId) { showToast('Откройте приложение из Telegram'); return; }
    catalogRequestInFlight = true;
    const btn = document.getElementById('catalog-submit-btn');
    const comment = (document.getElementById('catalog-comment')?.value || '').trim();
    const sizeControl = document.getElementById('catalog-selected-size');
    if (sizeControl && !sizeControl.value) { const err = document.getElementById('catalog-size-error'); if (err) err.hidden = false; showToast('Выберите размер'); catalogRequestInFlight = false; return; }
    if (btn) { btn.disabled = true; btn.textContent = 'Отправляем…'; }
    try {
      // Telegram ID не передаём — сервер берёт его из подписанного initData.
      // Сумму скидки тоже не передаём: сервер сам считает и списывает Dollies.
      const res = await apiPost('/api/catalog/requests', {
        product_id: catalogCurrentProduct.id,
        quantity: catalogRequestQty,
        comment,
        selected_size: (document.getElementById('catalog-selected-size')?.value || '').trim(),
        use_dollies: reqUseDollies,
      });
      if (!res?.ok) {
        const messages = {
          product_unavailable: 'Этот товар больше недоступен',
          size_required: 'Выберите размер',
          invalid_size: 'Выберите размер из списка',
          invalid_quantity: `Количество — от 1 до ${CATALOG_MAX_QTY}`,
          comment_too_long: `Комментарий не длиннее ${CATALOG_MAX_COMMENT} символов`,
          too_many_requests: 'Слишком много заявок подряд. Попробуйте чуть позже',
          consent_required: 'Сначала примите условия использования',
          insufficient_balance: 'Недостаточно Dollies на балансе',
          unauthorized: 'Откройте приложение из Telegram',
        };
        showToast(messages[res?.error] || 'Не удалось отправить заявку. Попробуйте ещё раз');
        hapticNotification('error');
        if (res?.error === 'product_unavailable') { closeSheet(); loadCatalog(false); }
        if (res?.error === 'insufficient_balance') refreshLoyaltyForRequest();
        resetSubmitBtn(btn);
        return;
      }
      hapticNotification('success');
      const rq = res.request || {};
      const used = Number(rq.dollies_used) || 0;
      if (typeof res.balance === 'number') { loyaltyBalance = res.balance; updateLoyaltyBalanceUI(); }
      document.getElementById('catalog-request-body').innerHTML = `
        <div class="empty-state" style="padding-top:10px;">
          <div class="review-prompt-icon" style="margin:0 auto 12px;"><svg class="icon"><use href="#icon-check"/></svg></div>
          <h3>Заявка отправлена</h3>
          <p>Мы свяжемся с вами для уточнения деталей.</p>
          <div class="req-total" style="text-align:left;margin:0 0 14px;">
            <div class="req-total-row"><span>Номер заявки</span><b>${escapeHtml(rq.id || '')}</b></div>
            <div class="req-total-row"><span>Сумма</span><b>${escapeHtml(rub(rq.total_price))}</b></div>
            ${used > 0 ? `<div class="req-total-row discount"><span>Скидка Dollies (−${used})</span><b>−${escapeHtml(rub(rq.dollies_discount_rub))}</b></div>` : ''}
            <div class="req-total-row final"><span>Итого</span><b>${escapeHtml(rub(rq.price_after_dollies ?? rq.total_price))}</b></div>
          </div>
          ${used > 0 ? `<p style="margin-top:-4px;font-size:12px;">Списано ${used} Dollies. Если заявку отменят, они вернутся на баланс.</p>` : ''}
          <button class="btn btn-primary btn-block" onclick="closeSheet()">Хорошо</button>
        </div>`;
      loadLoyalty();
      loadNotifications(false);
      if (typeof dollieHistoryLoadedOnce !== 'undefined' && dollieHistoryLoadedOnce) loadLoyaltyHistory(true);
    } catch (e) {
      showToast('Нет соединения. Попробуйте ещё раз');
      hapticNotification('error');
      resetSubmitBtn(btn);
    } finally {
      catalogRequestInFlight = false;
    }
  };
})();
</script>
<!-- ===== конец блока Dollies в заявке ===== -->

<!-- ===== DollieLand: «Нет в наличии» + «Сообщить о поступлении» ===== -->
<style>
  .cat-media { position: relative; }
  .cat-oos-badge {
    position: absolute; left: 8px; top: 8px; z-index: 2; pointer-events: none;
    background: rgba(57,44,49,.78); color: #fff; font-size: 10.5px; font-weight: 800;
    padding: 4px 9px; border-radius: 999px; letter-spacing: .2px;
  }
  .cat-gallery.detail + .cat-oos-badge, .cat-media.detail .cat-oos-badge { top: 12px; left: 12px; font-size: 12px; padding: 5px 11px; }
  .catalog-card.oos .cat-gallery img { filter: grayscale(.35); opacity: .85; }
  .catalog-card.oos .catalog-price, .catalog-detail-price.oos { color: var(--text-secondary); }
  .catalog-oos-line { font-size: 11px; font-weight: 700; color: var(--text-secondary); margin-top: 3px; }
  .btn-wait { background: var(--surface); color: var(--pink-accent); border: 1px solid var(--pink-accent); }
  .btn-wait .icon { width: 15px; height: 15px; }
  .btn-wait.on { background: var(--pink-soft); border-color: var(--pink-soft); color: var(--text); }
  .btn-wait:disabled { opacity: .6; }
  .catalog-oos-note {
    display: flex; gap: 8px; align-items: flex-start; font-size: 12.5px; line-height: 1.45;
    color: var(--text-secondary); background: var(--surface-soft); border: 1px solid var(--border);
    border-radius: var(--r-md); padding: 10px 12px; margin: 12px 0 0;
  }
  .catalog-oos-note .icon { width: 16px; height: 16px; color: var(--pink-accent); flex-shrink: 0; margin-top: 1px; }
  .catalog-oos-note b { color: var(--text); }
</style>
<script>
(function () {
  if (typeof NOTIF_ICON === 'object') NOTIF_ICON.catalog_waitlist = 'bell';

  const intro = document.querySelector('#tab-catalog .catalog-intro');
  if (intro) intro.textContent = 'Понравилась кукла — оставьте заявку, и мы свяжемся с вами. Если её нет в наличии, нажмите «Сообщить о поступлении» — мы напишем в бот, как только она появится.';

  const isOOS = p => p && p.in_stock === false;
  const waitInFlight = new Set();

  function waitBtnHTML(p, extraCls) {
    const pid = escapeAttr(String(p.id));
    const on = !!p.waitlisted;
    return `<button type="button" class="btn btn-wait ${on ? 'on' : ''} ${extraCls || ''}" data-wait-btn="${pid}"
      onclick="toggleCatalogWaitlist('${pid}', event); return false;" aria-pressed="${on ? 'true' : 'false'}">
      ${waitBtnInner(on)}</button>`;
  }
  function waitBtnInner(on) {
    return on
      ? `<svg class="icon"><use href="#icon-check"/></svg> Сообщим о поступлении`
      : `<svg class="icon"><use href="#icon-bell"/></svg> Сообщить о поступлении`;
  }
  function syncWaitButtons(pid) {
    const p = catalogCache.find(x => String(x.id) === String(pid));
    if (!p) return;
    document.querySelectorAll(`[data-wait-btn="${CSS.escape(String(pid))}"]`).forEach(btn => {
      btn.classList.toggle('on', !!p.waitlisted);
      btn.setAttribute('aria-pressed', p.waitlisted ? 'true' : 'false');
      btn.innerHTML = waitBtnInner(!!p.waitlisted);
    });
    const note = document.getElementById('catalog-oos-note-text');
    if (note && String(note.dataset.pid) === String(pid)) note.innerHTML = oosNoteText(p);
  }
  function oosNoteText(p) {
    return p.waitlisted
      ? '<b>Вы в списке ожидания.</b> Как только кукла появится, мы пришлём сообщение в чат с ботом. Нажмите кнопку ещё раз, чтобы отписаться.'
      : '<b>Сейчас этой куклы нет в наличии.</b> Нажмите «Сообщить о поступлении» — мы напишем в бот, как только она появится.';
  }

  /* Карточка в сетке */
  window.catalogCardHTML = function (p) {
    const w = formatCatalogWeight(p);
    const pid = escapeAttr(String(p.id));
    const oos = isOOS(p);
    return `
      <article class="catalog-card ${oos ? 'oos' : ''}">
        <div class="cat-media">
          ${catalogGalleryHTML(p, 'card')}
          ${oos ? '<span class="cat-oos-badge">Нет в наличии</span>' : ''}
        </div>
        <div class="catalog-card-body">
          <div class="catalog-card-title">${escapeHtml(p.name)}</div>
          <div class="catalog-price">${escapeHtml(formatRub(p.price))}</div>
          ${oos ? '<div class="catalog-oos-line">Нет в наличии</div>' : ''}
          ${w ? `<div class="catalog-weight">Примерный вес: <b>${escapeHtml(w)}</b></div>` : ''}
          ${p.short_description ? `<div class="catalog-short">${escapeHtml(p.short_description)}</div>` : ''}
          <div class="catalog-actions">
            <button type="button" class="btn btn-secondary" onclick="openCatalogProduct('${pid}')">Подробнее</button>
            ${oos ? waitBtnHTML(p) : `<button type="button" class="btn btn-primary" onclick="openCatalogRequest('${pid}')">Оставить заявку</button>`}
          </div>
        </div>
      </article>`;
  };

  /* Подробная карточка */
  window.catalogDetailHTML = function (p) {
    const w = formatCatalogWeight(p);
    const extra = Array.isArray(p.extra_params) ? p.extra_params.filter(x => x && x.label) : [];
    const pid = escapeAttr(String(p.id));
    const oos = isOOS(p);
    return `
      <div class="sheet-header">
        <h2>${escapeHtml(p.name)}</h2>
        <button class="sheet-close-btn" onclick="closeSheet()" aria-label="Закрыть"><svg class="icon"><use href="#icon-x"/></svg></button>
      </div>
      <div class="cat-media detail">
        ${catalogGalleryHTML(p, 'detail')}
        ${oos ? '<span class="cat-oos-badge">Нет в наличии</span>' : ''}
      </div>
      <div class="catalog-detail-price ${oos ? 'oos' : ''}">${escapeHtml(formatRub(p.price))}</div>
      ${catalogDescriptionHTML(p)}
      ${p.size ? `<div class="info-row"><svg class="icon"><use href="#icon-layers"/></svg>Размер: <b>&nbsp;${escapeHtml(p.size)}</b></div>` : ''}
      ${w ? `<div class="info-row"><svg class="icon"><use href="#icon-package"/></svg>Примерный вес: <b>&nbsp;${escapeHtml(w)}</b></div>` : ''}
      ${extra.map(x => `<div class="info-row"><svg class="icon"><use href="#icon-check"/></svg>${escapeHtml(x.label)}${x.value ? `: <b>&nbsp;${escapeHtml(x.value)}</b>` : ''}</div>`).join('')}
      ${w ? `<div class="catalog-weight-note"><svg class="icon"><use href="#icon-alert-circle"/></svg><span>Вес указан примерно. Итоговая стоимость определяется после взвешивания куклы на складе в США и может отличаться.</span></div>` : ''}
      <div class="help-item weight-faq" id="weight-faq">
        <button type="button" class="help-item-head" onclick="toggleWeightFaq()">
          <svg class="icon"><use href="#icon-help-circle"/></svg>
          <span class="label">Что такое вес?</span>
          <svg class="icon chev"><use href="#icon-chevron-down"/></svg>
        </button>
        <div class="help-item-body">${WEIGHT_FAQ_HTML}</div>
      </div>
      ${oos ? `
        <div class="catalog-oos-note"><svg class="icon"><use href="#icon-bell"/></svg><span id="catalog-oos-note-text" data-pid="${pid}">${oosNoteText(p)}</span></div>
        ${waitBtnHTML(p, 'btn-block')}`
      : `<button type="button" class="btn btn-primary btn-block" style="margin-top:14px" onclick="openCatalogRequest('${pid}')">Оставить заявку</button>`}
    `;
  };

  /* Заявку на отсутствующую куклу не открываем */
  const origOpenCatalogRequest = window.openCatalogRequest;
  window.openCatalogRequest = function (productId) {
    const p = catalogCache.find(x => String(x.id) === String(productId));
    if (isOOS(p)) { showToast('Этой куклы сейчас нет в наличии'); return; }
    return origOpenCatalogRequest(productId);
  };

  /* Подписка / отписка */
  window.toggleCatalogWaitlist = async function (productId, event) {
    event?.preventDefault?.();
    event?.stopPropagation?.();
    const pid = String(productId);
    const p = catalogCache.find(x => String(x.id) === pid);
    if (!p || waitInFlight.has(pid)) return;
    if (!userId) { showToast('Откройте приложение из Telegram'); return; }
    const subscribe = !p.waitlisted;
    waitInFlight.add(pid);
    document.querySelectorAll(`[data-wait-btn="${CSS.escape(pid)}"]`).forEach(b => b.disabled = true);
    try {
      const res = await apiPost('/api/catalog/' + encodeURIComponent(pid) + '/waitlist', { subscribe });
      if (!res?.ok) {
        const messages = {
          already_in_stock: 'Кукла уже снова в наличии — можно оставить заявку!',
          product_unavailable: 'Эта кукла больше недоступна',
          consent_required: 'Сначала примите условия использования',
          unauthorized: 'Откройте приложение из Telegram',
        };
        showToast(messages[res?.error] || 'Не удалось сохранить. Попробуйте ещё раз');
        hapticNotification(res?.error === 'already_in_stock' ? 'success' : 'error');
        if (res?.error === 'already_in_stock' || res?.error === 'product_unavailable') {
          if (res?.error === 'product_unavailable') closeSheet();
          await loadCatalog(false);
          if (currentOpenSheetId === 'catalog-product' && res?.error === 'already_in_stock') openCatalogProduct(pid);
        }
        return;
      }
      p.waitlisted = !!res.waitlisted;
      hapticNotification('success');
      showToast(p.waitlisted ? 'Сообщим в боте, как только кукла появится' : 'Вы отписались от уведомления');
      syncWaitButtons(pid);
    } catch (e) {
      showToast('Нет соединения. Попробуйте ещё раз');
      hapticNotification('error');
    } finally {
      waitInFlight.delete(pid);
      document.querySelectorAll(`[data-wait-btn="${CSS.escape(pid)}"]`).forEach(b => b.disabled = false);
    }
  };

  // Если каталог уже успели отрисовать старой версией — перерисуем.
  if (typeof catalogLoadedOnce !== 'undefined' && catalogLoadedOnce) renderCatalog();
})();
</script>
<!-- ===== конец блока «Нет в наличии» ===== -->

<!-- ===== DollieLand: иконка на главном экране + полноэкранный режим ===== -->
<style>
  /* Карточка-подсказка на главной */
  .homescreen-card { position: relative; }
  .homescreen-card[hidden] { display: none !important; }
  .homescreen-card .orders-summary-icon { background: var(--pink-soft); }
  .homescreen-card .hs-text { display: flex; flex-direction: column; gap: 2px; }
  .homescreen-card .hs-title { font-size: 13.5px; font-weight: 700; color: var(--text); }
  .homescreen-card .hs-sub { font-size: 11.5px; font-weight: 600; color: var(--text-secondary); }
  .homescreen-card .hs-close {
    width: 30px; height: 30px; border-radius: 50%; flex-shrink: 0;
    display: flex; align-items: center; justify-content: center;
    color: var(--text-secondary); background: var(--bg);
  }
  .homescreen-card .hs-close .icon { width: 14px; height: 14px; }

  /* Переключатель полноэкранного режима в «Оформлении» */
  .fs-setting { margin-top: 14px; }
  .fs-setting .privacy-row-desc b { color: var(--text); }

  /* Окно-инструкция */
  .install-logo {
    width: 88px; height: 88px; margin: 4px auto 14px;
    border-radius: 22px;
    overflow: hidden;
    box-shadow: var(--shadow-card), 0 0 0 1px var(--border);
    background: var(--surface);
  }
  .install-logo img { width: 100%; height: 100%; object-fit: cover; display: block; }

  .hs-sheet-art {
    width: 76px; height: 76px; border-radius: 24px; margin: 4px auto 14px;
    background: linear-gradient(150deg, var(--pink-soft), var(--surface-soft));
    display: flex; align-items: center; justify-content: center;
    font-family: 'Fraunces', serif; font-style: italic; font-weight: 600; font-size: 36px; color: var(--pink-accent);
    box-shadow: var(--shadow-card);
  }
  .hs-sheet h3 { text-align: center; font-family: 'Fraunces', serif; font-style: italic; font-weight: 600; font-size: 22px; }
  .hs-sheet p { text-align: center; font-size: 13.5px; color: var(--text-secondary); line-height: 1.5; margin: 6px auto 16px; max-width: 320px; }
  .hs-steps { display: grid; gap: 8px; margin-bottom: 14px; }
  .hs-step { display: flex; gap: 10px; align-items: flex-start; background: var(--surface-soft); border: 1px solid var(--border); border-radius: 14px; padding: 11px 12px; font-size: 12.5px; line-height: 1.45; color: var(--text-secondary); }
  .hs-step b { color: var(--text); }
  .hs-step-num { width: 22px; height: 22px; border-radius: 50%; background: var(--pink-soft); color: var(--pink-accent); font-size: 11px; font-weight: 800; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
</style>

<div class="bottom-sheet" id="sheet-homescreen">
  <div class="sheet-handle-area"><div class="sheet-handle"></div></div>
  <div class="sheet-content hs-sheet">
    <div class="sheet-header">
      <h2>DollieLand на экране</h2>
      <button class="sheet-close-btn" onclick="closeSheet()" aria-label="Закрыть"><svg class="icon"><use href="#icon-x"/></svg></button>
    </div>
    <div id="homescreen-sheet-body"></div>
  </div>
</div>

<script>
(function () {
  const tg = window.Telegram?.WebApp;
  const FS_KEY = 'dollieland_fullscreen';            // '1' | '0'
  const HS_DISMISS_KEY = 'dollieland_hs_card_dismissed';
  const isMobile = !!tg && ['ios', 'android', 'android_x'].includes(tg.platform);
  const supports = v => !!tg && typeof tg.isVersionAtLeast === 'function' && tg.isVersionAtLeast(v);

  const canHomeScreen = supports('8.0') && typeof tg.addToHomeScreen === 'function';
  const canFullscreen = supports('8.0') && typeof tg.requestFullscreen === 'function' && isMobile;
  let homeScreenStatus = canHomeScreen ? 'unknown' : 'unsupported';

  function lsGet(k) { try { return localStorage.getItem(k); } catch (_) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (_) {} }

  /* ---------- Безопасные отступы ----------
     В полноэкранном режиме контент уходит под статус-бар и кнопки Telegram
     («Закрыть», «⋯»), поэтому сверху добавляем оба отступа из Telegram. */
  let safeAreaKey = '';
  function applySafeArea() {
    const root = document.documentElement;
    if (!tg) return;
    const sa = tg.safeAreaInset || {};
    const csa = tg.contentSafeAreaInset || {};
    const top = tg.isFullscreen ? (sa.top || 0) + (csa.top || 0) : null;
    const bottom = (sa.bottom || 0) + (csa.bottom || 0);
    const key = top + '|' + bottom;
    if (key === safeAreaKey) return;          // ничего не изменилось — не трогаем стили
    safeAreaKey = key;
    if (top !== null) {
      root.style.setProperty('--safe-t', top + 'px');
      root.classList.add('tg-fullscreen');
    } else {
      root.style.removeProperty('--safe-t');
      root.classList.remove('tg-fullscreen');
    }
    if (bottom > 0) root.style.setProperty('--safe-b', bottom + 'px');
    else root.style.removeProperty('--safe-b');
  }

  /* ---------- Полноэкранный режим ---------- */
  function fullscreenWanted() {
    const v = lsGet(FS_KEY);
    return v == null ? true : v === '1';                // по умолчанию — включён на телефонах
  }
  function enterFullscreen() {
    if (!canFullscreen || tg.isFullscreen) return;
    try { tg.requestFullscreen(); } catch (_) {}
  }
  function exitFullscreen() {
    if (!canFullscreen || !tg.isFullscreen) return;
    try { tg.exitFullscreen(); } catch (_) {}
  }

  if (tg) {
    // Приложение не закрывается случайным свайпом вниз (листание шторок, фото).
    try { if (supports('7.7')) tg.disableVerticalSwipes(); } catch (_) {}
    ['safeAreaChanged', 'contentSafeAreaChanged', 'fullscreenChanged']
      .forEach(ev => { try { tg.onEvent(ev, applySafeArea); } catch (_) {} });
    try {
      tg.onEvent('fullscreenFailed', (e) => {
        if (e?.error !== 'ALREADY_FULLSCREEN') console.warn('DollieLand: fullscreen не включился —', e?.error);
      });
    } catch (_) {}
    applySafeArea();
    if (canFullscreen && fullscreenWanted()) enterFullscreen();
  }

  /* Переключатель в «Оформлении» */
  function renderFullscreenSetting() {
    if (!canFullscreen) return;
    const list = document.getElementById('theme-options-list');
    if (!list) return;
    let box = document.getElementById('fs-setting');
    if (!box) {
      box = document.createElement('div');
      box.id = 'fs-setting';
      box.className = 'privacy-card fs-setting';
      list.insertAdjacentElement('afterend', box);
    }
    const on = fullscreenWanted();
    box.innerHTML = `
      <div class="privacy-row">
        <div class="privacy-row-text">
          <div class="privacy-row-title">Полноэкранный режим</div>
          <div class="privacy-row-desc">DollieLand открывается на весь экран, <b>как обычное приложение</b>, без шапки Telegram.</div>
        </div>
        <button type="button" class="toggle-switch ${on ? 'on' : ''}" onclick="toggleDollieFullscreen()" aria-pressed="${on}" aria-label="Полноэкранный режим"></button>
      </div>`;
  }
  window.toggleDollieFullscreen = function () {
    const next = !fullscreenWanted();
    lsSet(FS_KEY, next ? '1' : '0');
    hapticSelection();
    if (next) enterFullscreen(); else exitFullscreen();
    renderFullscreenSetting();
  };
  const origRenderThemeOptionsList = window.renderThemeOptionsList;
  if (typeof origRenderThemeOptionsList === 'function') {
    window.renderThemeOptionsList = function () {
      origRenderThemeOptionsList.apply(this, arguments);
      renderFullscreenSetting();
    };
  }
  renderFullscreenSetting();

  /* ---------- Иконка на главном экране ---------- */
  function refreshHomeScreenUI() {
    const card = document.getElementById('homescreen-card');
    const show = canHomeScreen && homeScreenStatus === 'missed' && lsGet(HS_DISMISS_KEY) !== '1';
    if (card) card.hidden = !show;
  }

  function checkHomeScreen() {
    if (!canHomeScreen || typeof tg.checkHomeScreenStatus !== 'function') { refreshHomeScreenUI(); return; }
    try {
      tg.checkHomeScreenStatus(status => {
        homeScreenStatus = status || 'unknown';
        refreshHomeScreenUI();
      });
    } catch (_) { refreshHomeScreenUI(); }
  }

  if (canHomeScreen) {
    try {
      tg.onEvent('homeScreenAdded', () => {
        homeScreenStatus = 'added';
        lsSet(HS_DISMISS_KEY, '1');
        refreshHomeScreenUI();
        if (currentOpenSheetId === 'homescreen') renderHomeScreenSheet();
        hapticNotification('success');
        showToast('Готово! DollieLand теперь на главном экране');
      });
      tg.onEvent('homeScreenChecked', e => {
        if (e?.status) { homeScreenStatus = e.status; refreshHomeScreenUI(); }
      });
    } catch (_) {}
  }

  function renderHomeScreenSheet() {
    const body = document.getElementById('homescreen-sheet-body');
    if (!body) return;
    let html = `<div class="install-logo"><img src="icons/apple-touch-icon.png" alt="DollieLand" decoding="async" onerror="this.parentNode.outerHTML='<div class=&quot;hs-sheet-art&quot;>D</div>'"></div>`;
    if (!canHomeScreen || homeScreenStatus === 'unsupported') {
      html += `
        <h3>Нужна новая версия Telegram</h3>
        <p>Добавлять Mini App на главный экран умеют только свежие версии Telegram.</p>
        <div class="hs-steps">
          <div class="hs-step"><span class="hs-step-num">1</span><span>Обновите <b>Telegram</b> в App Store или Google Play.</span></div>
          <div class="hs-step"><span class="hs-step-num">2</span><span>Откройте DollieLand снова и нажмите <b>«Добавить на главный экран»</b> в профиле.</span></div>
        </div>
        <button type="button" class="btn btn-secondary btn-block" onclick="closeSheet()">Понятно</button>`;
    } else if (homeScreenStatus === 'added') {
      html += `
        <h3>Уже на экране</h3>
        <p>Иконка DollieLand есть на главном экране вашего телефона — открывайте магазин в одно касание.</p>
        <button type="button" class="btn btn-primary btn-block" onclick="closeSheet()">Отлично</button>`;
    } else {
      html += `
        <h3>DollieLand в одно касание</h3>
        <p>Добавьте иконку на главный экран телефона — заказы, каталог и Фортуна будут открываться сразу, как обычное приложение.</p>
        <button type="button" class="btn btn-primary btn-block" onclick="addDollieToHomeScreen()">
          <svg class="icon"><use href="#icon-house"/></svg> Добавить на главный экран
        </button>
        <button type="button" class="btn btn-tertiary btn-block" onclick="closeSheet()">Позже</button>`;
    }
    body.innerHTML = html;
  }

  window.openHomeScreenSheet = function () {
    renderHomeScreenSheet();
    openSheet('homescreen');
    checkHomeScreen();
  };

  window.addDollieToHomeScreen = function () {
    if (!canHomeScreen) { openHomeScreenSheet(); return; }
    hapticImpact('medium');
    try { tg.addToHomeScreen(); }
    catch (_) { showToast('Не получилось. Обновите Telegram и попробуйте ещё раз'); }
  };

  window.dismissHomeScreenCard = function (event) {
    event?.stopPropagation?.();
    lsSet(HS_DISMISS_KEY, '1');
    refreshHomeScreenUI();
    hapticSelection();
  };

  /* Карточка-подсказка на главной (показывается, пока иконку не добавили и не закрыли) */
  (function injectHomeCard() {
    if (!canHomeScreen || !isMobile) return;
    const anchor = document.getElementById('orders-summary-card');
    if (!anchor || document.getElementById('homescreen-card')) return;
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'orders-summary-card homescreen-card';
    card.id = 'homescreen-card';
    card.hidden = true;
    card.setAttribute('onclick', 'addDollieToHomeScreen()');
    card.innerHTML = `
      <div class="orders-summary-icon"><svg class="icon"><use href="#icon-house"/></svg></div>
      <div class="orders-summary-text hs-text">
        <span class="hs-title">DollieLand на главный экран</span>
        <span class="hs-sub">Открывайте в одно касание, как приложение</span>
      </div>
      <span class="hs-close" role="button" aria-label="Скрыть" onclick="dismissHomeScreenCard(event)"><svg class="icon"><use href="#icon-x"/></svg></span>`;
    anchor.insertAdjacentElement('afterend', card);
  })();

  /* ---------- Плавный запуск без «прыжков» ----------
     1) Тема (светлая/тёмная) запоминается, чтобы прелоадер сразу был нужного цвета.
     2) Шапка и фон Telegram красятся в цвет приложения — без чёрных/белых вспышек.
     3) Прелоадер не исчезает, пока Telegram не перешёл в полноэкранный режим,
        поэтому пользователь не видит, как экран «перепрыгивает». */
  const THEME_KEY = 'dollieland_theme_mode';
  function paintTelegramChrome(mode) {
    const custom = typeof themeConfig === 'object' &&
      themeConfig.theme &&
      themeConfig.theme['colors_' + (mode === 'dark' ? 'dark' : 'light')];
    syncTelegramChrome(custom?.background || getCurrentAppBackground());
  }
  paintTelegramChrome(lsGet(THEME_KEY) || document.documentElement.dataset.theme);

  const origApplyTheme = window.applyTheme;
  if (typeof origApplyTheme === 'function') {
    window.applyTheme = function () {
      origApplyTheme.apply(this, arguments);
      const mode = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
      lsSet(THEME_KEY, mode);
      paintTelegramChrome(mode);
    };
  }

  const origHidePreloader = window.hidePreloader;
  if (typeof origHidePreloader === 'function') {
    window.hidePreloader = function () {
      const needWait = canFullscreen && fullscreenWanted() && !tg.isFullscreen;
      if (!needWait) { origHidePreloader(); return; }
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        try {
          tg.offEvent?.('fullscreenChanged', finish);
          tg.offEvent?.('fullscreenFailed', finish);
          applySafeArea();
        } finally { setTimeout(origHidePreloader, 120); }
      };
      const timer = setTimeout(finish, 900);
      try { tg.onEvent('fullscreenChanged', finish); tg.onEvent('fullscreenFailed', finish); } catch (_) {}
    };
  }

  const sheetEl = document.getElementById('sheet-homescreen');
  if (sheetEl && typeof setupSheetDrag === 'function') setupSheetDrag(sheetEl);

  checkHomeScreen();
})();
</script>
<!-- ===== конец блока «главный экран» ===== -->

<style id="dl-typing-and-toast-fix">
  /* Шрифт от 16px — iOS не зумит и не перестраивает страницу при фокусе */
  .sr-input, .sr-select, .sr-textarea, .attach-input, #track-input, .review-textarea { font-size: 16px; }

  /* При вводе останавливаем только декоративную анимацию. */
  html.dl-typing #theme-decorations .halloween-star { animation-play-state: paused !important; }

  /* Уведомления: в тёмной теме — светлая плашка с тёмным текстом */
  .toast { background: #392C31; color: #FFFFFF; }
  html[data-theme="dark"] .toast {
    background: #F5E9EC; color: #241A1E;
    box-shadow: 0 10px 28px rgba(0, 0, 0, .45);
  }
</style>
<script id="dl-typing-fix-js">
(function () {
  const root = document.documentElement;
  const viewport = window.visualViewport;
  const nav = document.querySelector('.bottom-nav');
  // Android может уменьшить само окно. На iOS клавиатура часто закрывает
  // лишь его нижнюю часть. Компенсируем только фактическое перекрытие.
  let frame = 0;
  function positionNav() {
    if (!viewport || !nav || frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const covered = Math.max(0, Math.round(root.clientHeight - viewport.height - viewport.offsetTop));
      const shift = Math.abs(viewport.scale - 1) < .01 && root.classList.contains('dl-typing') ? -covered : 0;
      const value = shift + 'px';
      if (nav.style.getPropertyValue('--nav-shift') !== value) nav.style.setProperty('--nav-shift', value);
    });
  }
  let revealTimer;
  function onViewportResize() {
    positionNav();
    clearTimeout(revealTimer);
    const input = document.activeElement;
    if (!input?.closest('#tab-orders, #tab-catalog') || !isTypingField(input)) return;
    // Дожидаемся окончания движения клавиатуры, чтобы прокрутить поле только один раз.
    revealTimer = setTimeout(() => {
      if (input !== document.activeElement || !nav) return;
      const overlap = input.getBoundingClientRect().bottom + 22 - nav.getBoundingClientRect().top;
      if (overlap > 0) window.scrollBy({top: Math.ceil(overlap), behavior:'instant'});
    }, 120);
  }
  viewport?.addEventListener('resize', onViewportResize);
  viewport?.addEventListener('scroll', positionNav);
  window.addEventListener('resize', onViewportResize);
  let blurTimer = null;
  document.addEventListener('focusin', e => {
    if (!isTypingField(e.target)) return;
    clearTimeout(blurTimer);
    root.classList.add('dl-typing');
    onViewportResize();
  });
  document.addEventListener('focusout', () => {
    clearTimeout(blurTimer);
    blurTimer = setTimeout(() => {
      if (!isTypingField(document.activeElement)) root.classList.remove('dl-typing');
      positionNav();
    }, 250);
  });
})();
</script>

<!-- ===== DollieLand: «Поиск для меня» — все поля обязательны ===== -->
<!-- Вставить в index.html прямо перед 
<!-- =========================================================
     DOLLIELAND — SPEED OPTIMIZATION V3
     Дополнительный блок. Не заменяет существующие скрипты.
     ========================================================= -->
<script id="dl-speed-js-v3">
(function () {
  'use strict';

  if (window.__dlSpeedV3) return;
  window.__dlSpeedV3 = true;

  const log = (...args) => console.log('[DollieLand Speed]', ...args);

  /* ---------------------------------------------------------
     1. URL миниатюр
     Оригиналы остаются в данных товара и используются лайтбоксом.
     --------------------------------------------------------- */

  const THUMB_RE =
    /^(?:https?:\/\/dollieland\.pythonanywhere\.com)?\/static\/(catalog|reviews|banners|search_requests)\/([^\/?#]+)(?:[?#].*)?$/i;

  function thumbUrl(url, width) {
    const match = THUMB_RE.exec(String(url || ''));
    if (!match) return null;

    return `${API_BASE}/img/${width}/${match[1]}/${match[2]}`;
  }

  window.dlThumbUrl = thumbUrl;

  /* ---------------------------------------------------------
     2. Правила обработки изображений
     --------------------------------------------------------- */

  const THUMB_RULES = [
    ['.cat-gallery.card img', 480, false],
    ['.cat-gallery.detail img', 800, false],
    ['.coll-img img', 320, true],
    ['.catalog-req-thumb img', 160, false],
    ['.vr-dots img', 160, true],
    ['.vr-img img', 160, true],
    ['.review-photo-thumb img', 320, true],
    ['.reviews-photo-cell img', 320, true],
    ['.my-review-photos img', 320, true],
    ['.banner-image-wrap img', 320, false],
    ['.sr-row-thumb img', 160, true],
    ['.sr-preview img', 320, false],
    ['.sr-gallery img', 800, false]
  ];

  function processImg(img) {
    if (!img || img.tagName !== 'IMG' || img.dataset.dlOrig) return;

    const src = img.getAttribute('src');
    if (!src || img.currentSrc || img.complete || /^(blob:|data:)/i.test(src)) return;

    for (const [selector, width, lazy] of THUMB_RULES) {
      if (!img.matches(selector)) continue;

      const thumbnail = thumbUrl(src, width);
      if (!thumbnail || thumbnail === src) return;

      // Запоминаем исходный URL, чтобы восстановить фото при ошибке.
      img.dataset.dlOrig = src;
      img.decoding = 'async';

      if (lazy) {
        img.loading = 'lazy';
        img.removeAttribute('fetchpriority');
      }

      img.setAttribute('src', thumbnail);
      return;
    }
  }

  function processTree(node) {
    if (!node || node.nodeType !== 1) return;

    if (node.tagName === 'IMG') processImg(node);

    if (node.querySelectorAll) {
      node.querySelectorAll('img').forEach(processImg);
    }
  }

  /* ---------------------------------------------------------
     3. Наблюдение за динамически добавленными изображениями
     --------------------------------------------------------- */

  function startImageObserver() {
    if (!document.body || window.__dlSpeedImageObserver) return;

    const observer = new MutationObserver(mutations => {
      for (const mutation of mutations) {
        mutation.addedNodes.forEach(processTree);
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });

    window.__dlSpeedImageObserver = observer;
    processTree(document.body);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startImageObserver, { once: true });
  } else {
    startImageObserver();
  }

  /* ---------------------------------------------------------
     4. Если миниатюра не загрузилась — вернуть оригинал
     --------------------------------------------------------- */

  document.addEventListener('error', event => {
    const img = event.target;

    if (!img || img.tagName !== 'IMG' || !img.dataset.dlOrig) return;

    const original = img.dataset.dlOrig;
    if (img.getAttribute('src') === original) return;

    delete img.dataset.dlOrig;

    // Останавливаем дальнейшую обработку этого события,
    // чтобы другие обработчики не мешали восстановлению.
    event.stopPropagation();
    event.stopImmediatePropagation();

    img.setAttribute('src', original);
  }, true);

  /* ---------------------------------------------------------
     5. Не вмешиваемся в штатную галерею каталога.
     В ней уже есть upgradeCatalogGallery(), catalogImages()
     и openCatalogLightbox(). Оригиналы фотографий сохраняются.
     --------------------------------------------------------- */

  /* ---------------------------------------------------------
     6. Ненавязчивая предварительная загрузка каталога.
     Только после штатного подтверждения согласия.
     --------------------------------------------------------- */

  let prefetchStarted = false;
  let prefetchScheduled = false;


  function prefetchCatalog() {
    if (prefetchStarted) return;

    try {
      if (
        !userId ||
        !consentAccepted ||
        catalogLoadedOnce ||
        catalogLoadInflight ||
        typeof window.loadCatalog !== 'function'
      ) {
        return;
      }

      prefetchStarted = true;

      Promise.resolve(window.loadCatalog(false))
        .then(() => {
          if (!catalogLoadedOnce || !Array.isArray(catalogCache)) {
            prefetchStarted = false;
            return;
          }

          log('Предварительная загрузка каталога завершена');
        })
        .catch(error => {
          prefetchStarted = false;
          log('Предварительная загрузка каталога не удалась:', error);
        });

    } catch (error) {
      prefetchStarted = false;
      log('Ошибка предварительной загрузки:', error);
    }
  }

  function scheduleCatalogPrefetch() {
    if (prefetchScheduled || prefetchStarted || !consentAccepted) return;

    prefetchScheduled = true;

    const run = () => {
      prefetchScheduled = false;
      if (consentAccepted) prefetchCatalog();
    };

    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(run, { timeout: 4000 });
    } else {
      window.setTimeout(run, 1200);
    }
  }

  // Даём штатному запуску приложения завершить проверку согласия.
  // Если пользователь примет условия позже, повторные проверки
  // заметят это и запустят предзагрузку.
  let consentWatchCount = 0;

  const consentWatcher = window.setInterval(() => {
    consentWatchCount++;

    if (consentAccepted) {
      window.clearInterval(consentWatcher);
      window.setTimeout(scheduleCatalogPrefetch, 6000);
      return;
    }

    if (consentWatchCount >= 120) {
      window.clearInterval(consentWatcher);
    }
  }, 1000);

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && consentAccepted) {
      scheduleCatalogPrefetch();
    }
  });

  log('Оптимизация V3 подключена');

})();
</script>
<!-- ===== конец DollieLand Speed Optimization V3 ===== -->




<style id="dl-orders-ref-css">
  #tab-orders .screen-header h1{font-size:30px;font-weight:800;letter-spacing:-.5px;color:#4A1D30}
  html[data-theme="dark"] #tab-orders .screen-header h1{color:var(--text)}
  #tab-orders .screen-header{margin-bottom:12px}
  #tab-orders .screen-header-actions .pill-btn{width:44px;height:44px;padding:0;justify-content:center;border-radius:50%;box-shadow:0 6px 16px rgba(231,142,173,.14)}
  #tab-orders .screen-header-actions .pill-btn .icon{width:20px;height:20px}
  #orders-sort-label{display:none}

  .ord-chips{display:flex;gap:8px;overflow-x:auto;margin:0 -18px 12px;padding:2px 18px 4px;scrollbar-width:none}
  .ord-chips::-webkit-scrollbar{display:none}
  .ord-chip{flex:0 0 auto;display:inline-flex;gap:6px;align-items:center;padding:8px 14px;border-radius:999px;background:rgba(255,255,255,.75);border:1px solid rgba(255,255,255,.95);font-size:13px;font-weight:700;color:var(--text);box-shadow:0 4px 12px rgba(231,142,173,.08)}
  .ord-chip .n{font-weight:600;color:var(--text-secondary)}
  .ord-chip.active{background:linear-gradient(135deg,#F192B3,#E5679A);color:#fff;box-shadow:0 6px 16px rgba(229,103,154,.28)}
  .ord-chip.active .n{color:rgba(255,255,255,.9)}

  .ord-add{width:100%;display:flex;align-items:center;gap:14px;padding:14px 16px;margin-bottom:12px;text-align:left;color:var(--text);
    background:rgba(255,255,255,.78);border:1px solid rgba(255,255,255,.95);border-radius:22px;box-shadow:0 8px 22px rgba(231,142,173,.12)}
  .ord-add-ico{flex:none;width:48px;height:48px;border-radius:14px;background:var(--pink-soft);color:#e66596;display:grid;place-items:center}
  .ord-add-ico .icon{width:26px;height:26px;stroke-width:1.9;display:block}
  .ord-add b{display:block;font-size:16px;font-weight:800}
  .ord-add-copy{min-width:0}
  .ord-add-copy small{display:block;font-size:12.5px;line-height:1.3;color:var(--text-secondary);margin-top:3px}
  .ord-add[aria-expanded="true"]>.icon{transform:rotate(90deg)}
  #attach-card .attach-card-head{display:none}
  #attach-card .attach-input:focus-visible{outline:none;border-color:var(--pink-accent)}
  .ord-add>.icon{margin-left:auto;width:18px;height:18px;color:var(--text-secondary)}
  #attach-card{display:none}
  #attach-card.show{display:block}

  .oc{width:100%;display:flex;align-items:flex-start;gap:14px;padding:16px 14px 16px 16px;margin-bottom:12px;text-align:left;color:var(--text);
    background:rgba(255,255,255,.78);border:1px solid rgba(255,255,255,.95);border-radius:24px;box-shadow:0 8px 22px rgba(231,142,173,.12)}
  .oc:active{transform:scale(.985)}
  .oc-thumb{flex:none;width:48px;height:48px;border-radius:16px;background:var(--pink-soft);color:var(--pink-accent);display:flex;align-items:center;justify-content:center;overflow:hidden}
  .oc-thumb .icon{width:26px;height:26px;stroke-width:1.5}
  .oc-thumb{position:relative}
  .oc-thumb img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .16s ease}
  .oc-thumb img.loaded{opacity:1}
  .oc-main{flex:1;min-width:0}
  .oc-title{font-size:15px;font-weight:800;line-height:1.25;overflow-wrap:anywhere}
  .oc-id{font-size:13px;color:var(--text-secondary);margin-top:3px}
  .oc-st{display:flex;align-items:center;gap:8px;margin-top:10px;font-size:14px;font-weight:700;color:var(--pink-accent)}
  .oc-st .icon{width:22px;height:22px;stroke-width:1.5}
  .oc-bar{height:7px;border-radius:4px;background:#EFE3E8;margin-top:12px;overflow:hidden}
  .oc-bar i{display:block;height:100%;border-radius:4px;background:linear-gradient(90deg,#F5A3C0,#E5679A)}
  html[data-theme="dark"] .oc-bar{background:var(--border)}
  .oc>.icon{position:absolute;right:10px;top:38px;width:18px;height:18px;color:var(--text-secondary)}

  /* Страница заказа */
  #order-page{position:fixed;inset:0;z-index:45;overflow-y:auto;overscroll-behavior:contain;background:var(--bg);display:none;
    padding:calc(var(--safe-t) + 12px) 15px calc(var(--nav-h) + var(--safe-b) + 24px)}
  #order-page.open{display:block}
  #order-page .op-wrap{max-width:480px;margin:0 auto}
  .op-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
  .op-back{display:inline-flex;align-items:center;gap:6px;font-size:17px;font-weight:600;color:var(--pink-accent)}
  .op-back .icon{width:22px;height:22px}
  .op-card{background:rgba(255,255,255,.82);border:1px solid rgba(255,255,255,.95);border-radius:26px;padding:16px;margin-bottom:14px;box-shadow:0 8px 22px rgba(231,142,173,.12)}
  html[data-theme="dark"] .op-card{background:var(--surface);border-color:var(--border)}
  .op-head{display:flex;gap:14px;align-items:flex-start;margin-bottom:14px}
  .op-photo{flex:none;width:76px;height:76px;border-radius:18px;background:var(--pink-soft);color:var(--pink-accent);display:flex;align-items:center;justify-content:center;overflow:hidden;padding:0;position:relative}
  .op-photo img{width:100%;height:100%;object-fit:cover}
  .op-photo img[hidden]{display:none}
  .op-photo span:not(.cnt){font-size:11px;overflow-wrap:anywhere}
  .op-photo .icon{width:34px;height:34px}
  .op-photo .cnt{position:absolute;right:4px;bottom:4px;background:rgba(30,20,24,.6);color:#fff;font-size:10px;font-weight:800;padding:2px 6px;border-radius:999px}
  .op-title{font-size:18px;font-weight:800;line-height:1.2;overflow-wrap:anywhere}
  .op-num{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:10px;font-size:14px;color:var(--text-secondary)}
  .op-num button{color:var(--text-secondary);width:30px;height:30px;display:flex;align-items:center;justify-content:center}
  .op-num .icon{width:20px;height:20px}
  .op-banner{display:flex;align-items:center;gap:14px;padding:16px;border-radius:20px;background:linear-gradient(100deg,#FCE9F0,#FADCE8);margin-bottom:16px}
  html[data-theme="dark"] .op-banner{background:var(--pink-soft)}
  .op-banner .icon{width:42px;height:42px;color:var(--pink-accent);stroke-width:1.3}
  .op-banner b{display:block;font-size:22px;font-weight:800;color:var(--pink-accent)}
  .op-banner span{display:block;font-size:13.5px;color:var(--text-secondary);margin-top:2px}
  .op-tl{padding:0 4px}
  .op-step{position:relative;display:flex;gap:16px;padding-bottom:20px}
  .op-step:last-child{padding-bottom:0}
  .op-step::before{content:'';position:absolute;left:14px;top:30px;bottom:-4px;width:2px;background:#EBDDE3}
  .op-step.done::before{background:var(--pink)}
  .op-step:last-child::before{display:none}
  .op-dot{flex:none;width:30px;height:30px;border-radius:50%;background:#EBDDE3;display:flex;align-items:center;justify-content:center;color:#fff;z-index:1}
  .op-step:not(.done):not(.current) .op-dot{width:20px;height:20px;margin:5px}
  .op-step.done .op-dot{background:var(--pink-accent)}
  .op-step.done .op-dot .icon{width:16px;height:16px;stroke-width:3}
  .op-step.current .op-dot{background:#fff;border:2px solid var(--pink)}
  .op-step.current .op-dot::after{content:'';width:12px;height:12px;border-radius:50%;background:var(--pink-accent)}
  .op-lbl{font-size:15px;color:var(--text-secondary);padding-top:4px}
  .op-step.done .op-lbl,.op-step.current .op-lbl{color:var(--text);font-weight:600}
  .op-step.current .op-lbl{font-weight:800}
  .op-date{font-size:13px;color:var(--text-secondary);margin-top:2px;font-weight:500}
  .op-eta{display:flex;align-items:center;gap:14px}
  .op-eta>.icon{width:38px;height:38px;color:var(--pink-accent);stroke-width:1.4}
  .op-eta small{display:block;font-size:13px;color:var(--text-secondary)}
  .op-eta b{display:block;font-size:19px;font-weight:800;margin-top:2px}
  .op-eta button{margin-left:auto;color:var(--pink-accent)}
  .op-eta button .icon{width:26px;height:26px}
  .op-ask{width:100%;display:flex;align-items:center;justify-content:center;gap:10px;height:56px;border-radius:999px;color:#fff;font-size:17px;font-weight:700;
    background:linear-gradient(135deg,#F5A3C0,#E5679A);box-shadow:0 10px 24px rgba(229,103,154,.35)}
  .op-ask .icon{width:24px;height:24px}
  /* Размеры и типографика, выровненные по референсу на ширине телефона. */
  #tab-orders,#order-page{font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Segoe UI",sans-serif}
  #tab-orders .screen-header h1{font-size:24px;font-weight:750;letter-spacing:-.45px}
  #tab-orders .screen-header{margin-bottom:14px}
  #tab-orders .screen-header-actions{gap:8px}
  #tab-orders .screen-header-actions .pill-btn{width:44px;height:44px;background:rgba(255,255,255,.72);border:1px solid rgba(255,255,255,.9)}
  #tab-orders .screen-header-actions .pill-btn .icon{width:21px;height:21px}
  .ord-chips{gap:5px;margin-bottom:14px;padding:3px 12px 5px;flex-wrap:wrap}
  .ord-chips:empty{display:none}
  .ord-chip{flex:1 0 auto;justify-content:center;gap:5px;min-height:34px;padding:7px 5px;font-size:clamp(11px,3.1vw,13px);font-weight:500;white-space:nowrap;box-shadow:0 3px 10px rgba(231,142,173,.07)}
  @media(max-width:350px){.ord-chip{padding-inline:3px;gap:3px}.ord-chips{gap:3px;padding-inline:8px}}
  .ord-add{min-height:72px;gap:13px;padding:12px 14px;margin-bottom:12px;border-radius:20px;box-shadow:0 6px 18px rgba(231,142,173,.1)}
  .ord-add b{font-size:15.5px;font-weight:750}
  .oc{position:relative;min-height:104px;gap:13px;padding:14px 16px 15px 14px;margin-bottom:10px;border-radius:20px;box-shadow:0 6px 18px rgba(231,142,173,.1)}
  .oc-thumb{width:48px;height:48px;border-radius:15px}
  .oc-title{font-size:14px;font-weight:650;line-height:1.28;letter-spacing:-.2px;padding-right:13px}
  .oc-id{font-size:12.5px;margin-top:3px;padding-right:13px;overflow-wrap:anywhere}
  .oc-st{gap:6px;margin-top:8px;font-size:13px}
  .oc-st .icon{width:20px;height:20px}
  .oc-bar{height:7px;margin-top:9px}
  html[data-theme="dark"] #tab-orders :is(.ord-add,.oc,.ord-chip:not(.active),.screen-header-actions .pill-btn){background:var(--surface);border-color:var(--border)}
  html[data-theme="dark"] .ord-add-ico{color:var(--pink-accent)}
  @media(max-width:360px){
    #tab-orders .screen-header h1{font-size:clamp(18px,5.7vw,21px)}
    #tab-orders .screen-header-actions{gap:4px}
    #tab-orders .screen-header-actions .pill-btn{height:38px;width:38px}
  }
  .op-top{margin-bottom:12px}
  .op-back{font-size:16px;font-weight:550}
  .op-card{border-radius:24px;padding:14px;margin-bottom:13px;box-shadow:0 6px 18px rgba(231,142,173,.1)}
  .op-head{gap:13px;margin-bottom:13px}
  .op-photo{width:76px;height:76px;border-radius:16px}
  .op-title{font-size:17px;font-weight:750;line-height:1.22}
  .op-num{margin-top:8px;font-size:13.5px}
  .op-banner{gap:12px;padding:13px 14px;border-radius:18px;margin-bottom:15px}
  .op-banner .icon{width:38px;height:38px}
  .op-banner b{font-size:20px;font-weight:750}
  .op-banner span{font-size:13px}
  .op-tl{padding:0 3px}
  .op-step{gap:14px;padding-bottom:13px}
  .op-step::before{left:12px;top:13px;bottom:-13px}
  .op-dot{width:26px;height:26px}
  .op-step:not(.done):not(.current) .op-dot{width:18px;height:18px;margin:4px}
  .op-dot .icon{width:15px;height:15px}
  .op-step.current .op-dot::after{width:10px;height:10px}
  .op-lbl{font-size:14px;padding-top:3px;line-height:1.3}
  .op-date{font-size:12px}
  .op-eta{gap:12px}
  .op-eta>.icon{width:34px;height:34px}
  .op-eta small{font-size:12px}
  .op-eta b{font-size:17px}
  .op-ask{height:52px;font-size:16px}
</style>

<script id="dl-orders-ref-js">
(function () {
  /* ---------- 1. Статусы ---------- */
  const ALIAS = {
    'Продавец подготовил посылку': 'Магазин отправил товар на склад в США',
    'Подготовлен к отправке': 'Магазин отправил товар на склад в США',
    'Отправлен продавцом': 'Магазин отправил товар на склад в США',
    'Прибыл на склад в США': 'Магазин отправил товар на склад в США',
    'Требуется оплата веса': 'Магазин отправил товар на склад в США',
    'Вес оплачен': 'Магазин отправил товар на склад в США',
    'Обработка на складе в США': 'Магазин отправил товар на склад в США',
    'Отправлена из США': 'Отправлен из США',
    'Прибыла в Россию': 'В пути в Россию',
    'Таможня РФ': 'Таможенное оформление',
    'Таможня выпустила отправление': 'Таможенное оформление',
    'Распределительный центр': 'Таможенное оформление',
    'Прибыла в Москву': 'Таможенное оформление',
    'Передано посреднику': 'Посылка прибыла на наш склад в Москве',
    'Передан в доставку по России': 'Посылка прибыла на наш склад в Москве',
    'Отправлено посредником': 'На пути клиенту',
    'В пути к клиенту': 'На пути клиенту',
    'Доставлено клиенту': 'Доставлено'
  };
  const baseMatch = window.matchStep;
  window.matchStep = s => baseMatch(ALIAS[(s || '').trim()] || s);
  const hs = HELP_DATA.find(h => h.id === 'statuses');
  if (hs && document.getElementById('help-list')) renderHelpList();

  const LAST = () => STATUS_STEPS.length - 1;
  const TRANSIT = () => 2;
  const stage = o => { const s = matchStep(o.status); return s >= LAST() ? 'done' : (s >= TRANSIT() ? 'transit' : 'proc'); };
  const orderPhotos = o => [...new Set([o.photo_url, o.image_url, ...(Array.isArray(o.photos) ? o.photos : [])].filter(u => typeof u === 'string' && u.trim()).map(assetUrl))];

  /* ---------- 2. Вкладка «Мои заказы» ---------- */
  let filter = 'all';
  const tab = document.getElementById('tab-orders');
  const head = tab.querySelector('.screen-header');
  head.querySelector('#orders-sort-btn').innerHTML = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.3" fill="var(--surface)"/><circle cx="15" cy="17" r="2.3" fill="var(--surface)"/></svg>';
  head.querySelector('#orders-sort-btn').insertAdjacentHTML('beforebegin',
    '<button class="pill-btn" type="button" id="order-search-toggle" aria-expanded="false" aria-label="Найти заказ"><svg class="icon"><use href="#icon-search"/></svg></button>');
  head.insertAdjacentHTML('afterend', '<div class="ord-chips" id="ord-chips"></div>' +
    `<button type="button" class="ord-add" aria-controls="attach-card" aria-expanded="false" onclick="toggleAttachCard()"><span class="ord-add-ico" aria-hidden="true"><svg class="icon" viewBox="0 0 24 24"><path d="M12 4v16M4 12h16" stroke-linecap="round"/></svg></span>
      <span class="ord-add-copy"><b>Добавить заказ</b><small>Введите номер заказа из магазина</small></span><svg class="icon"><use href="#icon-chevron-right"/></svg></button>`);

  head.insertAdjacentHTML('afterend', '<input type="search" id="order-query" hidden placeholder="Название или номер заказа" aria-label="Поиск по заказам" style="width:100%;font-size:16px;border:1px solid var(--border);border-radius:18px;background:var(--surface);color:var(--text);padding:10px 14px;margin-bottom:12px">');
  const search = tab.querySelector('#order-query');
  const toggle = head.querySelector('#order-search-toggle');
  toggle.onclick = () => {
    search.hidden = !search.hidden;
    toggle.setAttribute('aria-expanded', String(!search.hidden));
    if (search.hidden) { search.value = ''; if (ordersLoaded) renderOrdersList(); }
    else search.focus({preventScroll:true});
  };
  search.oninput = () => { if (ordersLoaded) renderOrdersList(); };
  const addBtn = tab.querySelector('.ord-add');
  const ac = document.getElementById('attach-card');
  if (ac) addBtn.insertAdjacentElement('afterend', ac);
  window.toggleAttachCard = function (open = !ac?.classList.contains('show')) {
    if (!ac) return;
    ac.classList.toggle('show', open);
    addBtn.setAttribute('aria-expanded', String(open));
    const input = document.getElementById('attach-input');
    if (open) {
      input?.focus({preventScroll:true});
      ac.scrollIntoView({block:'nearest', behavior:'instant'});
    } else input?.blur();
  };
  /* старая кнопка «Ввести номер заказа» из пустого состояния */
  window.focusAttachInput = function () { closeSheet(); toggleAttachCard(true); };

  const ico = st => st === 'done'
    ? '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="9.5"/><path d="M8 12.5l3 3 5-6"/></svg>'
    : `<svg class="icon"><use href="#icon-${st === 'transit' ? 'truck' : 'package'}"/></svg>`;
  window.orderCardHTML = function (o) {
    const step = matchStep(o.status), st = stage(o), ph = orderPhotos(o)[0];
    return `<button type="button" class="oc" data-order-id="${escapeAttr(String(o.id))}" onclick="openOrderDetail(this.dataset.orderId)">
      <span class="oc-thumb">${ph ? `<svg class="icon"><use href="#icon-package"/></svg><img src="${escapeAttr(ph)}" alt="" loading="lazy" decoding="async" onload="this.classList.add('loaded')" onerror="this.remove()">` : '<svg class="icon"><use href="#icon-package"/></svg>'}</span>
      <span class="oc-main"><div class="oc-title">${escapeHtml(o.title || 'Заказ №' + o.id)}</div>
        <div class="oc-id">№ ${escapeHtml(String(o.id))}</div>
        <div class="oc-st">${ico(st)}${escapeHtml(st === 'done' ? 'Доставлен' : st === 'transit' ? 'В пути' : 'В обработке')}</div>
        <div class="oc-bar"><i style="width:${progressPercent(step)}%"></i></div></span>
      <svg class="icon"><use href="#icon-chevron-right"/></svg></button>`;
  };
  window.renderOrdersList = function () {
    const chips = document.getElementById('ord-chips'), list = document.getElementById('orders-list');
    if (!list) return;
    if (!ordersCache.length) {
      if (chips) { chips.replaceChildren(); delete chips.dataset.key; }
      list.innerHTML = ordersEmptyHTML();
      const summary = document.getElementById('orders-summary-text');
      if (summary) summary.textContent = 'Нет заказов';
      updateProfileStats();
      return;
    }
    const cnt = { all: ordersCache.length, proc: 0, transit: 0, done: 0 };
    ordersCache.forEach(o => cnt[stage(o)]++);
    const chipsKey = [filter, cnt.all, cnt.proc, cnt.transit, cnt.done].join(':');
    if (chips && chips.dataset.key !== chipsKey) {
      chips.dataset.key = chipsKey;
      chips.innerHTML = [['all', 'Все'], ['proc', 'В обработке'], ['transit', 'В пути'], ['done', 'Доставлены']]
      .map(([k, n]) => `<button type="button" class="ord-chip ${filter === k ? 'active' : ''}" onclick="setOrdersFilter('${k}')">${n}<span class="n">${cnt[k]}</span></button>`).join('');
    }
    const query = search.value.trim().replace(/^№\s*/, '').toLowerCase();
    const items = sortedOrders().filter(o => (filter === 'all' || stage(o) === filter) &&
      (!query || (String(o.id) + ' ' + (o.title || '')).toLowerCase().includes(query)));
    if (!items.length) {
      list.innerHTML = '<div class="empty-state"><h3>Здесь пока пусто</h3></div>';
    } else {
      const existing = new Map(Array.from(list.children, node => [node.dataset.orderId, node]));
      let cursor = list.firstElementChild;
      const tpl = document.createElement('template');
      for (const item of items) {
        const id = String(item.id);
        const sig = JSON.stringify([item.title, item.status, orderPhotos(item)[0]]);
        let card = existing.get(id);
        if (!card || card.orderSignature !== sig) {
          tpl.innerHTML = orderCardHTML(item);
          const fresh = tpl.content.firstElementChild;
          if (card) {
            if (card.querySelector('img')?.getAttribute('src') !== fresh.querySelector('img')?.getAttribute('src')) {
              card.querySelector('.oc-thumb').replaceWith(fresh.querySelector('.oc-thumb'));
            }
            card.querySelector('.oc-main').replaceWith(fresh.querySelector('.oc-main'));
          } else card = fresh;
          card.orderSignature = sig;
        }
        if (cursor !== card) list.insertBefore(card, cursor);
        cursor = card.nextElementSibling;
      }
      while (cursor) {
        const next = cursor.nextElementSibling;
        cursor.remove();
        cursor = next;
      }
    }
    const active = ordersCache.filter(o => matchStep(o.status) < LAST()).length;
    const summary = document.getElementById('orders-summary-text');
    if (summary) summary.textContent = active ? `${active} ${pluralize(active, 'активный заказ', 'активных заказа', 'активных заказов')}` : `Все заказы получены (${ordersCache.length})`;
    stripAfterInsert(list);
    applySeasonalIcons();
    updateProfileStats();
  };
  window.setOrdersFilter = k => { filter = k; hapticSelection(); renderOrdersList(); };
  /* ---------- 3. Страница заказа ---------- */
  const page = document.createElement('div');
  page.id = 'order-page';
  document.body.appendChild(page);
  let pageOpen = false;
  window.closeOrderPage = function () { page.classList.remove('open'); pageOpen = false; syncBackButton(); };
  const baseSwitch = window.switchTab;
  window.switchTab = function () { if (pageOpen) { page.classList.remove('open'); pageOpen = false; } return baseSwitch.apply(this, arguments); };

  window.openOrderPhoto = function (id, i) {
    const o = ordersCache.find(x => String(x.id) === String(id)); if (!o) return;
    searchLightboxList = orderPhotos(o);
    openPhotoLightbox('search', 0, i || 0);
  };
  window.copyOrderNum = async function (n) {
    try { await navigator.clipboard.writeText(n); } catch (_) { showToast('Не удалось скопировать номер'); return; }
    hapticSelection(); showToast('Номер скопирован');
  };

  window.openOrderDetail = function (id, updating = false) {
    const scroll = updating ? page.scrollTop : 0;
    const o = ordersCache.find(x => String(x.id) === String(id)); if (!o) return;
    const step = matchStep(o.status), st = stage(o), photos = orderPhotos(o);
    const tl = STATUS_STEPS.map((s, i) => `<div class="op-step ${i < step || st === 'done' ? 'done' : i === step ? 'current' : ''}">
      <div class="op-dot">${i < step || st === 'done' ? '<svg class="icon"><use href="#icon-check"/></svg>' : ''}</div>
      <div><div class="op-lbl">${escapeHtml(s.label)}</div>${i === 0 && o.created_date ? `<div class="op-date">${escapeHtml(o.created_date)}</div>` : ''}</div></div>`).join('');
    page.dataset.orderId = String(o.id);
    const sub = escapeHtml(o.status || STATUS_STEPS[step].label);
    const layout = document.createElement('template');
    layout.innerHTML = `<div class="op-wrap">
      <div class="op-top"><button type="button" class="op-back" onclick="closeOrderPage()"><svg class="icon"><use href="#icon-chevron-left"/></svg>Мои заказы</button><button type="button" onclick="openSheet('contact')" aria-label="Ещё" style="font-size:26px;letter-spacing:2px;color:var(--pink-accent);font-weight:800">•••</button></div>
      <div class="op-card">
        <div class="op-head">
          <button type="button" class="op-photo" aria-label="Фото заказа" ${photos.length ? `onclick="openOrderPhoto(this.closest('#order-page').dataset.orderId,0)"` : 'disabled'}>
            ${photos.length ? `<img src="${escapeAttr(photos[0])}" alt="Фото заказа" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span hidden>Фото недоступно</span>${photos.length > 1 ? `<span class="cnt">${photos.length}</span>` : ''}` : '<svg class="icon"><use href="#icon-package"/></svg>'}</button>
          <div style="flex:1;min-width:0"><div class="op-title">${escapeHtml(o.title || 'Заказ №' + o.id)}</div>
            <div class="op-num"><span>№ ${escapeHtml(String(o.id))}</span>
              <button type="button" onclick="copyOrderNum(this.closest('#order-page').dataset.orderId)" aria-label="Копировать"><svg class="icon"><use href="#icon-copy"/></svg></button></div></div>
        </div>
        <div class="op-banner">${ico(st === 'done' ? 'done' : st)}<div><b>${escapeHtml(st === 'done' ? 'Доставлен' : st === 'transit' ? 'В пути' : 'В обработке')}</b><span>${sub}</span></div></div>
        <div class="op-tl">${tl}</div>
      </div>
      ${o.delivery_date ? `<div class="op-card op-eta"><svg class="icon"><use href="#icon-calendar"/></svg>
        <div><small>Ожидаемый срок доставки</small><b>${escapeHtml(o.delivery_date)}</b></div>
        <button type="button" onclick="showToast('Срок ориентировочный и может измениться')"><svg class="icon"><use href="#icon-alert-circle"/></svg></button></div>` : ''}
      <button type="button" class="op-ask" onclick="openSheet('contact')"><svg class="icon"><use href="#icon-message-circle"/></svg>Вопрос по заказу</button>
    </div>`;
    if (updating && page.querySelector('.op-head')) {
      const next = layout.content;
      // Сохраняем декодированное фото прямо на странице при смене срока и статуса.
      for (const sel of ['.op-photo', '.op-title', '.op-banner', '.op-tl', '.op-eta']) {
        const current = page.querySelector(sel), fresh = next.querySelector(sel);
        if (!fresh) current?.remove();
        else if (!current) page.querySelector('.op-ask').before(fresh);
        else if (sel === '.op-photo' && current.querySelector('img')?.src === fresh.querySelector('img')?.src
                 && current.querySelector('.cnt')?.textContent === fresh.querySelector('.cnt')?.textContent) continue;
        else if (!current.isEqualNode(fresh)) current.replaceWith(fresh);
      }
    } else page.replaceChildren(layout.content);
    page.classList.add('open'); page.scrollTop = scroll; pageOpen = true;
    if (!updating) hapticImpact('light');
    syncBackButton();
  };
})();
</script>

<style id="sr-required-css">
  .sr-req { color: #C4324A; margin-left: 2px; }
  .sr-field-error { display: none; font-size: 11.5px; font-weight: 700; color: #C4324A; margin-top: 6px; line-height: 1.35; }
  .sr-field.sr-invalid .sr-field-error { display: block; }
  .sr-field.sr-invalid .sr-input,
  .sr-field.sr-invalid .sr-select,
  .sr-field.sr-invalid .sr-textarea { border-color: #C4324A; box-shadow: 0 0 0 3px rgba(196,50,74,.12); }
  .sr-field.sr-invalid .sr-upload { border-color: #C4324A; }
  .sr-field.sr-invalid .sr-opt { border-color: rgba(196,50,74,.55); }
  .sr-select:invalid, .sr-select option[value=""] { color: var(--text-secondary); }
  .sr-select option { color: var(--text); }
</style>
<script id="sr-required-js">
(function () {
  const REQ = '<span class="sr-req">*</span>';
  const ERR = msg => `<div class="sr-field-error">${escapeHtml(msg)}</div>`;

  SEARCH_FORM_ERRORS.missing_fields = 'Заполните все поля запроса';

  window.searchFormHTML = function (type, r) {
    const edit = !!r;
    const similar = type === 'similar';
    const v = k => escapeAttr(r && r[k] != null ? String(r[k]) : '');
    const existing = edit ? (r.images || []) : [];
    const brand = edit ? String(r.brand || '') : '';
    const brandOptions = SEARCH_BRANDS.concat(['Неважно']);
    const head = edit
      ? { kicker: 'Изменить запрос', h1: escapeHtml(srTitle(r)), lead: 'Обновите пожелания — запрос и найденные варианты сохранятся.' }
      : similar
        ? { kicker: 'Похожая по фото', h1: 'Покажите, что вам нравится', lead: 'Добавьте фото и заполните все поля — так мы подберём действительно похожую куклу.' }
        : { kicker: 'Конкретная кукла', h1: 'Какую куклу ищем?', lead: 'Заполните все поля — так мы быстрее найдём именно то, что нужно.' };
    return `
    <div class="sr">
      <button type="button" class="sr-back" onclick="${edit ? 'renderSearchDetail()' : 'renderSearchHome()'}">${srIcon('chevron-right')} ${edit ? 'К запросу' : 'Назад'}</button>
      <div class="sr-kicker">${head.kicker}</div>
      <h1 class="sr-h1">${head.h1}</h1>
      <p class="sr-lead">${head.lead}</p>
      <form class="sr-card sr-form" id="search-form" onsubmit="submitSearchForm(event, '${type}', ${edit ? `'${escapeAttr(String(r.id))}'` : 'null'})" novalidate>
        <div class="sr-field" data-field="photos">
          <span class="sr-field-label">Фотографии${similar ? REQ : ''} <small>${similar ? 'хотя бы одно' : 'по желанию'} · до ${SEARCH_MAX_PHOTOS}</small></span>
          <label class="sr-upload" for="search-files" id="search-upload-label">
            ${srIcon('camera')}
            <span class="sr-upload-title">Добавить фото</span>
            <span class="sr-upload-sub">Можно выбрать несколько сразу</span>
          </label>
          <input id="search-files" type="file" accept="image/jpeg,image/png,image/webp" multiple hidden onchange="previewSearchFiles(this); srClearInvalid('photos')">
          <div class="sr-previews" id="search-previews" data-existing="${existing.length}"></div>
          ${edit && existing.length ? `<div class="sr-form-note">Уже загруженные фото сохранятся. Новые добавятся к ним.</div>` : ''}
          ${ERR('Добавьте хотя бы одно фото')}
        </div>

        ${similar ? `
        <div class="sr-field" data-field="features">
          <span class="sr-field-label">Что нравится в этой кукле?${REQ}</span>
          ${srOptsHTML('features', SEARCH_FEATURES, edit ? (r.similar_features || []) : [], true)}
          ${ERR('Отметьте хотя бы один пункт')}
        </div>` : `
        <div class="sr-field" data-field="character">
          <label class="sr-field-label" for="sr-character">Кукла / персонаж${REQ}</label>
          <input class="sr-input" id="sr-character" name="character" value="${v('character') || v('title')}" placeholder="Rochelle Goyle" maxlength="180">
          ${ERR('Укажите куклу или персонажа')}
        </div>
        <div class="sr-field" data-field="line">
          <label class="sr-field-label" for="sr-line">Серия${REQ} <small>если не знаете — напишите «не знаю»</small></label>
          <input class="sr-input" id="sr-line" name="line" value="${v('line')}" placeholder="Dawn of the Dance" maxlength="180">
          ${ERR('Укажите серию')}
        </div>`}

        <div class="sr-field" data-field="brand">
          <label class="sr-field-label" for="sr-brand">Бренд${REQ}</label>
          <select class="sr-select" id="sr-brand" name="brand" required>
            <option value="" ${brand ? '' : 'selected'} disabled>Выберите бренд</option>
            ${brandOptions.map(x => `<option value="${escapeAttr(x)}" ${brand === x ? 'selected' : ''}>${escapeHtml(x)}</option>`).join('')}
          </select>
          ${ERR('Выберите бренд')}
        </div>

        <div class="sr-field" data-field="condition">
          <span class="sr-field-label">Состояние${REQ}</span>
          ${srOptsHTML('condition', SEARCH_CONDITIONS, edit ? (r.condition || '') : '')}
          ${ERR('Выберите состояние')}
        </div>

        ${similar ? '' : `
        <div class="sr-field" data-field="completeness">
          <span class="sr-field-label">Комплектация${REQ}</span>
          ${srOptsHTML('completeness', SEARCH_COMPLETENESS, edit ? (r.completeness || '') : '')}
          ${ERR('Выберите комплектацию')}
        </div>`}

        <div class="sr-field" data-field="budget">
          <label class="sr-field-label" for="sr-budget">Бюджет на куклу${REQ}</label>
          <input class="sr-input" id="sr-budget" name="budget_max" value="${edit && r.budget_max ? escapeAttr(String(r.budget_max)) : ''}" inputmode="numeric" placeholder="До 8 000 ₽">
          <div class="sr-form-note">Без учёта веса и доставки по России.</div>
          ${ERR('Укажите бюджет в рублях')}
        </div>

        <div class="sr-field" data-field="important">
          <label class="sr-field-label" for="sr-important">${similar ? 'Расскажите подробнее' : 'Что особенно важно?'}${REQ}</label>
          <textarea class="sr-textarea" id="sr-important" name="important" maxlength="3000" placeholder="${similar ? 'Например: хочу похожую по атмосфере, не обязательно именно эту куклу.' : 'Например: нужна именно оригинальная кукла, желательно NRFB.'}">${edit ? escapeHtml(r.important || '') : ''}</textarea>
          ${ERR('Напишите пару слов о том, что важно')}
        </div>

        <div class="sr-field" data-field="urgency">
          <span class="sr-field-label">Срочность${REQ}</span>
          ${srOptsHTML('urgency', SEARCH_URGENCY, edit ? (r.urgency || '') : '')}
          ${ERR('Выберите срочность')}
        </div>

        <div class="sr-notify-section">
          <span class="sr-field-label">Уведомления</span>
          <label class="sr-notify-toggle ${(!edit || r.notifications_enabled !== false) ? 'on' : ''}">
            <input type="checkbox" id="sr-notify-enabled" name="notifications_enabled"
              onchange="this.closest('.sr-notify-toggle').classList.toggle('on', this.checked)"
              ${(!edit || r.notifications_enabled !== false) ? 'checked' : ''}>
            <span class="sr-notify-box">${srIcon('bell')}</span>
            <span class="sr-notify-copy">
              <b>Уведомлять меня о найденных куклах</b>
              <small>Новый вариант, изменение статуса или сообщение от DollieLand — сразу сообщим вам.</small>
            </span>
            <span class="sr-check-mark">${srIcon('check')}</span>
          </label>
        </div>

        <div class="sr-form-note" style="margin-top:-6px"><span class="sr-req">*</span> — обязательные поля</div>
        <button type="submit" class="btn btn-primary btn-block" id="search-submit-btn" style="margin-top:2px">${edit ? 'Сохранить изменения' : 'Отправить запрос'}</button>
      </form>
    </div>`;
  };

  /* Подсветка ошибок */
  window.srClearInvalid = function (field) {
    document.querySelector(`#search-form .sr-field[data-field="${field}"]`)?.classList.remove('sr-invalid');
  };
  function markInvalid(fields) {
    document.querySelectorAll('#search-form .sr-field.sr-invalid').forEach(x => x.classList.remove('sr-invalid'));
    fields.forEach(f => document.querySelector(`#search-form .sr-field[data-field="${f}"]`)?.classList.add('sr-invalid'));
    const first = document.querySelector('#search-form .sr-field.sr-invalid');
    if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  // Ошибка снимается, как только пользователь начинает заполнять поле
  ['input', 'change', 'click'].forEach(ev => document.addEventListener(ev, e => {
    const field = e.target.closest && e.target.closest('#search-form .sr-field.sr-invalid');
    if (!field) return;
    if (ev === 'click' && !e.target.closest('.sr-opt')) return;
    setTimeout(() => field.classList.remove('sr-invalid'), 0);
  }, true));

  // Поля сервера → поля формы
  const SERVER_FIELD_MAP = {
    character: 'character', line: 'line', completeness: 'completeness',
    similar_features: 'features', brand: 'brand', condition: 'condition',
    budget_max: 'budget', important: 'important', urgency: 'urgency',
  };

  window.submitSearchForm = async function (event, type, editId) {
    event.preventDefault();
    if (!userId) { showToast('Откройте приложение из Telegram'); return; }
    const btn = document.getElementById('search-submit-btn');
    if (btn && btn.disabled) return;
    const similar = type === 'similar';
    const val = id => (document.getElementById(id)?.value || '').trim();

    const existingCount = editId && searchCurrent ? (searchCurrent.images || []).length : 0;
    const character = val('sr-character');
    const line = val('sr-line');
    const brand = val('sr-brand');
    const budget = val('sr-budget').replace(/[^\d]/g, '');
    const important = val('sr-important');
    const condition = srGroupValue('condition');
    const completeness = similar ? '' : srGroupValue('completeness');
    const urgency = srGroupValue('urgency');
    const features = similar ? srGroupValues('features') : [];

    const missing = [];
    if (similar && !existingCount && !searchSelectedFiles.length) missing.push('photos');
    if (similar && !features.length) missing.push('features');
    if (!similar && !character) missing.push('character');
    if (!similar && !line) missing.push('line');
    if (!brand) missing.push('brand');
    if (!condition) missing.push('condition');
    if (!similar && !completeness) missing.push('completeness');
    if (!budget || Number(budget) <= 0) missing.push('budget');
    if (!important) missing.push('important');
    if (!urgency) missing.push('urgency');

    if (missing.length) {
      markInvalid(missing);
      hapticNotification('error');
      showToast(missing.length === 1 ? 'Заполните отмеченное поле' : 'Заполните все отмеченные поля');
      return;
    }

    const payload = {
      brand, budget_max: budget, condition, completeness, urgency,
      important, description: important,
      similar_features: features,
      notifications_enabled: document.getElementById('sr-notify-enabled')?.checked !== false,
    };
    if (similar) {
      if (!editId) payload.title = brand && brand !== 'Неважно' ? `Похожая по фото · ${brand}` : 'Похожая по фото';
    } else {
      payload.title = character; payload.character = character; payload.line = line;
    }

    const revision = searchViewRevision;
    const files = searchSelectedFiles.slice();
    const label = editId ? 'Сохранить изменения' : 'Отправить запрос';
    if (btn) { btn.disabled = true; btn.textContent = editId ? 'Сохраняем…' : 'Отправляем…'; }
    try {
      let rid = editId;
      if (editId) {
        const d = await apiPatch('/api/me/search_requests/' + encodeURIComponent(editId), payload);
        if (!d.ok) { const err = new Error(d.error || 'save_failed'); err.fields = d.fields; throw err; }
        if (revision === searchViewRevision) searchCurrent = d.request || searchCurrent;
      } else {
        const d = await apiPost('/api/me/search_requests', { type, ...payload });
        if (!d.ok) { const err = new Error(d.error || 'create_failed'); err.fields = d.fields; throw err; }
        rid = d.request.id;
      }
      let uploadError = '';
      try { await uploadSearchImages(rid, files); }
      catch (e) { uploadError = SEARCH_FORM_ERRORS[e.message] || 'Запрос сохранён, но фото не загрузились'; }
      if (revision !== searchViewRevision) return;
      resetSearchFiles();
      hapticNotification('success');
      showToast(uploadError || (editId ? 'Запрос обновлён' : 'Запрос отправлен — начинаем поиск'));
      if (document.getElementById('tab-search')?.classList.contains('active')) await openSearchRequest(rid);
      else { searchFormType = null; searchCurrent = null; }
    } catch (e) {
      if (revision !== searchViewRevision) return;
      if (e.message === 'missing_fields' && Array.isArray(e.fields)) {
        markInvalid(e.fields.map(f => SERVER_FIELD_MAP[f]).filter(Boolean));
      }
      showToast(SEARCH_FORM_ERRORS[e.message] || (editId ? 'Не удалось сохранить изменения' : 'Не удалось создать запрос'));
      hapticNotification('error');
      if (btn) { btn.disabled = false; btn.textContent = label; }
    }
  };
})();
</script>
<!-- ===== конец блока «все поля обязательны» ===== -->

<!-- ===== DollieLand: скидки и категории в каталоге ===== -->
<!-- Вставить в index.html (Mini App) прямо перед </body>, ПОСЛЕ всех остальных блоков. -->
<style id="dl-catalog-sale-css">
  /* Категории — строка над списком кукол, без своего фона (сливается со страницей и темой) */
  .cat-chips-bar {
    margin: 0 -18px 14px; padding: 2px 18px 4px;
    background: transparent;
  }
  .cat-chips-bar[hidden] { display: none !important; }
  .cat-chips { display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; -webkit-overflow-scrolling: touch; padding: 2px 0; }
  .cat-chips::-webkit-scrollbar { display: none; }
  .cat-chip {
    flex: 0 0 auto; display: inline-flex; align-items: center; gap: 6px;
    padding: 9px 15px; border-radius: 999px; border: 1px solid var(--border);
    background: var(--surface); color: var(--text); font-size: 13px; font-weight: 700;
    white-space: nowrap; box-shadow: var(--shadow-soft); transition: background .15s ease, color .15s ease, border-color .15s ease;
  }
  .cat-chip .n { font-size: 11px; font-weight: 700; color: var(--text-secondary); }
  .cat-chip.active { background: var(--pink-accent); border-color: var(--pink-accent); color: #fff; }
  .cat-chip.active .n { color: rgba(255,255,255,.85); }
  .cat-chip:active { transform: scale(.96); }
  /* Подкатегории — второй ряд под основными категориями */
  .cat-chips-bar.sub { margin-top: -6px; margin-bottom: 12px; }
  .cat-chips-bar.sub .cat-chip { padding: 7px 13px; font-size: 12.5px; }

  /* Скидки */
  .cat-sale-badge {
    position: absolute; left: 8px; bottom: 8px; z-index: 2; pointer-events: none;
    background: #E5384F; color: #fff; font-size: 11.5px; font-weight: 800;
    padding: 4px 9px; border-radius: 999px; box-shadow: 0 4px 10px rgba(229,56,79,.3);
    font-variant-numeric: tabular-nums;
  }
  .cat-media.detail .cat-sale-badge { left: 12px; bottom: 26px; font-size: 13px; padding: 5px 11px; }
  .catalog-price-row { display: flex; align-items: baseline; flex-wrap: wrap; gap: 2px 7px; margin-top: 4px; }
  .catalog-price-row .catalog-price { margin-top: 0; }
  .catalog-price.sale { color: #E5384F; }
  .catalog-old-price { font-size: 12px; font-weight: 600; color: var(--text-secondary); text-decoration: line-through; font-variant-numeric: tabular-nums; }
  .catalog-detail-price-row { display: flex; align-items: baseline; flex-wrap: wrap; gap: 4px 10px; margin: 2px 0 12px; }
  .catalog-detail-price-row .catalog-detail-price { margin: 0; }
  .catalog-detail-price.sale { color: #E5384F; }
  .catalog-detail-old { font-size: 16px; font-weight: 700; color: var(--text-secondary); text-decoration: line-through; font-variant-numeric: tabular-nums; }
  .catalog-detail-save { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 800; color: #E5384F; background: rgba(229,56,79,.1); padding: 4px 10px; border-radius: 999px; }
  .catalog-detail-cat { display: inline-block; font-size: 11px; font-weight: 800; letter-spacing: .04em; text-transform: uppercase; color: var(--pink-accent); margin-bottom: 4px; }
  .catalog-req-price .old { color: var(--text-secondary); text-decoration: line-through; font-weight: 600; margin-left: 4px; }
  .catalog-req-price .pct { color: #E5384F; margin-left: 4px; }
  .catalog-card.oos .catalog-price.sale { color: var(--text-secondary); }
  html[data-theme="dark"] .catalog-price.sale, html[data-theme="dark"] .catalog-detail-price.sale { color: #FF7A8C; }

  /* Коллекция куклы: «Из этой коллекции» в подробной карточке */
  .coll-block { margin-top: 22px; padding-top: 16px; border-top: 1px solid var(--border); }
  .coll-title { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; margin-bottom: 12px; }
  .coll-title b { font-size: 15px; font-weight: 800; color: var(--text); overflow-wrap: anywhere; }
  .coll-title span { font-size: 11.5px; color: var(--text-secondary); white-space: nowrap; }
  .coll-row { display: flex; gap: 10px; overflow-x: auto; scroll-snap-type: x proximity; -webkit-overflow-scrolling: touch; scrollbar-width: none; margin: 0 -20px; padding: 2px 20px 6px; }
  .coll-row::-webkit-scrollbar { display: none; }
  .coll-card { flex: 0 0 132px; scroll-snap-align: start; text-align: left; background: var(--surface); border: 1px solid var(--border); border-radius: 16px; overflow: hidden; box-shadow: var(--shadow-soft); color: var(--text); transition: transform .15s ease; }
  .coll-card:active { transform: scale(.97); }
  .coll-img { position: relative; display: block; aspect-ratio: 1 / 1; background: var(--pink-soft); }
  .coll-img img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .coll-img .tag { position: absolute; left: 6px; top: 6px; font-size: 10px; font-weight: 800; padding: 2px 7px; border-radius: 999px; color: #fff; background: #E5384F; }
  .coll-img .tag.oos { background: rgba(57,44,49,.78); }
  .coll-card.oos .coll-img img { filter: grayscale(.35); opacity: .85; }
  .coll-info { display: block; padding: 8px 9px 10px; }
  .coll-name { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; font-size: 12px; font-weight: 800; line-height: 1.3; min-height: 2.6em; overflow-wrap: anywhere; }
  .coll-price { display: block; margin-top: 4px; font-size: 13px; font-weight: 800; color: var(--pink-accent); font-variant-numeric: tabular-nums; }
  .coll-price.sale { color: #E5384F; }
  .coll-price s { display: block; font-size: 10.5px; font-weight: 600; color: var(--text-secondary); }
  .coll-back { display: inline-flex; align-items: center; gap: 4px; margin: 0 0 8px; padding: 4px 0; font-size: 12.5px; font-weight: 700; color: var(--pink-accent); max-width: 100%; }
  .coll-back .icon { width: 15px; height: 15px; transform: rotate(180deg); flex-shrink: 0; }
  .coll-back span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

</style>
<script id="dl-catalog-sale-js">
(function () {
  let catalogCategories = [];
  let catalogCategory = 'all';       // главная категория
  let catalogSubCategory = 'all';    // подкатегория внутри главной
  let catalogMoreObserver = null;
  let catalogPhotoSearch = null;     // { ids:[...], preview:dataURL, state:'wait'|'done'|'error', msg }
  let catalogCatRank = {};           // порядок категорий из админки: id → место (главная, затем её подкатегории)

  const isOOS = p => p && p.in_stock === false;
  const hasSale = p => p && Number(p.discount_percent) > 0 && Number(p.old_price) > Number(p.price);
  const saleBadge = p => hasSale(p) ? `<span class="cat-sale-badge">−${Number(p.discount_percent)}%</span>` : '';

  function waitBtnHTML(p, extraCls) {
    const pid = escapeAttr(String(p.id));
    const on = !!p.waitlisted;
    return `<button type="button" class="btn btn-wait ${on ? 'on' : ''} ${extraCls || ''}" data-wait-btn="${pid}"
      onclick="toggleCatalogWaitlist('${pid}', event); return false;" aria-pressed="${on ? 'true' : 'false'}">
      ${on ? '<svg class="icon"><use href="#icon-check"/></svg> Сообщим о поступлении'
           : '<svg class="icon"><use href="#icon-bell"/></svg> Сообщить о поступлении'}</button>`;
  }
  function oosNoteText(p) {
    return p.waitlisted
      ? '<b>Вы в списке ожидания.</b> Как только кукла появится, мы пришлём сообщение в чат с ботом. Нажмите кнопку ещё раз, чтобы отписаться.'
      : '<b>Сейчас этой куклы нет в наличии.</b> Нажмите «Сообщить о поступлении» — мы напишем в бот, как только она появится.';
  }

  /* ---------- Цена ---------- */
  function cardPriceHTML(p) {
    if (!hasSale(p)) return `<div class="catalog-price">${escapeHtml(formatRub(p.price))}</div>`;
    return `<div class="catalog-price-row">
      <span class="catalog-price sale">${escapeHtml(formatRub(p.price))}</span>
      <span class="catalog-old-price">${escapeHtml(formatRub(p.old_price))}</span>
    </div>`;
  }
  function detailPriceHTML(p) {
    const oos = isOOS(p);
    if (!hasSale(p)) return `<div class="catalog-detail-price ${oos ? 'oos' : ''}">${escapeHtml(formatRub(p.price))}</div>`;
    const save = Number(p.old_price) - Number(p.price);
    return `<div class="catalog-detail-price-row">
      <span class="catalog-detail-price sale ${oos ? 'oos' : ''}">${escapeHtml(formatRub(p.price))}</span>
      <span class="catalog-detail-old">${escapeHtml(formatRub(p.old_price))}</span>
      <span class="catalog-detail-save">−${Number(p.discount_percent)}% · экономия ${escapeHtml(formatRub(save))}</span>
    </div>`;
  }

  /* ---------- Карточка в сетке ---------- */
  window.catalogCardHTML = function (p) {
    const w = formatCatalogWeight(p);
    const pid = escapeAttr(String(p.id));
    const oos = isOOS(p);
    return `
      <article class="catalog-card ${oos ? 'oos' : ''}">
        <div class="cat-media">
          ${catalogGalleryHTML(p, 'card')}
          ${oos ? '<span class="cat-oos-badge">Нет в наличии</span>' : ''}
          ${saleBadge(p)}
        </div>
        <div class="catalog-card-body">
          <div class="catalog-card-title">${escapeHtml(p.name)}</div>
          ${cardPriceHTML(p)}
          ${oos ? '<div class="catalog-oos-line">Нет в наличии</div>' : ''}
          ${w ? `<div class="catalog-weight">Примерный вес: <b>${escapeHtml(w)}</b></div>` : ''}
          ${p.short_description ? `<div class="catalog-short">${escapeHtml(p.short_description)}</div>` : ''}
          <div class="catalog-actions">
            <button type="button" class="btn btn-secondary" onclick="openCatalogProduct('${pid}')">Подробнее</button>
            ${oos ? waitBtnHTML(p) : `<button type="button" class="btn btn-primary" onclick="openCatalogRequest('${pid}')">Оставить заявку</button>`}
          </div>
        </div>
      </article>`;
  };

  /* ---------- Коллекция: блок в подробной карточке и переходы ---------- */
  let collStack = [];
  let detailId = null;

  function collectionBlockHTML(p) {
    if (!p.collection_id) return '';
    const others = catalogCache.filter(x => String(x.collection_id || '') === String(p.collection_id) && String(x.id) !== String(p.id));
    if (!others.length) return '';
    const cards = others.map(x => {
      const img = (typeof catalogImages === 'function' ? catalogImages(x) : [])[0];
      const sale = hasSale(x);
      const oos = isOOS(x);
      return `<button type="button" class="coll-card ${oos ? 'oos' : ''}" onclick="openCollectionItem('${escapeAttr(String(x.id))}')">
        <span class="coll-img">
          ${img ? `<img src="${escapeAttr(img)}" alt="" loading="lazy" decoding="async">` : ''}
          ${oos ? '<span class="tag oos">Нет в наличии</span>' : (sale ? `<span class="tag">−${Number(x.discount_percent)}%</span>` : '')}
        </span>
        <span class="coll-info">
          <span class="coll-name">${escapeHtml(x.name)}</span>
          <span class="coll-price ${sale ? 'sale' : ''}">${escapeHtml(formatRub(x.price))}${sale ? `<s>${escapeHtml(formatRub(x.old_price))}</s>` : ''}</span>
        </span>
      </button>`;
    }).join('');
    const count = others.length;
    const countText = typeof pluralize === 'function' ? pluralize(count, 'кукла', 'куклы', 'кукол') : (count === 1 ? 'кукла' : (count < 5 ? 'куклы' : 'кукол'));
    return `<div class="coll-block">
      <div class="coll-title"><b>Из коллекции «${escapeHtml(p.collection_name || 'Коллекция')}»</b><span>${count} ${countText}</span></div>
      <div class="coll-row">${cards}</div>
    </div>`;
  }
  function collBackHTML() {
    if (!collStack.length) return '';
    const prev = catalogCache.find(x => String(x.id) === String(collStack[collStack.length - 1]));
    return `<button type="button" class="coll-back" onclick="collectionBack()"><svg class="icon"><use href="#icon-chevron-right"/></svg><span>Назад${prev ? ' к «' + escapeHtml(prev.name) + '»' : ''}</span></button>`;
  }
  function sheetToTop() {
    const el = document.getElementById('sheet-catalog-product');
    if (el) el.scrollTop = 0;
  }
  const origOpenProduct = window.openCatalogProduct;
  if (typeof origOpenProduct === 'function') {
    window.openCatalogProduct = function (id, keepStack) {
      if (keepStack !== true) collStack = [];
      detailId = String(id);
      return origOpenProduct.call(this, id);
    };
  }
  window.openCollectionItem = function (id) {
    if (detailId) collStack.push(detailId);
    hapticSelection();
    window.openCatalogProduct(id, true);
    sheetToTop();
  };
  window.collectionBack = function () {
    const prev = collStack.pop();
    if (!prev) return;
    hapticSelection();
    window.openCatalogProduct(prev, true);
    sheetToTop();
  };

  /* ---------- Подробная карточка ---------- */
  window.catalogDetailHTML = function (p) {
    const w = formatCatalogWeight(p);
    const extra = Array.isArray(p.extra_params) ? p.extra_params.filter(x => x && x.label) : [];
    const pid = escapeAttr(String(p.id));
    const oos = isOOS(p);
    return `
      ${collBackHTML()}
      <div class="sheet-header">
        <h2>${escapeHtml(p.name)}</h2>
        <button class="sheet-close-btn" onclick="closeSheet()" aria-label="Закрыть"><svg class="icon"><use href="#icon-x"/></svg></button>
      </div>
      <div class="cat-media detail">
        ${catalogGalleryHTML(p, 'detail')}
        ${oos ? '<span class="cat-oos-badge">Нет в наличии</span>' : ''}
        ${saleBadge(p)}
      </div>
      ${p.category_name ? `<div class="catalog-detail-cat">${escapeHtml(p.category_name)}</div>` : ''}
      ${detailPriceHTML(p)}
      ${catalogDescriptionHTML(p)}
      ${p.size ? `<div class="info-row"><svg class="icon"><use href="#icon-layers"/></svg>Размер: <b>&nbsp;${escapeHtml(p.size)}</b></div>` : ''}
      ${w ? `<div class="info-row"><svg class="icon"><use href="#icon-package"/></svg>Примерный вес: <b>&nbsp;${escapeHtml(w)}</b></div>` : ''}
      ${extra.map(x => `<div class="info-row"><svg class="icon"><use href="#icon-check"/></svg>${escapeHtml(x.label)}${x.value ? `: <b>&nbsp;${escapeHtml(x.value)}</b>` : ''}</div>`).join('')}
      ${w ? `<div class="catalog-weight-note"><svg class="icon"><use href="#icon-alert-circle"/></svg><span>Вес указан примерно. Итоговая стоимость определяется после взвешивания куклы на складе в США и может отличаться.</span></div>` : ''}
      <div class="help-item weight-faq" id="weight-faq">
        <button type="button" class="help-item-head" onclick="toggleWeightFaq()">
          <svg class="icon"><use href="#icon-help-circle"/></svg>
          <span class="label">Что такое вес?</span>
          <svg class="icon chev"><use href="#icon-chevron-down"/></svg>
        </button>
        <div class="help-item-body">${WEIGHT_FAQ_HTML}</div>
      </div>
      ${oos ? `
        <div class="catalog-oos-note"><svg class="icon"><use href="#icon-bell"/></svg><span id="catalog-oos-note-text" data-pid="${pid}">${oosNoteText(p)}</span></div>
        ${waitBtnHTML(p, 'btn-block')}`
      : `<button type="button" class="btn btn-primary btn-block" style="margin-top:14px" onclick="openCatalogRequest('${pid}')">Оставить заявку</button>`}
      ${collectionBlockHTML(p)}
    `;
  };

  /* ---------- Цена в форме заявки ---------- */
  const origRenderRequestForm = window.renderCatalogRequestForm;
  if (typeof origRenderRequestForm === 'function') {
    window.renderCatalogRequestForm = function () {
      origRenderRequestForm.apply(this, arguments);
      const p = catalogCurrentProduct;
      const el = document.querySelector('#catalog-request-body .catalog-req-price');
      if (el && hasSale(p)) {
        el.innerHTML = `${escapeHtml(formatRub(p.price))}<span class="old">${escapeHtml(formatRub(p.old_price))}</span><span class="pct">−${Number(p.discount_percent)}%</span> за шт.`;
      }
    };
  }

  /* ---------- Поиск по каталогу: встроен в существующую отрисовку ---------- */
  let catalogSearchQuery = '';
  const catalogSearchAliases = {
    'монстер хай':'monster high', 'монстер хай':'monster high', 'монстр хай':'monster high',
    'дракулаура':'draculaura', 'дракулара':'draculaura', 'фрэнки':'frankie', 'френки':'frankie',
    'клаудин':'clawdeen', 'клео':'cleo', 'лагуна':'lagoona', 'гуллия':'ghoulia',
    'спектра':'spectra', 'торелей':'toralei', 'робекка':'robecca', 'оператта':'operetta',
    'джиджи':'gigi', 'джинафаер':' jinafire', 'барби':'barbie', 'братц':'bratz',
    'новая':'new', 'новые':'new', 'б/у':'used', 'бу':'used', 'в коробке':'in box'
  };
  function normalizeCatalogSearch(value) {
    let q = String(value || '').toLowerCase().replace(/ё/g, 'е').replace(/[’'`]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
    const alias = catalogSearchAliases[q];
    if (alias) q += ' ' + alias;
    return q;
  }
  function catalogProductSearchText(p) {
    const parts = [p.name, p.title, p.character, p.brand, p.collection, p.series, p.category, p.category_name, p.description, p.short_description, p.condition, p.product_type, p.sku];
    if (Array.isArray(p.tags)) parts.push(p.tags.join(' '));
    if (Array.isArray(p.variants)) parts.push(p.variants.map(v => typeof v === 'string' ? v : [v.name, v.title, v.color, v.size].filter(Boolean).join(' ')).join(' '));
    return normalizeCatalogSearch(parts.filter(Boolean).join(' '));
  }
  function ensureCatalogSearchInput() {
    if (document.getElementById('dl-catalog-search')) return;
    const catalog = document.querySelector('#tab-catalog');
    const intro = catalog && catalog.querySelector('.catalog-intro');
    if (!catalog || !intro) return;
    const wrap = document.createElement('div');
    wrap.className = 'dl-catalog-search-wrap';
    wrap.innerHTML = '<label class="dl-catalog-search" for="dl-catalog-search"><svg class="icon" aria-hidden="true"><use href="#icon-search"/></svg><input id="dl-catalog-search" type="search" autocomplete="off" enterkeyhint="search" placeholder="Найти куклу, персонажа или коллекцию…" aria-label="Поиск по каталогу"><button type="button" class="dl-catalog-search-clear" id="dl-catalog-search-clear" aria-label="Очистить поиск"><svg class="icon"><use href="#icon-x"/></svg></button><button type="button" class="dl-catalog-search-photo" id="dl-catalog-photo-btn" aria-label="Поиск по фото" title="Поиск по фото"><svg class="icon"><use href="#icon-camera"/></svg></button><input type="file" id="dl-catalog-photo-input" accept="image/*" hidden></label><div class="dl-catalog-search-hint">Можно искать на русском или английском. Например: Дракулаура, Draculaura, Monster High. Или нажмите на камеру — найдём похожую куклу по фото.</div>';
    intro.insertAdjacentElement('afterend', wrap);
    const input = wrap.querySelector('#dl-catalog-search');
    input.placeholder = 'Найти куклу или персонажа';
    const clear = wrap.querySelector('#dl-catalog-search-clear');
    let raf = 0;
    input.addEventListener('input', () => {
      catalogSearchQuery = normalizeCatalogSearch(input.value);
      if (catalogPhotoSearch && input.value) clearCatalogPhotoSearch(true);
      clear.classList.toggle('visible', !!input.value);
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => { catalogGridShownCount = CATALOG_GRID_BATCH; renderCategoryChips(); renderGrid(); });
    });
    const photoBtn = wrap.querySelector('#dl-catalog-photo-btn');
    const photoInput = wrap.querySelector('#dl-catalog-photo-input');
    photoBtn.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); hapticSelection(); photoInput.click(); });
    photoInput.addEventListener('click', e => e.stopPropagation());
    photoInput.addEventListener('change', () => { const f = photoInput.files && photoInput.files[0]; photoInput.value = ''; if (f) startPhotoSearch(f); });
    clear.addEventListener('click', () => { input.value = ''; catalogSearchQuery = ''; clearCatalogPhotoSearch(true); clear.classList.remove('visible'); catalogGridShownCount = CATALOG_GRID_BATCH; renderCategoryChips(); renderGrid(); input.focus(); });
  }

  /* ---------- Категории ---------- */
  function ensureChipsBar() {
    let bar = document.getElementById('cat-chips-bar');
    if (bar) { ensureCatalogSearchInput(); return bar; }
    // Под блоком «Поиск для меня» и подсказкой — прямо над списком кукол
    const header = document.querySelector('#tab-catalog .catalog-intro')
      || document.querySelector('#tab-catalog .catalog-search-entry')
      || document.querySelector('#tab-catalog .screen-header');
    if (!header) return null;
    bar = document.createElement('div');
    bar.className = 'cat-chips-bar';
    bar.id = 'cat-chips-bar';
    bar.hidden = true;
    bar.innerHTML = '<div class="cat-chips" id="cat-chips" role="tablist" aria-label="Категории"></div>';
    header.insertAdjacentElement('afterend', bar);
    ensureCatalogSearchInput();
    return bar;
  }

  const topCategories = () => catalogCategories.filter(c => !c.parent_id);
  const subCategoriesOf = id => catalogCategories.filter(c => c.parent_id && String(c.parent_id) === String(id));

  function ensureSubChipsBar(mainBar) {
    let sub = document.getElementById('cat-subchips-bar');
    if (!sub) {
      sub = document.createElement('div');
      sub.className = 'cat-chips-bar sub';
      sub.id = 'cat-subchips-bar';
      sub.hidden = true;
      sub.innerHTML = '<div class="cat-chips" id="cat-subchips" role="tablist" aria-label="Подкатегории"></div>';
    }
    // между основными категориями и поиском
    if (sub.previousElementSibling !== mainBar) mainBar.insertAdjacentElement('afterend', sub);
    return sub;
  }

  function renderCategoryChips() {
    const bar = ensureChipsBar();
    if (!bar) return;
    const tops = topCategories();
    if (catalogCategory !== 'all' && !tops.some(c => String(c.id) === String(catalogCategory))) { catalogCategory = 'all'; catalogSubCategory = 'all'; }
    const subs = catalogCategory === 'all' ? [] : subCategoriesOf(catalogCategory);
    if (catalogSubCategory !== 'all' && !subs.some(c => String(c.id) === String(catalogSubCategory))) catalogSubCategory = 'all';
    const subBar = ensureSubChipsBar(bar);
    if (!tops.length) { bar.hidden = true; subBar.hidden = true; return; }
    bar.hidden = false;
    const chip = (id, name, n) => `<button type="button" class="cat-chip ${String(catalogCategory) === String(id) ? 'active' : ''}" data-cat="${escapeAttr(String(id))}" role="tab" onclick="selectCatalogCategory('${escapeAttr(String(id))}')">${escapeHtml(name)}${n != null ? `<span class="n">${Number(n)}</span>` : ''}</button>`;
    document.getElementById('cat-chips').innerHTML =
      chip('all', 'Все', catalogCache.length) + tops.map(c => chip(c.id, c.name, c.count)).join('');
    // второй ряд: только когда выбрана главная категория, у которой есть подкатегории
    if (!subs.length) { subBar.hidden = true; return; }
    subBar.hidden = false;
    const schip = (id, name, n) => `<button type="button" class="cat-chip ${String(catalogSubCategory) === String(id) ? 'active' : ''}" data-sub="${escapeAttr(String(id))}" role="tab" onclick="selectCatalogSubCategory('${escapeAttr(String(id))}')">${escapeHtml(name)}${n != null ? `<span class="n">${Number(n)}</span>` : ''}</button>`;
    const parent = tops.find(c => String(c.id) === String(catalogCategory));
    document.getElementById('cat-subchips').innerHTML =
      schip('all', 'Все', parent ? parent.count : null) + subs.map(c => schip(c.id, c.name, c.count)).join('');
  }

  // Товары идут в порядке категорий: сначала все товары 1-й категории, потом 2-й и т. д.
  // (внутри категории порядок, заданный в админке, сохраняется — сортировка устойчивая).
  function sortByCategoryOrder(list) {
    const rank = p => { const r = catalogCatRank[String(p.category_id || '')]; return r === undefined ? 1e9 : r; };
    return list.map((p, i) => [p, i]).sort((a, b) => (rank(a[0]) - rank(b[0])) || (a[1] - b[1])).map(x => x[0]);
  }

  /* ---------- Поиск по фото ---------- */
  function clearCatalogPhotoSearch(silent) {
    if (!catalogPhotoSearch) return;
    catalogPhotoSearch.cancelled = true;
    catalogPhotoSearch = null;
    if (!silent) { catalogGridShownCount = CATALOG_GRID_BATCH; renderCategoryChips(); renderGrid(); }
  }
  window.clearCatalogPhotoSearch = () => clearCatalogPhotoSearch(false);
  window.recropCatalogPhoto = () => { const f = catalogPhotoSearch && catalogPhotoSearch.file; if (f) startPhotoSearch(f); };

  // Уменьшаем фото до 384 px на телефоне — быстрее загрузка и не тратим трафик
  function downscalePhoto(file, maxSide) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        const k = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
        const w = Math.max(1, Math.round(img.naturalWidth * k)), h = Math.max(1, Math.round(img.naturalHeight * k));
        const c = document.createElement('canvas'); c.width = w; c.height = h;
        const ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h); ctx.drawImage(img, 0, 0, w, h);
        URL.revokeObjectURL(url);
        c.toBlob(b => b ? resolve({ blob: b, preview: c.toDataURL('image/jpeg', 0.6) }) : reject(new Error('blob')), 'image/jpeg', 0.85);
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('image')); };
      img.src = url;
    });
  }


  // ===== Кадрирование: приближение (щипок / колесо), перетаскивание, рамка с пропорциями =====
  function openPhotoCropper(file) {
    return new Promise((resolve) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onerror = () => { URL.revokeObjectURL(url); resolve(undefined); };
      img.onload = () => {
        const nw = img.naturalWidth, nh = img.naturalHeight;
        const root = document.createElement('div'); root.className = 'dl-crop';
        root.innerHTML = '<div class="dl-crop-top">Приблизьте и сдвиньте фото так, чтобы кукла была в рамке</div><div class="dl-crop-stage"><div class="dl-crop-frame"></div></div>' +
          '<div class="dl-crop-ratios"><button data-r="0" class="active">Всё фото</button><button data-r="1">1:1</button><button data-r="0.75">3:4</button><button data-r="1.3333">4:3</button></div>' +
          '<div class="dl-crop-bottom"><button type="button" class="cancel">Отмена</button><button type="button" class="ok">Найти</button></div>';
        document.body.appendChild(root);
        const stage = root.querySelector('.dl-crop-stage'), frame = root.querySelector('.dl-crop-frame');
        img.draggable = false; stage.insertBefore(img, frame);
        let fx = 0, fy = 0, fw = 0, fh = 0, sc = 1, tx = 0, ty = 0, ratio = 0;
        const minScale = () => Math.max(fw / nw, fh / nh);
        const clamp = () => {
          sc = Math.min(Math.max(sc, minScale()), minScale() * 8);
          tx = Math.min(fx, Math.max(fx + fw - nw * sc, tx));
          ty = Math.min(fy, Math.max(fy + fh - nh * sc, ty));
        };
        const paint = () => { img.style.transform = `translate(${tx}px,${ty}px) scale(${sc})`; };
        const layout = (keep) => {
          const W = stage.clientWidth, H = stage.clientHeight, m = 18;
          const r = ratio || (nw / nh);
          let w = W - 2 * m, h = w / r;
          if (h > H - 2 * m) { h = H - 2 * m; w = h * r; }
          fw = Math.round(w); fh = Math.round(h); fx = Math.round((W - fw) / 2); fy = Math.round((H - fh) / 2);
          frame.style.cssText = `left:${fx}px;top:${fy}px;width:${fw}px;height:${fh}px`;
          if (!keep) { sc = minScale(); tx = fx + (fw - nw * sc) / 2; ty = fy + (fh - nh * sc) / 2; }
          clamp(); paint();
        };
        layout(false);
        const zoomAt = (cx, cy, k) => {
          const ns = Math.min(Math.max(sc * k, minScale()), minScale() * 8), f = ns / sc;
          tx = cx - (cx - tx) * f; ty = cy - (cy - ty) * f; sc = ns; clamp(); paint();
        };
        const pts = new Map(); let last = null;
        stage.addEventListener('pointerdown', e => { stage.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); last = null; });
        stage.addEventListener('pointermove', e => {
          if (!pts.has(e.pointerId)) return;
          const prev = pts.get(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]);
          const rect = stage.getBoundingClientRect();
          if (pts.size === 1) { tx += e.clientX - prev[0]; ty += e.clientY - prev[1]; clamp(); paint(); }
          else if (pts.size === 2) {
            const [a, b] = [...pts.values()]; const d = Math.hypot(a[0] - b[0], a[1] - b[1]);
            const cx = (a[0] + b[0]) / 2 - rect.left, cy = (a[1] + b[1]) / 2 - rect.top;
            if (last) { tx += cx - last.cx; ty += cy - last.cy; if (last.d > 0) zoomAt(cx, cy, d / last.d); else { clamp(); paint(); } }
            last = { d, cx, cy };
          }
        });
        const up = e => { pts.delete(e.pointerId); last = null; };
        stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
        stage.addEventListener('wheel', e => { e.preventDefault(); const r = stage.getBoundingClientRect(); zoomAt(e.clientX - r.left, e.clientY - r.top, e.deltaY < 0 ? 1.12 : 1 / 1.12); }, { passive: false });
        stage.addEventListener('dblclick', e => { const r = stage.getBoundingClientRect(); zoomAt(e.clientX - r.left, e.clientY - r.top, 1.6); });
        root.querySelectorAll('.dl-crop-ratios button').forEach(b => b.addEventListener('click', () => {
          root.querySelectorAll('.dl-crop-ratios button').forEach(x => x.classList.remove('active'));
          b.classList.add('active'); ratio = parseFloat(b.dataset.r) || 0; layout(false);
        }));
        const close = (val) => { window.removeEventListener('resize', onResize); root.remove(); URL.revokeObjectURL(url); resolve(val); };
        const onResize = () => layout(true); window.addEventListener('resize', onResize);
        root.querySelector('.cancel').addEventListener('click', () => close(null));
        root.querySelector('.ok').addEventListener('click', () => {
          // вырезаем область рамки из исходного фото и ужимаем до 384 px
          const sx = (fx - tx) / sc, sy = (fy - ty) / sc, sw = fw / sc, sh = fh / sc;
          const k = Math.min(1, 384 / Math.max(sw, sh));
          const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(sw * k)); c.height = Math.max(1, Math.round(sh * k));
          const ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
          ctx.drawImage(img, sx, sy, sw, sh, 0, 0, c.width, c.height);
          c.toBlob(b => close(b ? { blob: b, preview: c.toDataURL('image/jpeg', 0.6) } : null), 'image/jpeg', 0.88);
        });
      };
      img.src = url;
    });
  }

  async function startPhotoSearch(file) {
    const cropped = await openPhotoCropper(file);
    if (cropped === null) return;                       // «Отмена»
    runCatalogPhotoSearch(file, cropped || undefined);  // undefined — не открылось, ищем по целому фото
  }

  async function runCatalogPhotoSearch(file, cropped) {
    clearCatalogPhotoSearch(true);
    const input = document.getElementById('dl-catalog-search');
    if (input) { input.value = ''; catalogSearchQuery = ''; document.getElementById('dl-catalog-search-clear')?.classList.remove('visible'); }
    const state = { ids: [], preview: '', state: 'wait', msg: 'Ищу похожие куклы…', cancelled: false };
    catalogPhotoSearch = state;
    catalogGridShownCount = CATALOG_GRID_BATCH;
    renderGrid();
    try {
      const { blob, preview } = cropped || await downscalePhoto(file, 384);
      state.preview = preview; state.file = file; renderGrid();
      for (let attempt = 0; attempt < 150 && !state.cancelled; attempt++) {
        const fd = new FormData(); fd.append('photo', blob, 'photo.jpg');
        const res = await fetch(API_BASE + '/api/catalog/photo_search', { method: 'POST', headers: sessionHeaders(), body: fd });
        if (res.status === 429) throw new Error('Слишком много запросов — подождите минуту');
        const data = await res.json().catch(() => null);
        if (!res.ok || !data?.ok) throw new Error(data?.error === 'numpy_missing' ? 'Поиск по фото ещё не настроен на сервере' : 'Не удалось выполнить поиск');
        if (state.cancelled) return;
        state.ids = (data.results || []).map(r => String(r.id));
        if (data.indexing && attempt < 149) {
          // Сервер «запоминает» фото каталога порциями (один раз после обновления товаров) — повторяем, пока не закончит
          state.msg = `Готовлю поиск: ${data.indexed} из ${data.total} фото…`;
          state.ids = [];
          renderGrid();
          await new Promise(r => setTimeout(r, 400));
          continue;
        }
        state.state = 'done'; renderGrid(); return;
      }
    } catch (e) {
      if (state.cancelled) return;
      state.state = 'error'; state.msg = e?.message && !/^NETWORK|blob|image/.test(e.message) ? e.message : 'Не получилось обработать фото. Попробуйте другое.';
      renderGrid();
    }
  }

  function photoSearchProducts() {
    const byId = new Map(catalogCache.map(p => [String(p.id), p]));
    return catalogPhotoSearch.ids.map(id => byId.get(id)).filter(Boolean);
  }

  function photoBannerHTML() {
    const ps = catalogPhotoSearch;
    return `<div class="dl-photo-banner">${ps.preview ? `<img src="${escapeAttr(ps.preview)}" alt="">` : ''}
      <div class="t"><b>Похожие на ваше фото</b><span>${ps.state === 'wait' ? escapeHtml(ps.msg) : 'Сначала самые похожие'}</span></div>
      ${ps.file ? '<button type="button" onclick="recropCatalogPhoto()">Рамка</button>' : ''}<button type="button" onclick="clearCatalogPhotoSearch()">Сбросить</button></div>`;
  }

  function visibleProducts() {
    if (catalogPhotoSearch && catalogPhotoSearch.state !== 'error') return photoSearchProducts();
    let products = catalogCache;
    if (catalogCategory !== 'all') {
      if (catalogSubCategory !== 'all') {
        products = products.filter(p => String(p.category_id || '') === String(catalogSubCategory));
      } else {
        // подкатегория не выбрана — товары главной категории и всех её подкатегорий идут одним потоком
        const ids = new Set([String(catalogCategory), ...subCategoriesOf(catalogCategory).map(c => String(c.id))]);
        products = products.filter(p => ids.has(String(p.category_id || '')));
      }
    }
    if (catalogSubCategory === 'all') products = sortByCategoryOrder(products);
    if (catalogSearchQuery) {
      const terms = catalogSearchQuery.split(/\s+/).filter(Boolean);
      products = products.filter(p => {
        const haystack = catalogProductSearchText(p);
        return terms.every(term => haystack.includes(term));
      });
    }
    return products;
  }

  const CATALOG_GRID_BATCH = 24;
  let catalogGridShownCount = CATALOG_GRID_BATCH;

  function renderGrid() {
    const list = document.getElementById('catalog-list');
    if (!list) return;
    if (!catalogCache.length) {
      list.innerHTML = `<div class="empty-state"><h3>Скоро здесь появятся куклы</h3><p>Загляните чуть позже — мы готовим новые поступления.</p></div>`;
      return;
    }
    const items = visibleProducts();
    const shown = items.slice(0, catalogGridShownCount);
    if (catalogPhotoSearch) {
      const ps = catalogPhotoSearch;
      if (ps.state === 'error') {
        list.innerHTML = photoBannerHTML().replace('Похожие на ваше фото', 'Поиск по фото').replace('Сначала самые похожие', escapeHtml(ps.msg));
        return;
      }
      if (!items.length) {
        list.innerHTML = photoBannerHTML() + (ps.state === 'wait'
          ? `<div class="dl-photo-wait"><div class="dl-photo-spin"></div><div>${escapeHtml(ps.msg)}</div></div>`
          : `<div class="empty-state"><h3>Похожих кукол не нашлось</h3><p>Попробуйте сфотографировать куклу целиком на светлом фоне или отправьте скриншот с сайта.</p></div>`);
        return;
      }
    }
    if (!items.length) {
      list.innerHTML = catalogSearchQuery
        ? `<div class="empty-state"><h3>Ничего не найдено</h3><p>Попробуйте другое название, имя персонажа или английское написание.</p><button class="btn btn-secondary" onclick="document.getElementById('dl-catalog-search').value='';document.getElementById('dl-catalog-search').dispatchEvent(new Event('input',{bubbles:true}));selectCatalogCategory('all')">Сбросить поиск</button></div>`
        : `<div class="empty-state"><h3>В этой категории пока пусто</h3><p>Загляните позже или посмотрите все куклы.</p><button class="btn btn-secondary" onclick="selectCatalogCategory('all')">Все куклы</button></div>`;
      return;
    }
    list.innerHTML = (catalogPhotoSearch ? photoBannerHTML() : '') + `<div class="catalog-grid">${shown.map(catalogCardHTML).join('')}</div>` +
      (shown.length < items.length ? `<button type="button" class="btn btn-secondary btn-block catalog-load-more" onclick="loadMoreCatalogProducts()">Показать ещё (${items.length - shown.length})</button>` : '');
    bindCatalogGalleries(list);
    stripAfterInsert(list);
    // Следующие карточки подгружаются сами, когда пользователь докручивает до конца (кнопка остаётся запасной)
    try {
      if (catalogMoreObserver) { catalogMoreObserver.disconnect(); catalogMoreObserver = null; }
      const more = list.querySelector('.catalog-load-more');
      if (more && 'IntersectionObserver' in window) {
        catalogMoreObserver = new IntersectionObserver(es => { if (more.isConnected && es.some(e => e.isIntersecting)) loadMoreCatalogProducts(); }, { rootMargin: '900px' });
        catalogMoreObserver.observe(more);
      }
    } catch (_) {}
  }

  window.loadMoreCatalogProducts = function () {
    const grid = document.querySelector('#catalog-list .catalog-grid');
    const more = document.querySelector('#catalog-list .catalog-load-more');
    if (!grid || !more || !more.isConnected) return;
    const items = visibleProducts();
    const start = grid.childElementCount;
    catalogGridShownCount = Math.min(items.length, start + CATALOG_GRID_BATCH);
    const tpl = document.createElement('template');
    tpl.innerHTML = items.slice(start, catalogGridShownCount).map(catalogCardHTML).join('');
    bindCatalogGalleries(tpl.content);
    grid.appendChild(tpl.content);
    catalogMoreObserver?.disconnect();
    if (catalogGridShownCount >= items.length) more.remove();
    else {
      more.textContent = 'Показать ещё (' + (items.length - catalogGridShownCount) + ')';
      catalogMoreObserver?.observe(more);
    }
  };

  window.renderCatalog = function () {
    renderCategoryChips();
    renderGrid();
  };

  window.selectCatalogCategory = function (id) {
    if (catalogPhotoSearch) clearCatalogPhotoSearch(true);
    else if (String(id) === String(catalogCategory)) return;
    catalogCategory = String(id);
    catalogSubCategory = 'all';
    catalogGridShownCount = CATALOG_GRID_BATCH;
    hapticSelection();
    renderCategoryChips();          // перерисовывает и второй ряд подкатегорий
    document.querySelector(`#cat-chips .cat-chip[data-cat="${CSS.escape(catalogCategory)}"]`)?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    renderGrid();
  };

  window.selectCatalogSubCategory = function (id) {
    if (catalogPhotoSearch) clearCatalogPhotoSearch(true);
    else if (String(id) === String(catalogSubCategory)) return;
    catalogSubCategory = String(id);
    catalogGridShownCount = CATALOG_GRID_BATCH;
    hapticSelection();
    document.querySelectorAll('#cat-subchips .cat-chip').forEach(b => b.classList.toggle('active', b.dataset.sub === catalogSubCategory));
    document.querySelector(`#cat-subchips .cat-chip[data-sub="${CSS.escape(catalogSubCategory)}"]`)?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    renderGrid();
  };

  /* Загрузка каталога + список категорий.
     Каталог с прошлого открытия хранится на телефоне: при входе он показывается сразу,
     а свежая версия подгружается в фоне и подменяет его, только если что-то изменилось. */
  const CATALOG_STORE_KEY = 'dl_catalog_cache_v1';
  let catalogRawSig = '';

  function applyCatalogData(data) {
    if (!Array.isArray(data?.products)) throw new Error('catalog');
    catalogCache = data.products.filter(p => p?.id != null && !p.is_bundle && p.product_type !== 'bundle');
    const rawCats = (Array.isArray(data.categories) ? data.categories : [])
      .map(c => ({ ...c, id: String(c.id), parent_id: c.parent_id ? String(c.parent_id) : '' }));
    const catIds = new Set(rawCats.map(c => c.id));
    rawCats.forEach(c => { if (c.parent_id && !catIds.has(c.parent_id)) c.parent_id = ''; });
    const own = {};
    catalogCache.forEach(p => { const k = String(p.category_id || ''); own[k] = (own[k] || 0) + 1; });
    catalogCatRank = {};
    let rk = 0;
    rawCats.filter(c => !c.parent_id).forEach(t => {
      catalogCatRank[t.id] = rk++;
      rawCats.filter(k => k.parent_id === t.id).forEach(k => { catalogCatRank[k.id] = rk++; });
    });
    catalogCategories = rawCats
      .map(c => ({ ...c, count: (own[c.id] || 0) + rawCats.filter(k => k.parent_id === c.id).reduce((a, k) => a + (own[k.id] || 0), 0) }))
      .filter(c => c.count > 0);
    catalogLoadedOnce = true;
  }

  const CATALOG_STORE_URL = '/__dl_catalog_cache_v1';
  async function readStoredCatalog() {
    let raw = null;
    try {
      if (window.caches) { const r = await (await caches.open('dl-catalog')).match(CATALOG_STORE_URL); if (r) raw = await r.text(); }
    } catch (_) {}
    if (!raw) { try { raw = localStorage.getItem(CATALOG_STORE_KEY); } catch (_) {} }
    if (!raw) return null;
    try {
      const st = JSON.parse(raw);
      if (!st || String(st.uid) !== String(userId) || !st.data || !Array.isArray(st.data.products)) return null;
      if (Date.now() - (st.at || 0) > 7 * 24 * 3600 * 1000) return null;   // старше недели — не показываем
      return st;
    } catch (_) { return null; }
  }
  async function storeCatalog(raw) {
    const text = '{"uid":' + JSON.stringify(String(userId)) + ',"at":' + Date.now() + ',"data":' + raw + '}';
    try {
      if (window.caches) {
        await (await caches.open('dl-catalog')).put(CATALOG_STORE_URL, new Response(text, { headers: { 'Content-Type': 'application/json' } }));
        try { localStorage.removeItem(CATALOG_STORE_KEY); } catch (_) {}
        return;
      }
    } catch (_) {}
    try { localStorage.setItem(CATALOG_STORE_KEY, text); }
    catch (_) { try { localStorage.removeItem(CATALOG_STORE_KEY); } catch (__) {} }   // не влезло — просто без кэша
  }

  window.loadCatalog = async function (isManual) {
    if (catalogLoadInflight) return;
    const list = document.getElementById('catalog-list');
    const btn = document.getElementById('catalog-refresh-btn');
    if (!list) return;
    if (!userId) { list.innerHTML = `<div class="empty-state"><h3>Откройте приложение из Telegram</h3></div>`; return; }
    // При повторном открытии вкладки используем уже загруженный каталог.
    // Полное обновление выполняется по кнопке обновления (isManual=true).
    if (catalogLoadedOnce && !isManual) {
      // Сетка уже на месте — не пересоздаём картинки при каждом заходе во вкладку
      if (!document.querySelector('#catalog-list .catalog-grid, #catalog-list .empty-state')) renderCatalog();
      return;
    }
    // Первый вход — сразу показываем каталог, сохранённый на телефоне
    if (!catalogLoadedOnce) {
      catalogLoadInflight = true;
      const st = await readStoredCatalog();
      catalogLoadInflight = false;
      if (st && !catalogLoadedOnce) {
        try { applyCatalogData(st.data); catalogRawSig = JSON.stringify(st.data); renderCatalog(); } catch (_) { catalogLoadedOnce = false; }
      }
    }
    if (isManual && typeof catalogDetailCache !== 'undefined') catalogDetailCache.clear();
    catalogLoadInflight = true;
    if (isManual) { btn?.classList.add('spinning'); btn?.setAttribute('disabled', ''); }
    if (!catalogLoadedOnce) list.innerHTML = skeletonOrdersHTML(2);
    try {
      const data = await apiFetch('/api/catalog', {}, { timeoutMs: 25000, retries: 1 });
      if (!data?.ok) throw new Error('catalog');
      const raw = JSON.stringify(data);
      if (raw !== catalogRawSig) {              // изменилось (или первый раз) — перерисовываем
        applyCatalogData(data);
        renderCatalog();
        catalogRawSig = raw;
        storeCatalog(raw).catch(() => {});
      }
    } catch (e) {
      if (!catalogLoadedOnce) {
        list.innerHTML = `<div class="empty-state"><h3>Не удалось загрузить каталог</h3><p>Проверьте соединение и попробуйте ещё раз.</p><button class="btn btn-primary" onclick="loadCatalog(true)">Повторить</button></div>`;
      } else if (isManual) showToast('Не удалось обновить каталог');
    } finally {
      btn?.classList.remove('spinning'); btn?.removeAttribute('disabled');
      catalogLoadInflight = false;
    }
  };

  ensureCatalogSearchInput();
  ensureChipsBar();
  // Если каталог уже успели загрузить старой версией — подтянем категории заново.
  if (typeof catalogLoadedOnce !== 'undefined' && catalogLoadedOnce) loadCatalog(false);
})();
</script>
<!-- ===== конец блока «скидки и категории» ===== -->



<!-- ===== DollieLand: размеры с сайта, материалы, срок доставки ===== -->
<!-- Вставить в index.html (Mini App) прямо перед </body>, ПОСЛЕ ВСЕХ остальных блоков
     (после блока «скидки и категории»). -->
<style id="dl-sizes-materials-css">
  /* ---------- Срок доставки в карточке ---------- */
  .catalog-delivery {
    display: flex; align-items: center; gap: 5px; margin-top: 6px;
    font-size: 11.5px; font-weight: 700; color: var(--text-secondary); line-height: 1.3;
  }
  .catalog-delivery .icon { width: 14px; height: 14px; color: var(--pink-accent); flex-shrink: 0; }

  /* ---------- Выбор размера ---------- */
  .dl-size { margin: 0 0 18px; }
  .dl-size-head { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; margin-bottom: 10px; }
  .dl-size-title { font-size: 13.5px; font-weight: 800; color: var(--text); }
  .dl-size-title .req { color: #C4324A; margin-left: 2px; }
  .dl-size-chart {
    display: inline-flex; align-items: center; gap: 3px; padding: 0;
    font-size: 12px; font-weight: 700; color: var(--pink-accent); white-space: nowrap;
  }
  .dl-size-chart .icon { width: 13px; height: 13px; }
  .dl-size-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(60px, 1fr)); gap: 8px; }
  .dl-size-tile {
    position: relative; overflow: hidden;
    min-height: 52px; padding: 6px 4px; border-radius: 14px;
    border: 1.5px solid var(--border); background: var(--surface); color: var(--text);
    display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px;
    font-size: 15px; font-weight: 800; font-variant-numeric: tabular-nums; line-height: 1.1;
    transition: background .15s ease, border-color .15s ease, color .15s ease, transform .12s ease;
  }
  .dl-size-tile:active { transform: scale(.95); }
  .dl-size-tile .v { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .dl-size-tile.selected {
    background: var(--pink-accent); border-color: var(--pink-accent); color: #FFFFFF;
    box-shadow: 0 6px 16px rgba(231,142,173,.35);
  }
  .dl-size-tile.sold {
    background: var(--surface-soft); border-style: dashed; color: var(--text-secondary);
    cursor: not-allowed;
  }
  .dl-size-tile.sold .v { opacity: .55; }
  .dl-size-tile.sold::after {            /* диагональ через плитку — «нет в наличии» */
    content: ''; position: absolute; inset: 0; pointer-events: none;
    background: linear-gradient(to top right, transparent calc(50% - .75px), var(--border) calc(50% - .75px), var(--border) calc(50% + .75px), transparent calc(50% + .75px));
  }
  .dl-size-tile.sold .s { font-size: 9.5px; font-weight: 700; letter-spacing: .1px; }
  .dl-size-tile.sold:active { transform: none; }
  .dl-size.invalid .dl-size-tile:not(.sold) { border-color: rgba(196,50,74,.6); }
  .dl-size-status { margin-top: 9px; font-size: 12px; line-height: 1.45; color: var(--text-secondary); min-height: 17px; }
  .dl-size-status b { color: var(--text); }
  .dl-size.invalid .dl-size-status { color: #C4324A; font-weight: 700; }
  .dl-size-empty {
    padding: 12px 14px; border-radius: 14px; background: var(--surface-soft); border: 1px dashed var(--border);
    font-size: 12.5px; line-height: 1.45; color: var(--text-secondary);
  }

  /* Размеры в подробной карточке (только просмотр) */
  .dl-size.view { margin: 14px 0 4px; }
  .dl-size.view .dl-size-grid { grid-template-columns: repeat(auto-fill, minmax(50px, 1fr)); gap: 6px; }
  .dl-size.view .dl-size-tile { min-height: 40px; font-size: 13.5px; border-radius: 11px; cursor: default; }
  .dl-size.view .dl-size-tile:active { transform: none; }
  .dl-size.view .dl-size-tile.sold .s { display: none; }

  /* ---------- Материалы ---------- */
  .dl-materials {
    margin: 14px 0 4px; padding: 13px 14px; border-radius: var(--r-md);
    background: var(--surface-soft); border: 1px solid var(--border);
  }
  .dl-materials-title { display: flex; align-items: center; gap: 7px; font-size: 13.5px; font-weight: 800; color: var(--text); margin-bottom: 6px; }
  .dl-materials-title .icon { width: 16px; height: 16px; color: var(--pink-accent); }
  .dl-materials ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; }
  .dl-materials li { font-size: 13px; line-height: 1.5; color: var(--text); overflow-wrap: anywhere; padding-left: 12px; position: relative; }
  .dl-materials li::before { content: ''; position: absolute; left: 0; top: .62em; width: 5px; height: 5px; border-radius: 50%; background: var(--pink-accent); }
</style>
<script id="dl-sizes-materials-js">
(function () {
  const sizeOptions = p => {
    const list = Array.isArray(p?.size_options) ? p.size_options : [];
    if (list.length) return list.filter(o => o && String(o.value || '').trim()).map(o => ({ value: String(o.value), available: o.available !== false }));
    return (Array.isArray(p?.available_sizes) ? p.available_sizes : []).map(v => ({ value: String(v), available: true }));
  };
  const hasChart = p => (p?.product_type === 'clothing' || p?.product_type === 'shoes') && catalogImages(p).length > 0;
  const materialLines = p => String(p?.materials || '').split(/\n+/).map(x => x.trim()).filter(Boolean);

  /* ---------- Карточка: срок доставки с иконкой ---------- */
  const origCard = window.catalogCardHTML;
  window.catalogCardHTML = function (p) {
    let html = origCard(p);
    const short = String(p?.short_description || '');
    if (/^доставка/i.test(short)) {
      html = html.replace(`<div class="catalog-short">${escapeHtml(short)}</div>`,
        `<div class="catalog-delivery"><svg class="icon"><use href="#icon-truck"/></svg>${escapeHtml(short)}</div>`);
    }
    return html;
  };

  /* ---------- Подробная карточка: размеры и материалы ---------- */
  function sizesViewHTML(p) {
    const opts = sizeOptions(p);
    if (!opts.length) return '';
    const left = opts.filter(o => o.available).length;
    return `<div class="dl-size view">
      <div class="dl-size-head">
        <span class="dl-size-title">Размеры</span>
        ${hasChart(p) ? `<button type="button" class="dl-size-chart" onclick="openCatalogSizeChart('${escapeAttr(String(p.id))}')">Таблица размеров <svg class="icon"><use href="#icon-chevron-right"/></svg></button>` : ''}
      </div>
      <div class="dl-size-grid">${opts.map(o => `<span class="dl-size-tile ${o.available ? '' : 'sold'}" ${o.available ? '' : 'title="Распродан"'}><span class="v">${escapeHtml(o.value)}</span></span>`).join('')}</div>
      <div class="dl-size-status">${left === opts.length ? 'Все размеры в наличии' : (left ? `В наличии ${left} из ${opts.length}. Зачёркнутые размеры распроданы.` : 'Все размеры распроданы')}</div>
    </div>`;
  }
  function materialsHTML(p) {
    const lines = materialLines(p);
    if (!lines.length) return '';
    return `<div class="dl-materials">
      <div class="dl-materials-title"><svg class="icon"><use href="#icon-layers"/></svg>Материалы</div>
      <ul>${lines.map(l => `<li>${escapeHtml(l)}</li>`).join('')}</ul>
    </div>`;
  }

  const origDetail = window.catalogDetailHTML;
  window.catalogDetailHTML = function (p) {
    let html = origDetail(p);
    const opts = sizeOptions(p);
    // Старая строка «Размер: S, M, L» не нужна, если есть плитки размеров
    if (opts.length && p.size) {
      html = html.replace(`<div class="info-row"><svg class="icon"><use href="#icon-layers"/></svg>Размер: <b>&nbsp;${escapeHtml(p.size)}</b></div>`, '');
    }
    const extra = materialsHTML(p) + sizesViewHTML(p);
    if (!extra) return html;
    const desc = catalogDescriptionHTML(p);
    if (desc && html.includes(desc)) return html.replace(desc, desc + extra);
    const anchor = '<div class="help-item weight-faq"';
    return html.includes(anchor) ? html.replace(anchor, extra + anchor) : html + extra;
  };

  window.openCatalogSizeChart = function (productId) {
    const p = catalogCache.find(x => String(x.id) === String(productId));
    const n = p ? catalogImages(p).length : 0;
    if (!n) return;
    openCatalogLightbox(productId, n - 1);   // таблица мерок — последнее фото товара
  };

  /* ---------- Выбор размера в заявке ---------- */
  function pickerHTML(p) {
    const opts = sizeOptions(p);
    if (!opts.length) return '';
    const pid = escapeAttr(String(p.id));
    const avail = opts.filter(o => o.available);
    const chart = hasChart(p) ? `<button type="button" class="dl-size-chart" onclick="openCatalogSizeChart('${pid}')">Таблица размеров <svg class="icon"><use href="#icon-chevron-right"/></svg></button>` : '';
    if (!avail.length) {
      return `<div class="dl-size" id="dl-size">
        <div class="dl-size-head"><span class="dl-size-title">Размер</span>${chart}</div>
        <div class="dl-size-empty">Все размеры этого товара сейчас распроданы.</div>
        <input type="hidden" id="catalog-selected-size" value="">
      </div>`;
    }
    const auto = avail.length === 1 ? avail[0].value : '';
    return `<div class="dl-size" id="dl-size">
      <div class="dl-size-head"><span class="dl-size-title">Размер<span class="req">*</span></span>${chart}</div>
      <div class="dl-size-grid" role="radiogroup" aria-label="Размер">
        ${opts.map(o => `<button type="button" role="radio"
            class="dl-size-tile ${o.available ? '' : 'sold'} ${o.value === auto ? 'selected' : ''}"
            data-size="${escapeAttr(o.value)}" aria-checked="${o.value === auto ? 'true' : 'false'}"
            ${o.available ? '' : 'aria-disabled="true"'}
            onclick="selectCatalogSize('${escapeAttr(o.value)}', this)">
            <span class="v">${escapeHtml(o.value)}</span>${o.available ? '' : '<span class="s">нет</span>'}
          </button>`).join('')}
      </div>
      <div class="dl-size-status" id="dl-size-status">${statusText(opts, auto)}</div>
      <input type="hidden" id="catalog-selected-size" value="${escapeAttr(auto)}">
    </div>`;
  }
  function statusText(opts, selected) {
    const sold = opts.some(o => !o.available);
    if (selected) return `Выбран размер <b>${escapeHtml(selected)}</b>${sold ? ' · зачёркнутые распроданы' : ''}`;
    return sold ? 'Выберите размер. Зачёркнутые размеры распроданы.' : 'Выберите размер.';
  }

  window.selectCatalogSize = function (value, btn) {
    const box = document.getElementById('dl-size');
    const input = document.getElementById('catalog-selected-size');
    if (!box || !input) return;
    if (btn?.classList.contains('sold')) {
      showToast(`Размер ${value} распродан`);
      hapticNotification('warning');
      return;
    }
    input.value = String(value);
    box.classList.remove('invalid');
    box.querySelectorAll('.dl-size-tile').forEach(el => {
      const on = el.dataset.size === String(value);
      el.classList.toggle('selected', on);
      el.setAttribute('aria-checked', on ? 'true' : 'false');
    });
    const st = document.getElementById('dl-size-status');
    if (st) st.innerHTML = statusText(sizeOptions(catalogCurrentProduct), String(value));
    hapticSelection();
  };

  function mountPicker() {
    const body = document.getElementById('catalog-request-body');
    const p = catalogCurrentProduct;
    if (!body || !p) return;
    body.querySelector('.catalog-size-picker')?.remove();     // прежний выбор размера
    body.querySelector('#dl-size')?.remove();
    const html = pickerHTML(p);
    if (!html) return;
    const anchor = body.querySelector('#req-dollies') || body.querySelector('.req-total');
    if (anchor) anchor.insertAdjacentHTML('beforebegin', html);
    else body.insertAdjacentHTML('afterbegin', html);
  }

  const origRender = window.renderCatalogRequestForm;
  window.renderCatalogRequestForm = function () {
    origRender.apply(this, arguments);
    mountPicker();
    refreshSizesFromServer();
  };

  /* Наличие размеров могло измениться с момента загрузки каталога —
     сверяем с сервером при каждом открытии заявки. */
  async function refreshSizesFromServer() {
    const p = catalogCurrentProduct;
    if (!p || !sizeOptions(p).length) return;
    try {
      const d = await apiFetch('/api/catalog/' + encodeURIComponent(p.id), {}, { timeoutMs: 8000, retries: 0 });
      if (!d?.ok || !d.product || catalogCurrentProduct !== p) return;
      if (JSON.stringify(sizeOptions(d.product)) === JSON.stringify(sizeOptions(p))) return;
      const keep = document.getElementById('catalog-selected-size')?.value || '';
      p.size_options = d.product.size_options;
      p.available_sizes = d.product.available_sizes;
      const i = catalogCache.findIndex(x => String(x.id) === String(p.id));
      if (i !== -1) catalogCache[i] = { ...catalogCache[i], size_options: p.size_options, available_sizes: p.available_sizes };
      mountPicker();
      const still = sizeOptions(p).find(o => o.value === keep && o.available);
      if (still) selectCatalogSize(keep, document.querySelector(`#dl-size .dl-size-tile[data-size="${CSS.escape(keep)}"]`));
      else if (keep) showToast(`Размер ${keep} только что закончился`);
    } catch (_) {}
  }

  /* Перед отправкой: размер выбран и он в наличии */
  const origSubmit = window.submitCatalogRequest;
  window.submitCatalogRequest = function (event) {
    const p = catalogCurrentProduct;
    const opts = sizeOptions(p);
    if (opts.length) {
      const box = document.getElementById('dl-size');
      const val = document.getElementById('catalog-selected-size')?.value || '';
      if (!opts.some(o => o.available)) {
        event?.preventDefault?.();
        showToast('Все размеры распроданы');
        return false;
      }
      const match = opts.find(o => o.value === val);
      if (!match || !match.available) {
        event?.preventDefault?.();
        box?.classList.add('invalid');
        const st = document.getElementById('dl-size-status');
        if (st) st.textContent = 'Выберите размер, чтобы отправить заявку';
        box?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        hapticNotification('error');
        return false;
      }
    }
    return origSubmit.apply(this, arguments);
  };

  /* Если размер распродали, пока заявка была открыта, — обновляем плитки */
  const origApiPost = window.apiPost;
  window.apiPost = async function (path, body) {
    const res = await origApiPost(path, body);
    if (path === '/api/catalog/requests' && res && res.error === 'size_sold_out' && catalogCurrentProduct) {
      const size = body?.selected_size || '';
      setTimeout(() => showToast(`Размер ${size} только что распродан — выберите другой`), 60);
      try {
        const d = await apiFetch('/api/catalog/' + encodeURIComponent(catalogCurrentProduct.id), {}, { timeoutMs: 8000, retries: 0 });
        if (d?.ok && d.product) {
          const i = catalogCache.findIndex(x => String(x.id) === String(d.product.id));
          if (i !== -1) catalogCache[i] = d.product;
          catalogCurrentProduct = d.product;
        }
      } catch (_) {
        (catalogCurrentProduct.size_options || []).forEach(o => { if (o.value === size) o.available = false; });
      }
      mountPicker();
    }
    return res;
  };

  // Каталог мог отрисоваться раньше — перерисуем с новыми карточками.
  if (typeof catalogLoadedOnce !== 'undefined' && catalogLoadedOnce) renderCatalog();
})();
</script>
<!-- ===== конец блока «размеры, материалы, доставка» ===== -->



<!-- ===== DollieLand: выбор цвета / оттенка (в «Подробнее» и в заявке) ===== -->
<style id="dl-variants-css">
  .vr-card-line { display: flex; align-items: center; gap: 6px; margin-top: 5px; font-size: 11px; font-weight: 700; color: var(--text-secondary); }
  .vr-dots { display: flex; }
  .vr-dots i { width: 16px; height: 16px; border-radius: 50%; overflow: hidden; border: 1.5px solid var(--surface); margin-left: -5px; background: var(--pink-soft); box-shadow: 0 0 0 1px var(--border); }
  .vr-dots i:first-child { margin-left: 0; }
  .vr-dots img { width: 100%; height: 100%; object-fit: cover; display: block; }

  .vr-pick { margin: 4px 0 16px; }
  .vr-group + .vr-group { margin-top: 14px; }
  .vr-head { display: flex; align-items: baseline; gap: 4px; margin-bottom: 9px; font-size: 13.5px; font-weight: 800; color: var(--text); }
  .vr-head .req { color: #C4324A; }
  .vr-head .vr-chosen { font-weight: 600; color: var(--text-secondary); overflow-wrap: anywhere; }
  .vr-grid { display: flex; flex-wrap: wrap; gap: 7px; }
  .vr-tile {
    position: relative; display: inline-flex; align-items: center; gap: 7px; min-height: 40px;
    padding: 6px 12px; border-radius: 13px; border: 1.5px solid var(--border); background: var(--surface);
    color: var(--text); font-size: 12.5px; font-weight: 700; line-height: 1.25; text-align: left;
    transition: border-color .15s ease, background .15s ease, transform .12s ease; overflow: hidden;
  }
  .vr-tile:active { transform: scale(.96); }
  .vr-tile.selected { border-color: var(--pink-accent); background: var(--pink-soft); box-shadow: 0 0 0 2px color-mix(in srgb, var(--pink-accent) 18%, transparent); }
  .vr-tile.sold { border-style: dashed; color: var(--text-secondary); background: var(--surface-soft); }
  .vr-tile.sold .vr-v { text-decoration: line-through; opacity: .7; }
  .vr-tile .vr-s { font-size: 9.5px; font-weight: 800; color: var(--text-secondary); }
  /* Варианты с картинками — квадратные плитки с подписью */
  .vr-grid.img { display: grid; grid-template-columns: repeat(auto-fill, minmax(76px, 1fr)); }
  .vr-grid.img .vr-tile { flex-direction: column; align-items: stretch; gap: 0; padding: 0; min-height: 0; border-radius: 14px; }
  .vr-grid.img .vr-img { display: block; aspect-ratio: 1; background: var(--pink-soft); }
  .vr-grid.img .vr-img img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .vr-grid.img .vr-tile.sold .vr-img img { filter: grayscale(.7); opacity: .55; }
  .vr-grid.img .vr-v { display: block; padding: 5px 6px 6px; font-size: 10.5px; text-align: center;
    overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .vr-grid.img .vr-s { position: absolute; top: 5px; right: 5px; background: rgba(57,44,49,.75); color: #fff; padding: 1px 6px; border-radius: 999px; }
  .vr-grid.img .vr-tile.selected .vr-v { color: var(--pink-accent); }
  .vr-status { margin-top: 8px; font-size: 12px; color: var(--text-secondary); line-height: 1.4; }
  .vr-group.invalid .vr-tile:not(.sold) { border-color: rgba(196,50,74,.6); }
  .vr-group.invalid .vr-head { color: #C4324A; }
</style>
<script id="dl-variants-js">
(function () {
  const variantSel = {};          // id товара → { ключ группы: значение }
  const groups = p => (Array.isArray(p?.option_groups) ? p.option_groups : []);
  const sel = pid => (variantSel[String(pid)] = variantSel[String(pid)] || {});
  const findProduct = pid => catalogCache.find(x => String(x.id) === String(pid))
    || (catalogCurrentProduct && String(catalogCurrentProduct.id) === String(pid) ? catalogCurrentProduct : null);

  function countWord(label, n) {
    const l = String(label || '').toLowerCase();
    if (l.startsWith('цвет')) return pluralize(n, 'цвет', 'цвета', 'цветов');
    if (l.startsWith('оттен')) return pluralize(n, 'оттенок', 'оттенка', 'оттенков');
    return pluralize(n, 'вариант', 'варианта', 'вариантов');
  }

  /* ---------- Карточка в сетке: «5 оттенков» с кружками ---------- */
  const prevCard = window.catalogCardHTML;
  window.catalogCardHTML = function (p) {
    let html = prevCard(p);
    const g = groups(p)[0];
    if (!g) return html;
    const pics = g.options.filter(o => o.image_url).slice(0, 5);
    const line = `<div class="vr-card-line">${pics.length ? `<span class="vr-dots">${pics.map(o => `<i><img src="${escapeAttr(assetUrl(o.image_url))}" alt="" loading="lazy" decoding="async" onerror="this.remove()"></i>`).join('')}</span>` : ''}${g.options.length} ${countWord(g.label, g.options.length)}</div>`;
    const title = `<div class="catalog-card-title">${escapeHtml(p.name)}</div>`;
    return html.includes(title) ? html.replace(title, title + line) : html;
  };

  /* ---------- Выбор ---------- */
  function pickerHTML(p, mode) {
    const gs = groups(p);
    if (!gs.length) return '';
    const pid = String(p.id);
    const s = sel(pid);
    if (mode === 'request') {
      gs.forEach(g => {
        const avail = g.options.filter(o => o.available);
        if (s[g.key] && !avail.some(o => o.value === s[g.key])) delete s[g.key];   // выбранный уже распродан
        if (!s[g.key] && avail.length === 1) s[g.key] = avail[0].value;
      });
    }
    return `<div class="vr-pick" data-pid="${escapeAttr(pid)}" data-mode="${mode}">
      ${gs.map(g => {
        const withImg = g.options.some(o => o.image_url);
        return `<div class="vr-group" data-key="${escapeAttr(String(g.key))}">
          <div class="vr-head">${escapeHtml(g.label)}${mode === 'request' ? '<span class="req">*</span>' : ''}<span class="vr-chosen">${s[g.key] ? ': ' + escapeHtml(s[g.key]) : ''}</span></div>
          <div class="vr-grid ${withImg ? 'img' : ''}" role="radiogroup" aria-label="${escapeAttr(g.label)}">
            ${g.options.map(o => `<button type="button" role="radio" class="vr-tile ${o.available ? '' : 'sold'} ${s[g.key] === o.value ? 'selected' : ''}"
                data-value="${escapeAttr(o.value)}" aria-checked="${s[g.key] === o.value}"
                onclick="selectVariant('${escapeAttr(pid)}', '${escapeAttr(String(g.key))}', '${escapeAttr(o.value)}', this)">
                ${withImg ? `<span class="vr-img">${o.image_url ? `<img src="${escapeAttr(assetUrl(o.image_url))}" alt="" loading="lazy" decoding="async" onerror="this.remove()">` : ''}</span>` : ''}
                <span class="vr-v">${escapeHtml(o.value)}</span>${o.available ? '' : '<span class="vr-s">нет</span>'}
              </button>`).join('')}
          </div>
        </div>`;
      }).join('')}
      <div class="vr-status">${statusText(p)}</div>
    </div>`;
  }
  function statusText(p) {
    const gs = groups(p);
    const s = sel(p.id);
    const sold = gs.some(g => g.options.some(o => !o.available));
    if (gs.every(g => s[g.key])) return sold ? 'Зачёркнутые варианты закончились.' : '';
    return 'Выберите ' + gs.map(g => g.label.toLowerCase()).join(' и ') + (sold ? '. Зачёркнутые закончились.' : '.');
  }

  window.selectVariant = function (pid, key, value, btn) {
    if (btn?.classList.contains('sold')) { showToast(`«${value}» сейчас нет в наличии`); hapticNotification('warning'); return; }
    const p = findProduct(pid);
    if (!p) return;
    sel(pid)[key] = String(value);
    document.querySelectorAll(`.vr-pick[data-pid="${CSS.escape(String(pid))}"]`).forEach(box => {
      const grp = box.querySelector(`.vr-group[data-key="${CSS.escape(String(key))}"]`);
      if (!grp) return;
      grp.classList.remove('invalid');
      grp.querySelectorAll('.vr-tile').forEach(t => {
        const on = t.dataset.value === String(value);
        t.classList.toggle('selected', on);
        t.setAttribute('aria-checked', on ? 'true' : 'false');
      });
      const ch = grp.querySelector('.vr-chosen');
      if (ch) ch.textContent = ': ' + value;
      const st = box.querySelector('.vr-status');
      if (st) st.textContent = statusText(p);
    });
    const opt = (groups(p).find(g => String(g.key) === String(key))?.options || []).find(o => o.value === String(value));
    // «Подробнее»: листаем галерею к фото этого цвета
    if (opt && Number.isInteger(opt.image_index)) {
      const track = document.querySelector('#sheet-catalog-product-content .cat-gallery.detail .cat-gallery-track');
      if (track) track.scrollTo({ left: track.clientWidth * opt.image_index, behavior: 'smooth' });
    }
    // Заявка: миниатюра товара показывает выбранный цвет
    if (opt?.image_url) {
      const thumb = document.querySelector('#catalog-request-body .catalog-req-thumb');
      if (thumb) thumb.innerHTML = `<img src="${escapeAttr(assetUrl(opt.image_url))}" alt="">`;
    }
    hapticSelection();
  };

  /* ---------- «Подробнее» ---------- */
  const prevDetail = window.catalogDetailHTML;
  window.catalogDetailHTML = function (p) {
    const html = prevDetail(p);
    const picker = pickerHTML(p, 'detail');
    if (!picker) return html;
    const desc = catalogDescriptionHTML(p);
    if (desc && html.includes(desc)) return html.replace(desc, picker + desc);
    const anchor = '<div class="help-item weight-faq"';
    return html.includes(anchor) ? html.replace(anchor, picker + anchor) : html + picker;
  };

  /* ---------- Заявка ---------- */
  function mountRequestPicker() {
    const body = document.getElementById('catalog-request-body');
    const p = catalogCurrentProduct;
    if (!body || !p) return;
    body.querySelector('.vr-pick')?.remove();
    const html = pickerHTML(p, 'request');
    if (!html) return;
    const anchor = body.querySelector('.req-section-title') || body.querySelector('#req-dollies');
    if (anchor) anchor.insertAdjacentHTML('beforebegin', html);
    else body.insertAdjacentHTML('afterbegin', html);
    // если цвет уже выбран в «Подробнее» — покажем его фото
    const g = groups(p)[0];
    const opt = g && g.options.find(o => o.value === sel(p.id)[g.key]);
    const thumb = body.querySelector('.catalog-req-thumb');
    if (opt?.image_url && thumb) thumb.innerHTML = `<img src="${escapeAttr(assetUrl(opt.image_url))}" alt="">`;
  }
  const prevRender = window.renderCatalogRequestForm;
  window.renderCatalogRequestForm = function () {
    prevRender.apply(this, arguments);
    mountRequestPicker();
  };

  const prevSubmit = window.submitCatalogRequest;
  window.submitCatalogRequest = function (event) {
    const p = catalogCurrentProduct;
    const missing = groups(p).filter(g => !sel(p.id)[g.key]);
    if (missing.length) {
      event?.preventDefault?.();
      missing.forEach(g => document.querySelector(`#catalog-request-body .vr-group[data-key="${CSS.escape(String(g.key))}"]`)?.classList.add('invalid'));
      document.querySelector('#catalog-request-body .vr-group.invalid')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      hapticNotification('error');
      showToast('Выберите ' + missing.map(g => g.label.toLowerCase()).join(' и '));
      return false;
    }
    return prevSubmit.apply(this, arguments);
  };

  const prevApiPost = window.apiPost;
  window.apiPost = async function (path, body) {
    const p = catalogCurrentProduct;
    const isReq = path === '/api/catalog/requests';
    if (isReq && p && groups(p).length && body) body = { ...body, selected_options: { ...sel(p.id) } };
    const res = await prevApiPost(path, body);
    if (isReq && res && (res.error === 'option_sold_out' || res.error === 'option_required' || res.error === 'invalid_option') && p) {
      setTimeout(() => showToast(res.error === 'option_sold_out'
        ? `«${res.value}» только что закончился — выберите другой вариант`
        : `Выберите: ${res.group || 'вариант'}`), 90);
      try {
        const d = await apiFetch('/api/catalog/' + encodeURIComponent(p.id), {}, { timeoutMs: 8000, retries: 0 });
        if (d?.ok && d.product) {
          const i = catalogCache.findIndex(x => String(x.id) === String(d.product.id));
          if (i !== -1) catalogCache[i] = d.product;
          catalogCurrentProduct = d.product;
        }
      } catch (_) {}
      mountRequestPicker();
    }
    return res;
  };

  if (typeof catalogLoadedOnce !== 'undefined' && catalogLoadedOnce) renderCatalog();
})();
</script>
<!-- ===== конец блока «выбор цвета» ===== -->


<style id="dl-catalog-visual-fixes">
  /* Категории: без тени, которую обрезает прокрутка */
  .cat-chip, .cat-chip.active { box-shadow: none; }

  /* Halloween: свечение закреплено по экрану и не «плывёт» при смене длины страницы */
  html[data-seasonal-theme="halloween"] body { background: var(--bg); }
  html[data-seasonal-theme="halloween"] body::before {
    content: ''; position: fixed; inset: 0; z-index: 0; pointer-events: none;
    background:
      radial-gradient(circle at 90% 0%, rgba(123,63,242,.10), transparent 24%),
      radial-gradient(circle at 8% 18%, rgba(255,122,0,.10), transparent 25%);
  }

  /* Каталог не «проявляется» заново при каждом заходе во вкладку */
  #tab-catalog.active > * { animation: none; }
</style>
<!-- ===== DollieLand: «Новинки» на главном экране ===== -->
<!-- Вставить в index.html прямо перед </body>, ПОСЛЕ всех остальных блоков
     (в том числе после блока «быстрый запуск и лёгкие фото»). -->
<style id="dl-new-arrivals-css">
  /* Новинки используют ту же карусель и оформление, что и обычные баннеры */
  .banner-card.na-banner { cursor: pointer; }
  .banner-card.na-banner .banner-image-wrap img { opacity: 1; }
  .banner-card.na-banner .banner-eyebrow { color: var(--pink-accent); }
  .cat-media.has-new .cat-oos-badge { top: 34px; }
  .cat-media.detail .cat-new-badge { left: 12px; top: 12px; font-size: 12px; padding: 5px 11px; }
  .cat-media.detail.has-new .cat-oos-badge { top: 44px; }
</style>
<script id="dl-new-arrivals-js">
(function () {
  let newArrivals = [];
  let lastLoad = 0;
  let inflight = false;
  let combinedSlideCount = 0;

  const hasSale = p => Number(p.discount_percent) > 0 && Number(p.old_price) > Number(p.price);
  const isOOS = p => p && p.in_stock === false;

  function current(p) {
    return (catalogCache || []).find(x => String(x.id) === String(p.id)) || p;
  }
  function ensureInCache(id) {
    let p = (catalogCache || []).find(x => String(x.id) === String(id));
    if (!p) {
      p = newArrivals.find(x => String(x.id) === String(id));
      if (p) catalogCache.push(p);
    }
    return p;
  }

  function newArrivalBannerHTML(raw) {
    const p = current(raw);
    const pid = escapeAttr(String(p.id));
    const sale = hasSale(p);
    const oos = isOOS(p);
    const image = (typeof catalogImages === 'function' ? catalogImages(p) : [])[0];
    const thumb = image && typeof window.dlThumbUrl === 'function' ? window.dlThumbUrl(image, 320) : image;
    const price = sale
      ? `${escapeHtml(formatRub(p.price))} вместо ${escapeHtml(formatRub(p.old_price))}`
      : escapeHtml(formatRub(p.price));
    const subtitle = `${price}${oos ? ' · Нет в наличии' : ''}`;
    const imageHTML = thumb
      ? `<div class="banner-image-wrap"><img src="${escapeAttr(thumb)}" data-dl-orig="${escapeAttr(image || '')}" alt="" loading="lazy" decoding="async" onload="this.classList.add('loaded')" onerror="if(this.dataset.dlOrig && this.src !== this.dataset.dlOrig){this.src=this.dataset.dlOrig}else{this.style.opacity='1'}"></div>`
      : '';
    const cta = oos ? 'Сообщить о поступлении' : 'Посмотреть товар';
    return `
      <div class="banner-card na-banner" role="button" tabindex="0"
           onclick="newArrivalOpen('${pid}')"
           onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();newArrivalOpen('${pid}')}">
        <div class="banner-card-text">
          <div>
            <span class="banner-eyebrow">DollieLand · Новинка${sale ? ' · Скидка' : ''}</span>
            <div class="banner-title">${escapeHtml(p.name || 'Новый товар')}</div>
            <div class="banner-subtitle">${subtitle}</div>
          </div>
          <span class="banner-cta">${cta} <svg class="icon"><use href="#icon-chevron-right"/></svg></span>
        </div>
        ${imageHTML}
      </div>`;
  }

  function newArrivalsCardHTML() {
    return `<div class="banner-card na-banner" role="button" tabindex="0" onclick="switchTab('catalog')">
      <div class="na-text"><div class="na-title">Новинки<br>в каталоге</div>
        <span class="na-btn">Смотреть <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></div>
      <div class="na-img"><img src="icons/new-head.png?v=4" alt="" decoding="async"></div></div>`;
  }

  function renderCombinedBanners() {
    const section = document.getElementById('banner-section');
    const row = document.getElementById('banner-row');
    const dots = document.getElementById('banner-dots');
    if (!section || !row || !dots) return;

    const regular = (bannersCache || []).map((b, i) => ({ b, i }))
      .filter(({ b }) => b.link !== 'app:catalog' && !/^новинки/i.test(String(b.title || '')))
      .map(({ b, i }) => bannerCardHTML(b, i));
    const arrivals = [newArrivalsCardHTML()];
    const html = arrivals.concat(regular);
    combinedSlideCount = html.length;

    if (!html.length) {
      section.hidden = true;
      row.innerHTML = '';
      dots.innerHTML = '';
      dots.hidden = true;
      return;
    }

    section.hidden = false;
    row.innerHTML = html.join('');
    if (combinedSlideCount > 1) {
      dots.hidden = false;
      dots.innerHTML = html.map((_, i) => `<span class="banner-dot ${i === 0 ? 'active' : ''}"></span>`).join('');
      row.removeEventListener('scroll', onBannerScroll);
      row.addEventListener('scroll', onBannerScroll, { passive: true });
    } else {
      dots.hidden = true;
      dots.innerHTML = '';
    }
  }

  /* Подменяем штатный рендер баннеров: обычные баннеры остаются,
     новинки добавляются в ту же самую горизонтальную ленту. */
  const originalRenderBanners = window.renderBanners;
  window.renderBanners = function () {
    if (typeof originalRenderBanners === 'function') originalRenderBanners.apply(this, arguments);
    renderCombinedBanners();
  };

  /* Индикаторы считают и обычные баннеры, и карточки новинок */
  window.onBannerScroll = function (e) {
    clearTimeout(bannerScrollTimeout);
    bannerScrollTimeout = setTimeout(() => {
      const row = e.target;
      const first = row.firstElementChild;
      if (!first) return;
      const cardWidth = first.offsetWidth + 12;
      const idx = Math.max(0, Math.min(combinedSlideCount - 1, Math.round(row.scrollLeft / cardWidth)));
      document.querySelectorAll('#banner-dots .banner-dot').forEach((d, i) => d.classList.toggle('active', i === idx));
    }, 80);
  };

  async function loadNewArrivals(force) {
    if (!userId || inflight) return;
    if (!force && Date.now() - lastLoad < 60000) return;
    inflight = true;
    try {
      const d = await apiFetch('/api/catalog/new', {}, { timeoutMs: 10000, retries: 1 });
      if (d && d.ok) {
        newArrivals = (d.products || []).filter(p => !p.is_bundle && p.product_type !== 'bundle');
        lastLoad = Date.now();
        renderCombinedBanners();
      }
    } catch (_) {
      // Новинки необязательны: при ошибке обычные баннеры продолжают работать.
    } finally {
      inflight = false;
    }
  }
  window.loadNewArrivals = loadNewArrivals;

  window.newArrivalOpen = function (id) {
    if (!ensureInCache(id)) return;
    hapticImpact('light');
    openCatalogProduct(id);
  };

  window.newArrivalOrder = function (id, event) {
    event?.stopPropagation?.();
    if (!ensureInCache(id)) return;
    hapticImpact('light');
    openCatalogRequest(id);
  };

  window.newArrivalWait = async function (id, event) {
    event?.stopPropagation?.();
    if (!ensureInCache(id)) return;
    if (typeof toggleCatalogWaitlist === 'function') await toggleCatalogWaitlist(id, event);
    renderCombinedBanners();
  };

  /* Значок «Новинка» в карточке и подробностях каталога */
  const prevCard = window.catalogCardHTML;
  if (typeof prevCard === 'function') {
    window.catalogCardHTML = function (p) {
      const html = prevCard.apply(this, arguments);
      if (!p || !p.is_new) return html;
      return html.replace('<div class="cat-media">', '<div class="cat-media has-new"><span class="cat-new-badge">Новинка</span>');
    };
  }

  const prevDetail = window.catalogDetailHTML;
  if (typeof prevDetail === 'function') {
    window.catalogDetailHTML = function (p) {
      const html = prevDetail.apply(this, arguments);
      if (!p || !p.is_new) return html;
      return html.replace('<div class="cat-media detail">', '<div class="cat-media detail has-new"><span class="cat-new-badge">Новинка</span>');
    };
  }

  const prevRenderCatalog = window.renderCatalog;
  if (typeof prevRenderCatalog === 'function') {
    window.renderCatalog = function () {
      const result = prevRenderCatalog.apply(this, arguments);
      if (newArrivals.length) renderCombinedBanners();
      return result;
    };
  }

  loadNewArrivals(true);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') loadNewArrivals(false);
  });
  // Если баннеры уже успели загрузиться до этого блока — обновляем общую ленту.
  renderCombinedBanners();
})();
</script>
<!-- ===== конец блока «Новинки» ===== -->
<!-- ===== DollieLand: галерея без мерцания, свайп фото в карточках ===== -->
<style id="dl-gallery-v2-css">
  .cat-slide { position: relative; background: var(--pink-soft); }
  .cat-slide img {
    position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block;
    opacity: 0; transition: opacity .22s ease; -webkit-user-drag: none; user-select: none;
  }
  .cat-slide img.ld { opacity: 1; }
  .cat-gallery.card .cat-counter { display: none; }
  .cat-gallery.card .cat-dots { bottom: 6px; }
  .cat-gallery.card .cat-dot { width: 5px; height: 5px; }
  .cat-gallery.card .cat-dot.active { width: 11px; border-radius: 3px; }
  .cat-gallery-track { overscroll-behavior-x: contain; }
</style>
<script id="dl-gallery-v2-js">
(function () {
  const fnOf = u => {
    const s = String(u || '').split('?')[0].split('#')[0];
    try { return decodeURIComponent(s.substring(s.lastIndexOf('/') + 1)); } catch (_) { return s.substring(s.lastIndexOf('/') + 1); }
  };
  const isChart = f => /^size_chart_/.test(f);
  const thumb = f => `${API_BASE}/api/catalog_thumb/${encodeURIComponent(f)}`;
  const big   = f => `${API_BASE}/img/800/catalog/${encodeURIComponent(f)}`;
  const orig  = f => `${API_BASE}/static/catalog/${encodeURIComponent(f)}`;

  /* Список файлов товара независимо от того, какими адресами он пришёл */
  function files(p, mode) {
    const seen = new Set(), out = [];
    catalogImages(p).forEach(u => { const f = fnOf(u); if (f && !seen.has(f)) { seen.add(f); out.push(f); } });
    if (mode === 'card') { const c = out.filter(f => !isChart(f)); return c.length ? c : out; }
    return out;
  }

  function slideHTML(f, i, mode, pid) {
    const click = mode === 'card' ? `openCatalogProduct('${pid}')` : `openCatalogLightbox('${pid}', ${i})`;
    const fe = escapeAttr(f);
    let imgs;
    if (mode === 'card') {
      imgs = i === 0
        ? `<img src="${escapeAttr(thumb(f))}" data-fn="${fe}" alt="" loading="lazy" decoding="async" draggable="false">`
        : `<img data-src="${escapeAttr(thumb(f))}" data-fn="${fe}" alt="" decoding="async" draggable="false">`;
    } else {
      imgs = (i === 0
        ? `<img class="lo" src="${escapeAttr(thumb(f))}" data-fn="${fe}" alt="" decoding="async" draggable="false">`
        : `<img class="lo" data-src="${escapeAttr(thumb(f))}" data-fn="${fe}" alt="" decoding="async" draggable="false">`)
        + `<img class="hi" data-src="${escapeAttr(big(f))}" data-fn="${fe}" alt="" decoding="async" draggable="false">`;
    }
    return `<button type="button" class="cat-slide" onclick="${click}" aria-label="Фото ${i + 1}">${imgs}</button>`;
  }
  function chromeHTML(n, mode, idx) {
    if (n < 2) return '';
    const dots = `<div class="cat-dots">${Array.from({ length: n }, (_, i) => `<span class="cat-dot ${i === (idx || 0) ? 'active' : ''}"></span>`).join('')}</div>`;
    return mode === 'card' ? dots : `<div class="cat-counter">${(idx || 0) + 1}/${n}</div>` + dots;
  }

  window.catalogGalleryHTML = function (p, mode) {
    const fns = files(p, mode);
    if (!fns.length) {
      return `<div class="cat-gallery ${mode}"><div class="cat-gallery-empty"><svg class="icon"><use href="#icon-shop"/></svg></div></div>`;
    }
    const pid = escapeAttr(String(p.id));
    return `<div class="cat-gallery ${mode}" data-count="${fns.length}">
      <div class="cat-gallery-track">${fns.map((f, i) => slideHTML(f, i, mode, pid)).join('')}</div>
      ${chromeHTML(fns.length, mode, 0)}
    </div>`;
  };

  /* ---------- Ленивая подгрузка слайдов ---------- */
  const loadImg = im => { if (im && im.dataset.src) { im.src = im.dataset.src; delete im.dataset.src; } };
  const loadSlide = (track, i) => { const s = track.children[i]; if (s) s.querySelectorAll('img[data-src]').forEach(loadImg); };
  const markDone = im => { if (im.complete && im.naturalWidth) im.classList.add('ld'); };

  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver(entries => entries.forEach(e => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        const t = e.target.querySelector('.cat-gallery-track');
        if (t) loadSlide(t, 1);
      }), { rootMargin: '400px' })
    : null;

  function initGallery(g) {
    if (g.__dlInit) return;
    const t = g.querySelector('.cat-gallery-track');
    if (!t) return;
    g.__dlInit = true;
    g.querySelectorAll('img[src]').forEach(markDone);
    if (g.classList.contains('detail')) { loadSlide(t, 0); loadSlide(t, 1); }
    else if (io) io.observe(g);
    else loadSlide(t, 1);
  }
  function scan(node) {
    if (!node || node.nodeType !== 1) return;
    if (node.classList && node.classList.contains('cat-gallery')) initGallery(node);
    if (node.querySelectorAll) node.querySelectorAll('.cat-gallery').forEach(initGallery);
  }
  function detachGallery(g) {
    if (g.isConnected) return;
    io?.unobserve(g);
    delete g.__dlInit;
  }
  new MutationObserver(records => {
    for (const record of records) {
      for (const node of record.removedNodes) {
        if (node.nodeType !== 1 || node.isConnected) continue;
        if (node.matches('.cat-gallery')) detachGallery(node);
        node.querySelectorAll('.cat-gallery').forEach(detachGallery);
      }
      record.addedNodes.forEach(node => { if (node.isConnected) scan(node); });
    }
  }).observe(document.body, { childList: true, subtree: true });
  scan(document.body);

  /* Листает пользователь — подгружаем следующие фото заранее */
  document.addEventListener('scroll', e => {
    const t = e.target;
    if (!t || !t.classList || !t.classList.contains('cat-gallery-track')) return;
    const i = Math.round(t.scrollLeft / Math.max(1, t.clientWidth));
    loadSlide(t, i); loadSlide(t, i + 1); loadSlide(t, i + 2);
  }, true);
  const touch = e => {
    const t = e.target.closest && e.target.closest('.cat-gallery-track');
    if (t) { loadSlide(t, 1); loadSlide(t, 2); }
  };
  document.addEventListener('touchstart', touch, { passive: true, capture: true });
  document.addEventListener('pointerdown', touch, { passive: true, capture: true });

  /* Плавное проявление и запасной вариант при ошибке */
  document.addEventListener('load', e => {
    const im = e.target;
    if (im && im.tagName === 'IMG' && im.closest && im.closest('.cat-slide')) im.classList.add('ld');
  }, true);
  document.addEventListener('error', e => {
    const im = e.target;
    if (!im || im.tagName !== 'IMG' || !im.closest || !im.closest('.cat-slide')) return;
    if (im.classList.contains('hi')) { im.remove(); return; }       // останется превью
    const f = im.dataset.fn;
    if (f && !im.dataset.fb) { im.dataset.fb = '1'; im.src = orig(f); }
  }, true);

  /* ---------- «Подробнее»: свежие данные не пересоздают галерею ---------- */
  window.catalogDetailSig = function (p) {
    const c = { ...p };
    ['images', 'image_url', 'image_count', 'thumbnail', 'thumbnail_url', 'photos'].forEach(k => delete c[k]);
    return JSON.stringify(c);
  };
  window.upgradeCatalogGallery = function (content, product) {
    const g = content.querySelector('.cat-gallery.detail');
    const t = g && g.querySelector('.cat-gallery-track');
    if (!g || !t) return false;
    const fns = files(product, 'detail');
    if (!fns.length) return false;
    const slides = Array.from(t.children);
    const filename = slide => slide?.querySelector('[data-fn]')?.dataset.fn;
    const old = new Map(slides.map(slide => [filename(slide), slide]));
    const before = Math.round(t.scrollLeft / Math.max(1, t.clientWidth));
    const current = fns.indexOf(filename(slides[before]));
    const idx = current >= 0 ? current : Math.min(fns.length - 1, Math.max(0, before));
    const pid = escapeAttr(String(product.id));
    fns.forEach((file, i) => {
      let slide = old.get(file);
      if (slide) {
        old.delete(file);
        if (t.children[i] !== slide) t.insertBefore(slide, t.children[i] || null);
        slide.setAttribute('aria-label', 'Фото ' + (i + 1));
        slide.removeAttribute('onclick');
        slide.onclick = () => openCatalogLightbox(String(product.id), i);
      } else {
        const template = document.createElement('template');
        template.innerHTML = slideHTML(file, i, 'detail', pid);
        t.insertBefore(template.content, t.children[i] || null);
      }
    });
    old.forEach(slide => slide.remove());
    g.dataset.count = fns.length;
    g.querySelector('.cat-counter')?.remove();
    g.querySelector('.cat-dots')?.remove();
    g.insertAdjacentHTML('beforeend', chromeHTML(fns.length, 'detail', idx));
    loadSlide(t, idx); loadSlide(t, idx + 1);
    t.scrollLeft = idx * t.clientWidth;
    return true;
  };

  /* Полноэкранный просмотр — оригиналы фото */
  window.catalogLightboxPhotos = function () {
    const p = catalogCache.find(x => String(x.id) === String(catalogLightboxProductId));
    return p ? files(p, 'detail').map(f => ({ url: orig(f), review: null })) : [];
  };

  if (typeof catalogLoadedOnce !== 'undefined' && catalogLoadedOnce) renderCatalog();
})();
</script>
<!-- ===== конец блока галереи ===== -->
<!-- ===== DollieLand: каталог без мерцания (диф-обновление вместо перерисовки) ===== -->
<style id="dl-flicker-fix-css">
  .cat-slide img { opacity: 1 !important; transition: none !important; }
  .cat-slide img.hi { opacity: 0 !important; transition: opacity .25s ease !important; }
  .cat-slide img.hi.ld { opacity: 1 !important; }
</style>
<script id="dl-flicker-fix-js">
(function () {
  function hash(s) { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }

  /* Карточка получает ключ (id товара) и подпись содержимого; первое фото грузится сразу */
  const prevCard = window.catalogCardHTML;
  window.catalogCardHTML = function (p) {
    const html = prevCard.apply(this, arguments);
    return html.replace('<article ', `<article data-pid="${escapeAttr(String(p.id))}" data-sig="${hash(html)}" `);
  };

  /* Сравнение данных товара: с фото / без фото */
  window.catalogDetailSig = function (p, withImages) {
    if (withImages) return JSON.stringify(p);
    const c = { ...p };
    ['images', 'image_url', 'image_count', 'thumbnail', 'thumbnail_url', 'photos'].forEach(k => delete c[k]);
    return JSON.stringify(c);
  };

  /* Любая запись в #catalog-list обновляет только изменившиеся карточки */
  const list = document.getElementById('catalog-list');
  if (!list) return;
  const desc = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');

  function reconcile(html) {
    if (html.indexOf('catalog-grid') < 0) return false;
    const grid = Array.from(list.children).find(c => c.classList.contains('catalog-grid'));
    if (!grid) return false;
    const tpl = document.createElement('template');
    tpl.innerHTML = html;
    const newKids = Array.from(tpl.content.children);
    const ngrid = newKids.find(c => c.classList.contains('catalog-grid'));
    if (!ngrid) return false;

    const old = new Map();
    Array.from(grid.children).forEach(a => old.set(a.dataset.pid, a));
    const newSig = new Map();
    Array.from(ngrid.children).forEach(a => newSig.set(a.dataset.pid, a.dataset.sig));

    const used = new Set();
    let cursor = grid.firstElementChild;
    Array.from(ngrid.children).forEach(na => {
      const pid = na.dataset.pid;
      // пропускаем старые карточки, которые будут удалены или заменены
      while (cursor && newSig.get(cursor.dataset.pid) !== cursor.dataset.sig) cursor = cursor.nextElementSibling;
      const ex = old.get(pid);
      if (ex && ex.dataset.sig === na.dataset.sig && !used.has(pid)) {
        used.add(pid);
        if (ex === cursor) cursor = cursor.nextElementSibling;
        else grid.insertBefore(ex, cursor);
      } else {
        grid.insertBefore(na, cursor);
      }
    });
    old.forEach((el, pid) => { if (!used.has(pid)) el.remove(); });

    // всё, что вне сетки (плашка поиска по фото, кнопка «Показать ещё»), заменяем как обычно
    Array.from(list.children).forEach(c => { if (c !== grid) c.remove(); });
    let beforeGrid = true;
    newKids.forEach(c => {
      if (c === ngrid) { beforeGrid = false; return; }
      if (beforeGrid) list.insertBefore(c, grid); else list.appendChild(c);
    });
    return true;
  }

  Object.defineProperty(list, 'innerHTML', {
    configurable: true,
    get() { return desc.get.call(this); },
    set(v) {
      try { if (typeof v === 'string' && reconcile(v)) return; }
      catch (e) { console.error('DollieLand: reconcile —', e); }
      desc.set.call(this, v);
    },
  });

  // Перерисуем уже готовый каталог один раз новым способом
  if (typeof catalogLoadedOnce !== 'undefined' && catalogLoadedOnce) renderCatalog();
})();
</script>
<!-- ===== конец блока «без мерцания» ===== -->

<!-- ===== DollieLand: локальный кеш Dollies ===== -->
<script id="dl-loyalty-instant-js">
(function () {
  if (!userId) return;
  const KEY = 'dl_loyalty_v1_' + userId;

  /* 1. Сразу показываем сохранённые данные */
  try {
    const st = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (st && typeof st.balance === 'number') {
      loyaltyBalance = st.balance;
      loyaltyRewards = st.rewards || loyaltyRewards;
      firstOrderCompleted = !!st.first;
      updateLoyaltyBalanceUI();
      if (loyaltyRewards) renderDollieRewards();
    }
  } catch (_) {}

  // Данные с сервера запрашивает loadAppData после проверки условий.
  /* 2. Баланс изменился в другом месте (заказ, Фортуна, заявка) — запоминаем и это */
  const origUpdate = window.updateLoyaltyBalanceUI;
  window.updateLoyaltyBalanceUI = function () {
    const r = origUpdate.apply(this, arguments);
    if (typeof loyaltyBalance === 'number') {
      try {
        const st = JSON.parse(localStorage.getItem(KEY) || '{}');
        st.balance = loyaltyBalance;
        st.rewards = loyaltyRewards || null;
        st.first = !!firstOrderCompleted;
        localStorage.setItem(KEY, JSON.stringify(st));
      } catch (_) {}
    }
    return r;
  };
})();
</script>
<!-- ===== конец блока «мгновенные Dollies» ===== -->

<!-- ===== DollieLand: отзывы без мерцания + плавный свайп фото ===== -->
<style id="dl-reviews-smooth-css">
  #tab-reviews.active > * { animation: none; }
  .review-photos, .reviews-photos-grid, .my-review-photos {
    touch-action: pan-x pan-y !important;
    scroll-snap-type: x proximity !important;
    overscroll-behavior-x: contain;
    -webkit-overflow-scrolling: touch;
  }
  .review-photo-thumb, .reviews-photo-cell { contain: paint; background: var(--pink-soft); }
  .review-photo-thumb img, .reviews-photo-cell img { backface-visibility: hidden; transform: translateZ(0); }

  .photo-lightbox-track { will-change: transform; }
  .photo-lightbox-slide { contain: paint; backface-visibility: hidden; }
  .photo-lightbox-slide img { transform: translateZ(0); }
</style>
<script id="dl-reviews-smooth-js">
(function () {
  /* ---------- 1. Лёгкие превью сразу, без подмены после показа ---------- */
  function thumbify(html) {
    const th = window.dlThumbUrl;
    return String(html).replace(/<img src="([^"]+)"([^>]*)>/g, (m, src, rest) => {
      const t = typeof th === 'function' ? th(src, 320) : null;
      if (!t || t === src) return m;
      rest = rest.replace(/\s*loading="eager"/, '').replace(/\s*fetchpriority="high"/, '');
      return `<img src="${t}" data-dl-orig="${src}" loading="lazy" decoding="async"${rest}>`;
    });
  }
  ['reviewPhotoGridHTML', 'renderAllPhotosGallery'].forEach(name => {
    const orig = window[name];
    if (typeof orig === 'function') window[name] = function () { return thumbify(orig.apply(this, arguments)); };
  });

  /* ---------- 2. Диф-обновление: меняются только изменившиеся блоки ---------- */
  function hash(s) { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  const box = document.getElementById('reviews-content');
  if (box) {
    const desc = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');
    Object.defineProperty(box, 'innerHTML', {
      configurable: true,
      get() { return desc.get.call(this); },
      set(v) {
        try {
          if (typeof v === 'string' && v.trim()) {
            const tpl = document.createElement('template');
            tpl.innerHTML = v;
            const fresh = Array.from(tpl.content.children);
            if (fresh.length) {
              const pool = new Map();
              Array.from(box.children).forEach(el => {
                const s = el.dataset.sig;
                if (!s) return;
                (pool.get(s) || pool.set(s, []).get(s)).push(el);
              });
              const final = fresh.map(n => {
                const s = hash(n.outerHTML);
                const reuse = pool.get(s) && pool.get(s).shift();
                if (reuse) return reuse;
                n.dataset.sig = s;
                return n;
              });
              const keep = new Set(final);
              Array.from(box.children).forEach(el => { if (!keep.has(el)) el.remove(); });
              final.forEach((el, i) => {
                const ref = box.children[i];
                if (ref !== el) box.insertBefore(el, ref || null);
              });
              return;
            }
          }
        } catch (e) { console.error('DollieLand: reviews diff —', e); }
        desc.set.call(this, v);
      },
    });
  }

  /* ---------- 3. Отзывы с прошлого раза — сразу на экране ---------- */
  const KEY = 'dl_reviews_v1_' + userId;
  try {
    const st = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (st && Array.isArray(st.list) && st.list.length && st.sort === reviewSort && !reviewsLoadedOnce) {
      reviewListCache = st.list;
      reviewsLoadedSort = st.sort;
      myReviewsCache = st.mine || [];
      reviewableOrdersCache = st.el || [];
      lastReviewsStats = st.stats || { total_reviews: st.list.length };
      lastReviewsHasMore = !!st.more;
      reviewsLoadedOnce = true;
      renderReviewsPage({ stats: lastReviewsStats, has_more: lastReviewsHasMore });
      updateMyReviewsBadge();
    }
  } catch (_) {}

  const origLoad = window.loadReviews;
  window.loadReviews = async function () {
    const request = origLoad.apply(this, arguments);
    const revision = reviewsRevision;
    const r = await request;
    if (reviewsLoadInflight || revision !== reviewsRevision || reviewsLoadedSort !== reviewSort) return r;
    try {
      if (reviewsLoadedOnce && !reviewListCache.length) localStorage.removeItem(KEY);
      if (reviewsLoadedOnce && reviewListCache.length) {
        localStorage.setItem(KEY, JSON.stringify({
          list: reviewListCache.slice(0, 30), mine: myReviewsCache, el: reviewableOrdersCache,
          stats: lastReviewsStats, more: lastReviewsHasMore, sort: reviewSort,
        }));
      }
    } catch (_) {}
    return r;
  };

  /* Грузим отзывы заранее, пока пользователь на главной */
  let tries = 0;
  const wait = setInterval(() => {
    tries++;
    if (consentAccepted) { clearInterval(wait); setTimeout(() => window.loadReviews(false, { silentIfSame: true }), 5000); }
    else if (tries > 120) clearInterval(wait);
  }, 500);

  /* ---------- 4. Плавный свайп в полноэкранном просмотре ---------- */
  const oldVp = document.getElementById('photo-lightbox-viewport');
  if (oldVp) {
    const vp = oldVp.cloneNode(true);          // клон без старых обработчиков
    oldVp.replaceWith(vp);
    const track = () => document.getElementById('photo-lightbox-track');
    let sx = 0, sy = 0, st = 0, dx = 0, w = 0, axis = null, down = false, raf = 0;

    const paint = px => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => { const t = track(); if (t) t.style.transform = `translate3d(${px}px,0,0)`; });
    };
    const settle = i => {
      const last = lightboxState.photos.length - 1;
      i = Math.max(0, Math.min(last, i));
      const changed = i !== lightboxState.index;
      lightboxState.index = i;
      const t = track();
      t.style.transition = 'transform .32s cubic-bezier(.22,1,.36,1)';
      paint(-i * vp.clientWidth);
      const c = document.getElementById('photo-lightbox-counter');
      if (c) c.textContent = `${i + 1}/${lightboxState.photos.length}`;
      if (changed) { updateLightboxBottom(); hapticSelection(); preload(i); }
    };
    function preload(i) {
      [i - 1, i + 1, i + 2].forEach(k => { const p = lightboxState.photos[k]; if (p) { const im = new Image(); im.decoding = 'async'; im.src = p.url; } });
    }

    vp.addEventListener('pointerdown', e => {
      if (!lightboxState.photos.length || (e.pointerType === 'mouse' && e.button !== 0)) return;
      down = true; axis = null; dx = 0; sx = e.clientX; sy = e.clientY; st = Date.now(); w = vp.clientWidth;
      const t = track(); if (t) t.style.transition = 'none';
      try { vp.setPointerCapture(e.pointerId); } catch (_) {}
    });
    vp.addEventListener('pointermove', e => {
      if (!down) return;
      dx = e.clientX - sx;
      const dy = e.clientY - sy;
      if (!axis && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      if (axis !== 'x') return;
      const i = lightboxState.index, last = lightboxState.photos.length - 1;
      const eff = ((i === 0 && dx > 0) || (i === last && dx < 0)) ? dx * 0.3 : dx;   // «резинка» на краях
      paint(-i * w + eff);
    });
    const end = cancelled => {
      if (!down) return;
      down = false;
      if (axis !== 'x') { const t = track(); if (t) t.style.transition = ''; return; }
      const v = cancelled ? 0 : dx / Math.max(1, Date.now() - st);
      const d = cancelled ? 0 : dx;
      let i = lightboxState.index;
      if ((d < -w * 0.18 || v < -0.45)) i++;
      else if ((d > w * 0.18 || v > 0.45)) i--;
      settle(i);
    };
    vp.addEventListener('pointerup', () => end(false));
    vp.addEventListener('pointercancel', () => end(true));
    window.addEventListener('resize', () => {
      if (!lightboxOpen) return;
      const t = track(); if (!t) return;
      t.style.transition = 'none';
      t.style.transform = `translate3d(${-lightboxState.index * vp.clientWidth}px,0,0)`;
    });

    /* Соседние фото подгружаем сразу при открытии */
    const origOpen = window.openPhotoLightbox;
    window.openPhotoLightbox = function () {
      const r = origOpen.apply(this, arguments);
      preload(lightboxState.index);
      return r;
    };
  }
})();
</script>
<!-- ===== конец блока «отзывы без мерцания» ===== -->

<!-- ===== DollieLand: исправление отзывов и нативный свайп фото ===== -->
<style id="dl-reviews-fix-css">
  /* 1. Вкладка отзывов остаётся в разметке (без display:none): фото не декодируются заново */
  #tab-reviews:not(.active){
    display:block!important; position:absolute; top:0; left:0; right:0;
    height:0; padding:0; overflow:hidden; visibility:hidden; pointer-events:none;
  }
  #tab-reviews.active > * { animation:none; }

  /* 2. Лента фото в отзыве: обычная нативная прокрутка с инерцией, без "залипания" */
  .review-photos, .reviews-photos-grid, .my-review-photos{
    scroll-snap-type:none!important;
    touch-action:pan-x pan-y!important;
    overscroll-behavior-x:contain;
    -webkit-overflow-scrolling:touch;
    gap:8px;
  }
  .review-photo-thumb, .reviews-photo-cell{ scroll-snap-align:none; }

  /* 3. Полноэкранный просмотр: нативный scroll-snap вместо ручного перетаскивания */
  .photo-lightbox-track{
    position:absolute; inset:0; display:flex; align-items:center;
    overflow-x:auto; overflow-y:hidden;
    scroll-snap-type:x mandatory; -webkit-overflow-scrolling:touch;
    overscroll-behavior:contain; touch-action:pan-x;
    scrollbar-width:none;
    transform:none!important; transition:none!important; will-change:scroll-position;
  }
  .photo-lightbox-track::-webkit-scrollbar{ display:none; }
  .photo-lightbox-slide{ flex:0 0 100%; height:100%; scroll-snap-align:center; scroll-snap-stop:always; }
</style>
<script id="dl-reviews-fix-js">
(function () {
  /* --- 1. Без мерцания: фото грузятся сразу и декодируются синхронно --- */
  ['reviewPhotoGridHTML', 'renderAllPhotosGallery'].forEach(name => {
    const orig = window[name];
    if (typeof orig !== 'function') return;
    window[name] = function () {
      return orig.apply(this, arguments)
        .replace(/ loading="lazy"/g, ' loading="eager"')
        .replace(/ decoding="async"/g, ' decoding="sync"');
    };
  });

  /* --- 2. «Показать ещё»: защита от двойного нажатия и от дублей --- */
  let moreInflight = false;
  window.loadMoreReviews = async function () {
    if (moreInflight || reviewsLoadInflight) return;
    if (reviewsLoadedSort !== reviewSort) return loadReviews(true);
    const revision = reviewsRevision;
    moreInflight = true;
    const btn = document.querySelector('#reviews-content button[onclick="loadMoreReviews()"]');
    if (btn) { btn.disabled = true; btn.textContent = 'Загружаем…'; }
    try {
      const offset = reviewListCache.length;
      const data = await apiFetch('/api/reviews', { sort: reviewSort, limit: 30, offset }, { timeoutMs: 10000, retries: 1 });
      if (revision !== reviewsRevision) return;
      if (!data?.ok || !Array.isArray(data.reviews)) throw new Error('reviews');
      const seen = new Set(reviewListCache.map(r => String(r.id)));
      const fresh = (data.reviews || []).map(normalizeReview).filter(r => !seen.has(String(r.id)));
      reviewListCache = reviewListCache.concat(fresh);
      lastReviewsHasMore = !!data.has_more;
      // fingerprint не сбрасываем — иначе при следующем заходе список откатится к первым 30
      renderReviewsPage({ stats: data.stats || lastReviewsStats, has_more: data.has_more });
    } catch (_) {
      if (revision === reviewsRevision) showToast('Не удалось загрузить ещё отзывы');
      if (btn) { btn.disabled = false; btn.textContent = 'Показать ещё'; }
    } finally {
      moreInflight = false;
      if (btn?.isConnected) { btn.disabled = false; btn.textContent = 'Показать ещё'; }
    }
  };

  /* --- 3. Плавный просмотр фото: нативный scroll-snap --- */
  const oldVp = document.getElementById('photo-lightbox-viewport');
  if (!oldVp) return;
  const vp = oldVp.cloneNode(true);          // клон убирает все прежние обработчики свайпа
  oldVp.replaceWith(vp);
  const track = () => document.getElementById('photo-lightbox-track');

  function preload(i) {
    [i - 1, i + 1, i + 2].forEach(k => {
      const p = lightboxState.photos[k];
      if (p) { const im = new Image(); im.decoding = 'async'; im.src = p.url; }
    });
  }

  // при открытии / перерисовке просто ставим scrollLeft на нужное фото
  const origRender = window.renderLightbox;
  window.renderLightbox = function () {
    origRender.apply(this, arguments);
    const t = track(); if (!t) return;
    t.style.scrollSnapType = 'none';
    t.scrollLeft = lightboxState.index * t.clientWidth;
    requestAnimationFrame(() => { t.style.scrollSnapType = ''; });
    preload(lightboxState.index);
  };

  // счётчик и подпись обновляем по ходу прокрутки (не чаще кадра)
  let raf = 0;
  const initialTrack = track();
  if (initialTrack) initialTrack.addEventListener('scroll', () => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      const t = track(); if (!t || !lightboxState.photos.length) return;
      const i = Math.max(0, Math.min(lightboxState.photos.length - 1, Math.round(t.scrollLeft / Math.max(1, t.clientWidth))));
      if (i === lightboxState.index) return;
      lightboxState.index = i;
      const c = document.getElementById('photo-lightbox-counter');
      if (c) c.textContent = `${i + 1}/${lightboxState.photos.length}`;
      updateLightboxBottom();
      hapticSelection();
      preload(i);
    });
  }, { passive: true });
})();
</script>
<!-- ===== конец блока исправления отзывов ===== -->


<!-- ===== DollieLand: фиксация лент фотографий отзывов ===== -->
<style id="dl-reviews-fix2-css">
  /* Ленты фото: фиксированные ячейки + жёсткая привязка, лента не уезжает вбок/вверх */
  .review-photos, .reviews-photos-grid, .my-review-photos{
    scroll-snap-type:x mandatory!important;
    scroll-padding-left:0;
    overflow-x:auto!important; overflow-y:hidden!important;
    overscroll-behavior-x:contain;
    -webkit-overflow-scrolling:touch;
    touch-action:pan-x pan-y!important;
    contain:layout paint;
  }
  .review-photo-thumb, .reviews-photo-cell{
    flex:0 0 auto!important;
    scroll-snap-align:start!important;
    scroll-snap-stop:always;
    contain:strict;
  }
  .reviews-photo-cell{ width:88px!important; height:88px!important; }
  .review-photo-thumb{ width:96px!important; height:96px!important; }
  .review-photo-thumb img, .reviews-photo-cell img{
    position:absolute; inset:0; width:100%; height:100%;
    object-fit:cover; display:block; transform:none; backface-visibility:visible;
  }

  /* Просмотр на весь экран: всегда ровно по центру одного фото */
  .photo-lightbox-track{ scroll-snap-type:x mandatory!important; }
  .photo-lightbox-slide{ scroll-snap-align:center!important; scroll-snap-stop:always!important; }
</style>
<script id="dl-reviews-fix2-js">
(function () {
  const box = document.getElementById('reviews-content');

  /* --- 1. Запоминаем позицию каждой ленты и возвращаем её после перерисовки --- */
  const keyOf = el => {
    if (el.classList.contains('reviews-photos-grid')) return 'all';
    const card = el.closest('[data-review-id]');
    return card ? 'r' + card.dataset.reviewId : null;
  };
  const saved = new Map();

  document.addEventListener('scroll', e => {
    const el = e.target;
    if (!el || !el.classList || !box || !box.contains(el)) return;
    if (!el.matches('.review-photos, .reviews-photos-grid')) return;
    const k = keyOf(el);
    if (k) {
      saved.set(k, el.scrollLeft);
      if (saved.size > 150) saved.delete(saved.keys().next().value);
    }
  }, true);

  function restore(root) {
    root.querySelectorAll('.review-photos, .reviews-photos-grid').forEach(el => {
      const k = keyOf(el);
      const x = k && saved.get(k);
      if (x && Math.abs(el.scrollLeft - x) > 1) {
        el.style.scrollSnapType = 'none';
        el.scrollLeft = x;
        requestAnimationFrame(() => { el.style.scrollSnapType = ''; });
      }
    });
  }
  if (box) {
    new MutationObserver(() => restore(box)).observe(box, { childList: true, subtree: true });
    // и при возврате на вкладку
    document.addEventListener('click', e => {
      if (e.target.closest && e.target.closest('[data-tab="reviews"]')) setTimeout(() => restore(box), 0);
    }, true);
  }

  /* --- 2. Доводка: если лента или просмотр остановились между фото — выравниваем --- */
  function settle(el, itemSel) {
    let t = 0;
    el.addEventListener('scroll', () => {
      clearTimeout(t);
      t = setTimeout(() => {
        const items = el.querySelectorAll(itemSel);
        if (!items.length) return;
        const left = el.getBoundingClientRect().left;
        let best = null, bd = Infinity;
        items.forEach(it => {
          const d = it.getBoundingClientRect().left - left;
          if (Math.abs(d) < Math.abs(bd)) { bd = d; best = it; }
        });
        if (best && Math.abs(bd) > 2) el.scrollBy({ left: bd, behavior: 'smooth' });
      }, 140);
    }, { passive: true });
  }

  // полноэкранный просмотр
  const track = document.getElementById('photo-lightbox-track');
  if (track) settle(track, '.photo-lightbox-slide');

  // ленты в отзывах (подключаем к новым по мере появления)
  const bound = new WeakSet();
  const strips = '.review-photos, .reviews-photos-grid, .my-review-photos';
  function bindStrip(el) {
    if (bound.has(el)) return;
    bound.add(el);
    settle(el, '.review-photo-thumb, .reviews-photo-cell, img');
  }
  function bindStrips(root) {
    if (root.matches?.(strips)) bindStrip(root);
    root.querySelectorAll(strips).forEach(bindStrip);
  }
  new MutationObserver(records => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (node.nodeType === 1 && node.isConnected) bindStrips(node);
      }
    }
  }).observe(document.body, { childList: true, subtree: true });
  bindStrips(document);
})();
</script>
<!-- ===== конец блока фиксации лент фотографий ===== -->

<script id="dl-fortune-fix-js">
(function () {
  const MAX_V = 0.9;     // град/мс на полной скорости (~2,5 оборота в секунду)
  const RAMP = 700;      // мс плавного разгона
  const norm = a => ((a % 360) + 360) % 360;

  /* Если ответ не дошёл (таймаут/обрыв), но сервер мог успеть выдать приз — проверяем статус */
  async function recoverSpin(attemptsBefore) {
    for (let i = 0; i < 4; i++) {
      await fortuneSleep(1200);
      try {
        const d = await apiFetch('/api/fortune/status', {}, { timeoutMs: 8000, retries: 0 });
        if (d?.ok && d.last_reward && Number(d.available_attempts || 0) < attemptsBefore) {
          return {
            ok: true, recovered: true, reward: d.last_reward,
            available_attempts: d.available_attempts, bonus_attempts: d.bonus_attempts,
            bonus_spins: d.bonus_spins, next_spin_at: d.next_spin_at, server_time: d.server_time,
          };
        }
      } catch (_) {}
    }
    return null;
  }

  window.spinFortune = async function () {
    if (fortuneSpinInFlight || !fortuneStatus?.available) return;
    fortuneSpinInFlight = true;

    const btn = document.getElementById('fortune-spin-btn');
    const center = document.getElementById('fw-center');
    const wrap = document.getElementById('fortune-wheel-wrap');
    const el = document.getElementById('fortune-wheel');
    const attemptsBefore = Number(fortuneStatus.available_attempts || 1);
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (btn) { btn.disabled = true; btn.innerHTML = '<svg class="icon"><use href="#icon-fortune"/></svg> Крутим…'; }
    if (center) center.disabled = true;
    wrap?.classList.add('spinning');
    hapticImpact('medium');

    /* ---- единая анимация: разгон → вращение → торможение с той же скорости ---- */
    let angle = norm(fortuneWheelRotation), v = 0, prev = performance.now();
    let landing = null, raf = 0, finish;
    const finished = new Promise(r => { finish = r; });
    const paint = () => { if (el) { el.style.transition = 'none'; el.style.transform = `rotate(${angle}deg)`; } };

    const frame = now => {
      const dt = Math.min(50, Math.max(0, now - prev)); prev = now;
      if (!landing) {
        v = Math.min(MAX_V, v + MAX_V * dt / RAMP);
        angle += v * dt;
      } else {
        const k = Math.min(1, Math.max(0, (now - landing.t0) / landing.T));
        angle = landing.from + landing.D * (1 - Math.pow(1 - k, 3));
        if (k >= 1) { paint(); finish(); return; }
      }
      paint();
      raf = requestAnimationFrame(frame);
    };

    async function land(targetMod) {
      if (reduced) {
        angle += 720 + norm(targetMod - angle);
        if (el) { el.style.transition = 'transform .3s ease'; el.style.transform = `rotate(${angle}deg)`; }
        await fortuneSleep(350);
        return;
      }
      let n = 0;
      while (v < MAX_V * 0.98 && n++ < 40) await fortuneSleep(30);   // дожидаемся полного разгона
      const base = Math.max(900, Math.max(v, 0.2) * 3800 / 3);
      const D = base + norm(targetMod - (angle + base));              // ровно до нужного сектора
      landing = { from: angle, D, T: Math.min(3 * D / Math.max(v, 0.2), 6000), t0: performance.now() };
      await finished;
    }

    if (!reduced) raf = requestAnimationFrame(frame);

    /* ---- запрос: результат определяет только сервер ---- */
    let res;
    try { res = await apiPost('/api/fortune/spin', {}, 30000); }
    catch (_) { res = { ok: false, error: 'network' }; }
    if (!res?.ok && res?.error === 'network') res = (await recoverSpin(attemptsBefore)) || res;

    if (!res?.ok || !res.reward) {
      await land(norm(angle + 90));
      cancelAnimationFrame(raf);
      fortuneWheelRotation = norm(angle); angle = fortuneWheelRotation; paint();
      wrap?.classList.remove('spinning');
      hapticNotification('error');
      showToast(res?.error === 'network' ? 'Нет соединения. Проверьте баланс и попробуйте ещё раз'
                                         : (FORTUNE_ERRORS[res?.error] || FORTUNE_ERRORS.internal_error));
      fortuneSpinInFlight = false;
      await loadFortuneStatus();
      loadLoyalty();
      if (fortuneStatus?.available) renderFortune();
      return;
    }
    if (res.server_time) syncFortuneClock(res.server_time);

    const key = fortuneRewardKey(res.reward);
    const idx = Math.max(0, FORTUNE_WHEEL_ORDER.indexOf(key));
    const target = norm(360 - (idx * FORTUNE_SEG + FORTUNE_SEG / 2) + (Math.random() - 0.5) * FORTUNE_SEG * 0.5);
    await land(target);
    cancelAnimationFrame(raf);
    fortuneWheelRotation = norm(angle); angle = fortuneWheelRotation; paint();
    wrap?.classList.remove('spinning');
    await fortuneSleep(250);

    fortuneStatus = { ...fortuneStatus,
      available: Number(res.available_attempts ?? res.bonus_attempts ?? 0) > 0,
      available_attempts: Number(res.available_attempts ?? res.bonus_attempts ?? 0),
      bonus_spins: Number(res.bonus_spins ?? res.bonus_attempts ?? 0),
      next_spin_at: res.next_spin_at, last_reward: res.reward };
    if (res.reward.type === 'dollies' && typeof res.balance === 'number') {
      loyaltyBalance = res.balance; updateLoyaltyBalanceUI();
    }
    fortuneSpinInFlight = false;
    renderFortune();
    renderFortuneEntry();
    openFortuneResult(res);
    hapticNotification('success');
    loadLoyalty();                     // реальный баланс с сервера
    loadNotifications(false);
    loadFortuneStatus({ silent: true });
    if (dollieHistoryLoadedOnce) loadLoyaltyHistory(true);
  };
})();
</script>


<style id="dl-catalog-ref-look">
  /* Заголовок */
  #tab-catalog .screen-header { margin-bottom: 14px; }
  #tab-catalog .screen-header h1 {
    font-family: 'Fraunces', Georgia, serif; font-style: normal; font-weight: 500;
    font-size: 34px; letter-spacing: -.4px; line-height: 1.05; color: var(--text);
  }
  html:not([data-theme="dark"]) #tab-catalog .screen-header h1 { color: #4A2233; }

  /* Кнопка обновления */
  #tab-catalog #catalog-refresh-btn {
    width: 44px; height: 44px; padding: 0; justify-content: center; border-radius: 50%;
    border: 1px solid var(--border); box-shadow: 0 6px 16px rgba(231,142,173,.12);
  }
  #tab-catalog #catalog-refresh-btn .icon { width: 19px; height: 19px; }

  /* Лишние тексты скрываем */
  #tab-catalog .catalog-intro,
  #tab-catalog .dl-catalog-search-hint { display: none; }

  /* Карточка «Поиск для меня» — компактная */
  #tab-catalog .catalog-search-entry {
    margin: 0 0 10px; border-radius: 20px; border-color: var(--border);
    background: linear-gradient(150deg, var(--surface-soft) 0%, var(--surface) 100%);
    box-shadow: 0 6px 18px rgba(231,142,173,.12);
  }
  #tab-catalog .catalog-search-entry .search-entry-top { min-height: 0; padding: 11px 12px 11px 12px; gap: 11px; }
  #tab-catalog .catalog-search-entry .search-entry-icon {
    position: relative; flex: 0 0 44px; width: 44px; height: 44px; border-radius: 14px;
    background: var(--pink-soft);
  }
  #tab-catalog .catalog-search-entry .search-entry-icon .icon { width: 22px; height: 22px; }
  #tab-catalog .catalog-search-entry .search-entry-icon::after {
    content: ''; position: absolute; top: -5px; right: -5px; width: 16px; height: 16px;
    background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 2C12.8 7.5 14.5 9.2 20 10C14.5 10.8 12.8 12.5 12 18C11.2 12.5 9.5 10.8 4 10C9.5 9.2 11.2 7.5 12 2Z' fill='none' stroke='%23E78EAD' stroke-width='1.8' stroke-linejoin='round'/%3E%3C/svg%3E") center/contain no-repeat;
  }
  #tab-catalog .catalog-search-entry .search-entry-title { font-size: 14.5px; font-weight: 800; }
  #tab-catalog .catalog-search-entry .search-entry-sub {
    font-size: 11.5px; margin-top: 2px; line-height: 1.35;
    display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
  }
  #tab-catalog .catalog-search-entry > .search-entry-top > .icon { width: 17px !important; height: 17px !important; }

  /* Строка поиска — под «Поиск для меня» */
  #tab-catalog .dl-catalog-search {
    min-height: 46px; padding: 0 6px 0 15px; gap: 10px; margin: 0 0 10px;
    border-radius: 999px; background: var(--surface); border: 1px solid var(--border);
    box-shadow: 0 6px 16px rgba(231,142,173,.10);
  }
  #tab-catalog .dl-catalog-search > svg { width: 18px; height: 18px; }
  #tab-catalog .dl-catalog-search input { font-size: 14px; padding: 10px 0; }
  #tab-catalog .dl-catalog-search-photo {
    width: 34px; height: 34px; flex-basis: 34px; border-radius: 50%;
    background: var(--pink-soft); color: var(--pink-accent);
  }
  #tab-catalog .dl-catalog-search-photo svg { width: 18px; height: 18px; }

  /* Категории — компактные */
  #tab-catalog .cat-chips-bar { margin: 0 -18px 4px; padding: 0 18px; }
  #tab-catalog .cat-chips { gap: 7px; padding: 2px 0 6px; }
  #tab-catalog .cat-chip {
    padding: 8px 14px; font-size: 13px; font-weight: 800; gap: 6px;
    box-shadow: 0 4px 12px rgba(231,142,173,.08);
  }
  #tab-catalog .cat-chip .n { font-size: 11.5px; font-weight: 600; }
  #tab-catalog .cat-chip.active {
    background: linear-gradient(135deg, #F192B3, #E5679A); border-color: transparent;
    box-shadow: 0 6px 16px rgba(229,103,154,.28);
  }
  #tab-catalog .cat-chips-bar.sub .cat-chip { padding: 6px 12px; font-size: 12px; }
</style>

<script id="dl-catalog-ref-order">
(function () {
  if (!document.getElementById('dl-fraunces-upright')) {
    const l = document.createElement('link');
    l.id = 'dl-fraunces-upright'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&display=swap';
    document.head.appendChild(l);
  }
  function fix() {
    const tab = document.getElementById('tab-catalog');
    if (!tab) return;
    const seq = [
      tab.querySelector('.screen-header'),
      tab.querySelector('.catalog-search-entry'),
      tab.querySelector('.dl-catalog-search-wrap'),
      document.getElementById('cat-chips-bar'),
      document.getElementById('cat-subchips-bar'),
    ].filter(Boolean);
    for (let i = 1; i < seq.length; i++) {
      if (seq[i - 1].nextElementSibling !== seq[i]) seq[i - 1].insertAdjacentElement('afterend', seq[i]);
    }
  }
  fix();
  const tab = document.getElementById('tab-catalog');
  if (tab) new MutationObserver(fix).observe(tab, { childList: true });
})();
</script>
<style id="dl-catalog-fix3">
  /* Поиск для меня: чуть больше, текст целиком */
  #tab-catalog .catalog-search-entry { border-radius: 22px; }
  #tab-catalog .catalog-search-entry .search-entry-top { padding: 15px 14px; gap: 13px; }
  #tab-catalog .catalog-search-entry .search-entry-icon {
    flex: 0 0 52px; width: 52px; height: 52px; border-radius: 16px;
  }
  #tab-catalog .catalog-search-entry .search-entry-icon .icon { width: 25px; height: 25px; }
  #tab-catalog .catalog-search-entry .search-entry-title { font-size: 15.5px; }
  #tab-catalog .catalog-search-entry .search-entry-sub {
    font-size: 12px; line-height: 1.4; margin-top: 3px;
    display: block; -webkit-line-clamp: unset; overflow: visible;
  }

  /* Поиск: placeholder не обрезается */
  #tab-catalog .dl-catalog-search input { font-size: 16px; text-overflow: clip; }
  #tab-catalog .dl-catalog-search input::placeholder { font-size: 13.5px; }

  /* Категории: убираем обрезанную тень */
  #tab-catalog .cat-chip,
  #tab-catalog .cat-chip.active { box-shadow: none; }
  #tab-catalog .cat-chips { padding: 2px 0 4px; }
</style>

<style id="dl-home-ref-css">
  .brand::after{content:"✦";font-size:.5em;margin-left:5px;vertical-align:super}
  .greeting h1{font-size:27px;font-weight:800;letter-spacing:-.4px}
  .greeting p{font-size:14.5px;margin-bottom:16px}
  .dollie-card.dl-club{position:relative;min-height:176px;padding:22px;border-radius:28px;
    background:linear-gradient(135deg,var(--surface-soft),color-mix(in srgb,var(--pink) 38%,var(--surface-soft)));
    border-color:color-mix(in srgb,var(--pink) 50%,transparent);box-shadow:0 10px 28px rgba(231,142,173,.16)}
  .dl-club-bow{position:absolute;right:-8px;top:50%;transform:translateY(-50%);width:55%;max-width:240px;pointer-events:none}
  .dl-club .dollie-card-top,.dl-club .dollie-balance-row,.dl-club .dollie-value-rub,.dl-club .dollie-history-link{position:relative;z-index:2}
  .dl-club .dollie-label{font-size:15px;font-weight:800}
  .dl-club .dollie-balance-num{font-size:46px;letter-spacing:-1px}
  .dl-club .dollie-value-rub{font-size:14px}
  .dl-club .dollie-history-link{margin-top:12px;padding:9px 16px;border-radius:999px;background:var(--surface);box-shadow:var(--shadow-soft);font-size:14px}
  .home-tiles{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0 14px}
  .home-tile{display:flex;align-items:center;gap:9px;padding:12px 10px;min-width:0;text-align:left;color:var(--text);
    background:var(--surface);border:1px solid var(--border);border-radius:20px;box-shadow:var(--shadow-soft)}
  .home-tile:active{transform:scale(.98)}
  .home-tile-ico{position:relative;flex:none;width:44px;height:44px;border-radius:50%;background:var(--pink-soft);color:var(--pink-accent);display:flex;align-items:center;justify-content:center}
  .home-tile-ico .dl-ico{width:34px;height:34px}
  .home-tile-ico .dot{position:absolute;top:0;right:0;width:9px;height:9px;border-radius:50%;background:var(--pink-accent);border:2px solid var(--surface)}
  .home-tile-text{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
  .home-tile-text b{font-size:15px;font-weight:800}
  .home-tile-text span{font-size:12.5px;font-weight:600;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .home-tile-text .fortune-entry-sub.ready{color:var(--pink-accent)}
  .home-tile .chev{width:16px;height:16px;color:var(--text-secondary);flex:none}
  #banner-row .banner-card{min-height:156px;border:0;border-radius:26px;position:relative;
    background:linear-gradient(115deg,var(--pink-soft) 30%,color-mix(in srgb,var(--pink) 55%,var(--pink-soft)))}
  #banner-row .banner-card-text{position:relative;z-index:2;flex:0 0 58%;padding:20px 6px 20px 22px;justify-content:center;gap:14px}
  #banner-row .banner-eyebrow,#banner-row .banner-subtitle{display:none}
  #banner-row .banner-title{font-size:25px;line-height:1.15;margin:0;letter-spacing:-.3px}
  #banner-row .banner-cta{align-self:flex-start;margin:0;padding:10px 18px;border-radius:999px;background:var(--surface);box-shadow:var(--shadow-soft);font-size:14px}
  #banner-row .banner-image-wrap{position:absolute;right:0;top:0;bottom:0;width:56%;background:none}
  #banner-row .banner-image-wrap img{object-fit:cover;object-position:center top;
    -webkit-mask-image:linear-gradient(to right,transparent,#000 38%);mask-image:linear-gradient(to right,transparent,#000 38%)}
  #banner-row .banner-card.banner-full{min-height:0;aspect-ratio:3/1;background:none;padding:0}
  .banner-full img{width:100%;height:100%;object-fit:cover;display:block;border-radius:26px}
  .home-sec-head{display:flex;align-items:center;justify-content:space-between;margin:16px 2px 12px}
  .home-sec-head h2{font-size:22px;font-weight:800;letter-spacing:-.3px}
  .home-sec-head button{display:inline-flex;align-items:center;gap:2px;font-size:14px;font-weight:700;color:var(--pink-accent)}
  .rec-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  .rec-card{position:relative;min-width:0;text-align:left;color:var(--text);padding:10px 12px 14px;
    background:var(--surface);border:1px solid var(--border);border-radius:22px;box-shadow:var(--shadow-soft)}
  .rec-card:active{transform:scale(.98)}
  .rec-img{aspect-ratio:1/1.05;display:flex;align-items:center;justify-content:center}
  .rec-img img{max-width:100%;max-height:100%;object-fit:contain}
  .rec-heart{position:absolute;top:10px;right:10px;width:32px;height:32px;display:flex;align-items:center;justify-content:center;color:var(--pink-accent)}
  .rec-heart .icon{width:24px;height:24px}
  .rec-name{margin-top:8px;font-size:14.5px;font-weight:600;line-height:1.3;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  .rec-price{margin-top:4px;font-size:20px;font-weight:800;color:var(--pink-accent);font-variant-numeric:tabular-nums}
  .rec-price s{margin-left:6px;font-size:12px;font-weight:600;color:var(--text-secondary)}
</style>
<script id="dl-home-ref-js">
(function () {
  const g = document.getElementById('greeting-title');
  if (g && typeof user !== 'undefined' && user && user.first_name) g.textContent = `Привет, ${user.first_name}!`;

  const hs = document.getElementById('homescreen-card'), tiles = document.querySelector('.home-tiles');
  if (hs && tiles) tiles.insertAdjacentElement('afterend', hs);

  const rfe = window.renderFortuneEntry;
  if (typeof rfe === 'function') {
    window.renderFortuneEntry = function () {
      rfe.apply(this, arguments);
      const el = document.getElementById('fortune-entry-sub');
      const st = typeof fortuneStatus !== 'undefined' ? fortuneStatus : null;
      const n = Number(st?.available_attempts || 0);
      if (el && st?.enabled && n > 0) el.textContent = `${n} ${pluralize(n, 'попытка', 'попытки', 'попыток')}`;
    };
  }
  const rol = window.renderOrdersList;
  if (typeof rol === 'function') {
    window.renderOrdersList = function () {
      rol.apply(this, arguments);
      const el = document.getElementById('orders-summary-text');
      if (!el) return;
      const cache = typeof ordersCache !== 'undefined' ? ordersCache : [];
      if (!cache.length) { el.textContent = 'Нет заказов'; return; }
      const a = cache.filter(o => matchStep(o.status) < STATUS_STEPS.length - 1).length;
      el.textContent = a ? `${a} ${pluralize(a, 'активный', 'активных', 'активных')}` : 'Все получены';
    };
  }

  const bch = window.bannerCardHTML;
  if (typeof bch === 'function') {
    window.bannerCardHTML = function (b, i) {
      if (b.image_url && ['', '-'].includes(String(b.title || '').trim()))
        return `<div class="banner-card banner-full" ${b.link ? `onclick="openBannerLink(${i})"` : ''}><img src="${escapeAttr(b.image_url)}" alt="" loading="lazy" decoding="async"></div>`;
      return bch(b, i);
    };
  }
  const obl = window.openBannerLink;
  if (typeof obl === 'function') {
    window.openBannerLink = function (i) {
      if (bannersCache[i]?.link === 'app:catalog') { hapticImpact('light'); switchTab('catalog'); return; }
      return obl(i);
    };
  }

  function recCard(p) {
    const img = catalogImages(p)[0];
    const src = img && window.dlThumbUrl ? (window.dlThumbUrl(img, 480) || img) : img;
    const sale = Number(p.discount_percent) > 0 && Number(p.old_price) > Number(p.price);
    return `<div class="rec-card" role="button" tabindex="0" onclick="openRecommended('${escapeAttr(String(p.id))}')">
      <span class="rec-heart" onclick="event.stopPropagation();comingSoon('Избранное')"><svg class="icon"><use href="#icon-heart"/></svg></span>
      <div class="rec-img">${src ? `<img src="${escapeAttr(src)}" alt="" loading="lazy" decoding="async">` : ''}</div>
      <div class="rec-name">${escapeHtml(p.name)}</div>
      <div class="rec-price">${escapeHtml(formatRub(p.price))}${sale ? `<s>${escapeHtml(formatRub(p.old_price))}</s>` : ''}</div>
    </div>`;
  }
  let recItems = [];
  window.openRecommended = function (id) {
    if (!catalogCache.some(x => String(x.id) === String(id))) {
      const p = recItems.find(x => String(x.id) === String(id)); if (p) catalogCache.push(p);
    }
    openCatalogProduct(id);
  };
  window.loadRecommended = async function () {
    if (!userId) return;
    try {
      const d = await apiFetch('/api/catalog/recommended', {}, { timeoutMs: 10000, retries: 1 });
      if (!d?.ok) return;
      recItems = d.products || [];
      const grid = document.getElementById('rec-grid');
      const section = document.getElementById('rec-section');
      if (grid && section) {
        grid.innerHTML = recItems.map(recCard).join('');
        section.hidden = !recItems.length;
      }
    } catch (_) {}
  };
  const lad = window.loadAppData;
  if (typeof lad === 'function') {
    window.loadAppData = function () { window.loadRecommended(); return lad.apply(this, arguments); };
  }
})();
</script>


<style id="dl-home-ref-fix">
  html:not([data-theme="dark"]):not([data-seasonal-theme="halloween"]){--bg:#FDF2F8}

  .greeting h1{font-size:23px;letter-spacing:-.3px}
  .greeting p{font-size:13px;margin-bottom:14px}

  /* Dollie Club */
  .dollie-card.dl-club{min-height:0;padding:18px 20px 16px;border-radius:24px;border:1px solid rgba(255,255,255,.9);
    background:linear-gradient(100deg,#FBF3F6 0%,#FBE9EF 55%,#FAE5EC 100%);
    box-shadow:0 8px 24px rgba(231,142,173,.14)}
  html[data-theme="dark"] .dollie-card.dl-club{background:linear-gradient(100deg,var(--surface),var(--pink-soft));border-color:var(--border)}
  .dl-club-bow{right:0;top:0;transform:none;width:auto;height:100%;max-width:62%;object-fit:cover;object-position:left center}
  .dl-club .dollie-label{font-size:12.5px;letter-spacing:.2px}
  .dl-club .dollie-card-top{margin-bottom:6px}
  .dl-club .dollie-balance-num{font-size:38px;line-height:1;letter-spacing:-.5px;color:#4A2B39}
  html[data-theme="dark"] .dl-club .dollie-balance-num{color:var(--text)}
  .dl-club .dollie-balance-unit{font-size:12px}
  .dl-club .dollie-value-rub{font-size:12.5px;margin-top:5px}
  .dl-club .dollie-history-link{margin-top:10px;padding:7px 14px;font-size:13px}
  .dl-club .dollie-history-link .icon{width:13px;height:13px}

  /* плитки */
  .home-tiles{gap:9px;margin:10px 0 12px}
  .home-tile{padding:10px 9px;gap:8px;border-radius:18px;background:var(--surface);border-color:rgba(255,255,255,.9)}
  .home-tile-ico{width:38px;height:38px}
  .home-tile-ico .dl-ico{width:30px;height:30px}
  .home-tile-ico .icon{width:19px;height:19px}
  .home-tile-text b{font-size:13.5px;white-space:nowrap}
  .home-tile-text span{font-size:11.5px}
  .home-tile .chev{width:14px;height:14px}

  /* баннеры: на всю ширину, ниже и аккуратнее */
  #banner-row{padding-right:0}
  #banner-row .banner-card{flex:0 0 100%;max-width:100%;min-height:138px;border-radius:24px;
    background:linear-gradient(115deg,#FDE8EF 35%,#FAD6E3)}
  #banner-row .banner-card-text{flex:0 0 56%;padding:18px 4px 18px 20px;gap:12px}
  #banner-row .banner-title{font-size:22px}
  #banner-row .banner-cta{padding:9px 16px;font-size:13px}
  #banner-row .banner-image-wrap{width:52%}
  #banner-row .banner-card.banner-full{aspect-ratio:2409/749;min-height:0}

  .home-sec-head h2{font-size:19px}
  .home-sec-head button{font-size:13px}
  .rec-card{border-radius:20px;border-color:rgba(255,255,255,.9)}
  .rec-name{font-size:13.5px}
  .rec-price{font-size:18px}
</style>
<style id="dl-home-pixel">
  html:not([data-theme="dark"]):not([data-seasonal-theme="halloween"]){--bg:#FCEFF5}
  html:not([data-theme="dark"]):not([data-seasonal-theme="halloween"]) #tab-home,
  html:not([data-theme="dark"]):not([data-seasonal-theme="halloween"]) .nav-item.active{--pink-accent:#E2679A}
  .nav-item.active{color:var(--pink-accent)}

  /* шапка */
  #tab-home{padding:calc(var(--safe-t) + 5px) 16px 12px}
  #tab-home .app-header{margin-bottom:12px}
  #tab-home .brand{font-size:23.5px;font-weight:500}
  #tab-home .icon-btn{width:42px;height:42px}
  #tab-home .icon-btn .icon{width:21px;height:21px}
  .greeting h1{font-size:22px;line-height:1.3;letter-spacing:-.2px}
  .greeting p{font-size:14px;margin:2px 0 15px}

  /* Dollie Club: 358 × 130 */
  .dollie-card.dl-club{height:130px;min-height:0;margin:0;padding:14px 21px 11px;border-radius:24px;
    display:flex;flex-direction:column;align-items:flex-start;
    background:linear-gradient(100deg,#FDF1F6 0%,#FBE8EF 55%,#F9DFE9 100%);
    border:1px solid rgba(255,255,255,.95);box-shadow:0 8px 22px rgba(231,142,173,.13)}
  .dl-club .dollie-card-top{margin:0 0 3px}
  .dl-club .dollie-label{font-size:12.5px;line-height:16px}
  .dl-club .dollie-balance-num{font-size:32px;line-height:1;letter-spacing:-.5px}
  .dl-club .dollie-balance-unit{font-size:13.5px}
  .dl-club .dollie-value-rub{font-size:13.5px;margin-top:4px;line-height:17px}
  .dl-club .dollie-history-link{margin-top:auto;height:26px;padding:0 14px;border-radius:999px;gap:6px;
    font-size:13px;background:rgba(255,255,255,.62);box-shadow:0 3px 10px rgba(231,142,173,.14)}
  .dl-club .dollie-history-link .icon{width:14px;height:14px}

  /* плитки: 172 × 54 */
  .home-tiles{gap:13px;margin:15px 0 16px}
  .home-tile{height:54px;padding:0 12px 0 11px;gap:11px;border-radius:20px;
    background:rgba(255,255,255,.72);border:1px solid rgba(255,255,255,.95);box-shadow:0 6px 18px rgba(231,142,173,.10)}
  .home-tile-ico{width:38px;height:38px}
  .home-tile-ico .dl-ico{width:38px;height:38px}
  .home-tile-ico .icon{width:19px;height:19px}
  .home-tile-ico .dot{display:none}
  .home-tile-text{gap:1px}
  .home-tile-text b{font-size:14px;line-height:17px}
  .home-tile-text span,.home-tile-text .fortune-entry-sub,.home-tile-text .fortune-entry-sub.ready{font-size:12px;line-height:15px;color:var(--text-secondary)}

  /* баннер Новинки: 358 × 102 */
  #banner-section{margin:0}
  #banner-row{padding:0;margin:0}
  #banner-row .banner-card.na-banner{flex:0 0 100%;max-width:100%;height:102px;min-height:0;padding:0;border:0;
    display:block;position:relative;overflow:hidden;border-radius:24px;
    background:linear-gradient(100deg,#FCE4ED 0%,#FADCE8 45%,#F6C3D7 100%)}
  .na-text{position:absolute;left:20px;top:16px;bottom:11px;z-index:2;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start}
  .na-title{font-size:20px;line-height:21px;font-weight:800;letter-spacing:-.2px;color:#3A1F2A;text-align:left}
  html[data-theme="dark"] .na-title{color:var(--text)}
  .na-btn{display:inline-flex;align-items:center;gap:6px;height:26px;padding:0 13px;border-radius:999px;background:#fff;
    color:var(--pink-accent);font-size:13px;font-weight:700;box-shadow:0 3px 10px rgba(226,103,154,.12)}
  .na-btn svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
  .na-img{position:absolute;right:0;top:0;bottom:0;width:54%;overflow:hidden;
    -webkit-mask-image:linear-gradient(to right,transparent,#000 40%);mask-image:linear-gradient(to right,transparent,#000 40%)}
  .na-img img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 10%;
    transform:scale(1.9);transform-origin:50% 12%;mix-blend-mode:multiply}
  .banner-dots{gap:5px;margin:10px 0 0}
  .banner-dot,.banner-dot.active{width:12px;height:5px;border-radius:3px}
  .banner-dot.active{background:var(--pink-accent)}

  /* рекомендации: горизонтальная лента, 2 карточки на экране */
  .home-sec-head{margin:14px 2px 12px}
  .home-sec-head h2{font-size:17px;font-weight:700;letter-spacing:-.2px}
  .home-sec-head button{font-size:12.5px}
  .rec-grid{display:flex;gap:12px;overflow-x:auto;overflow-y:hidden;margin:0 -16px;padding:0 16px 2px;
    scroll-snap-type:x mandatory;scroll-padding-left:16px;-webkit-overflow-scrolling:touch;
    overscroll-behavior-x:contain;scrollbar-width:none}
  .rec-grid::-webkit-scrollbar{display:none}
  .rec-card{flex:0 0 calc((100% - 12px) / 2);scroll-snap-align:start;padding:4px 10px 8px;border-radius:22px;
    background:rgba(255,255,255,.78);border:1px solid rgba(255,255,255,.95);box-shadow:0 6px 18px rgba(231,142,173,.10)}
  .rec-img{aspect-ratio:auto;height:112px}
  .rec-heart{top:4px;right:4px;width:26px;height:26px;color:#AE9FA5}
  .rec-heart .icon{width:17px;height:17px;stroke-width:1.5}
  .rec-name{margin-top:8px;font-size:12.5px;line-height:14.5px;font-weight:600;min-height:29px}
  .rec-price{margin-top:3px;font-size:17px;line-height:22px}
  .rec-price s{font-size:11px}
</style>
<style id="dl-na-final">
  .na-img{position:absolute;right:6px;top:0;bottom:0;width:46%}
  .na-img img{
    position:absolute;inset:0;width:100%;height:100%;
    object-fit:contain;object-position:center bottom;
  }
</style>
</body>
</html>
