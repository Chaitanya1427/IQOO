/**
 * Dynamic CSS Injection Engine in JavaScript
 * Pure JS style management fulfilling the "maximum JS, minimal HTML/CSS" requirement.
 */
export function injectGlobalStyles() {
  const existing = document.getElementById('iqoo-dynamic-styles');
  if (existing) return;

  const styleEl = document.createElement('style');
  styleEl.id = 'iqoo-dynamic-styles';
  styleEl.textContent = `
    /* Reset & Design System Variables */
    :root {
      --font-primary: 'Outfit', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      --bg-light: #f7f9fc;
      --bg-white: #ffffff;
      --bg-dark: #161a22;
      --bg-darker: #0d0f14;
      --text-main: #111827;
      --text-muted: #6b7280;
      --text-light: #9ca3af;
      --accent-yellow: #ffe600;
      --accent-blue: #2563eb;
      --accent-red: #ef4444;
      --border-color: #e5e7eb;
      --shadow-sm: 0 2px 8px rgba(0,0,0,0.04);
      --shadow-md: 0 10px 30px rgba(0,0,0,0.08);
      --shadow-lg: 0 20px 40px rgba(0,0,0,0.12);
      --radius-sm: 8px;
      --radius-md: 16px;
      --radius-lg: 24px;
      --radius-full: 9999px;
      --header-height: 64px;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: var(--font-primary);
      background-color: var(--bg-light);
      color: var(--text-main);
      line-height: 1.5;
      -webkit-font-smoothing: antialiased;
      overflow-x: hidden;
    }

    a {
      text-decoration: none;
      color: inherit;
      transition: all 0.2s ease;
    }

    button {
      font-family: inherit;
      cursor: pointer;
      border: none;
      background: none;
      outline: none;
    }

    img {
      max-width: 100%;
      height: auto;
      display: block;
    }

    /* Header Styling - Light font weight & smaller font size as requested */
    .iqoo-header {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: var(--header-height);
      background: rgba(22, 26, 34, 0.85);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 40px;
      z-index: 1000;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      transition: background 0.3s ease;
    }

    .iqoo-header.light-bg {
      background: rgba(255, 255, 255, 0.92);
      border-bottom: 1px solid rgba(0, 0, 0, 0.06);
    }

    .header-logo {
      display: flex;
      align-items: center;
      font-size: 24px;
      font-weight: 800;
      letter-spacing: 1px;
      color: #ffffff;
      cursor: pointer;
    }

    .iqoo-header.light-bg .header-logo {
      color: #111827;
    }

    .header-logo span {
      color: var(--accent-yellow);
    }

    .header-nav {
      display: flex;
      align-items: center;
      gap: 24px;
    }

    /* Light font-weight (300/400) and small font size (13px/14px) for Header Links */
    .nav-link {
      font-size: 13.5px;
      font-weight: 300; /* Light weight as per instruction */
      color: rgba(255, 255, 255, 0.85);
      letter-spacing: 0.2px;
      position: relative;
      padding: 6px 2px;
      cursor: pointer;
      white-space: nowrap;
    }

    .iqoo-header.light-bg .nav-link {
      color: #4b5563;
      font-weight: 400;
    }

    .nav-link:hover, .nav-link.active {
      color: #ffffff;
      font-weight: 400;
    }

    .iqoo-header.light-bg .nav-link:hover, 
    .iqoo-header.light-bg .nav-link.active {
      color: #000000;
      font-weight: 500;
    }

    .nav-link::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 50%;
      width: 0;
      height: 2px;
      background: var(--accent-yellow);
      transition: all 0.25s ease;
      transform: translateX(-50%);
    }

    .nav-link:hover::after, .nav-link.active::after {
      width: 100%;
    }

    .header-actions {
      display: flex;
      align-items: center;
      gap: 20px;
    }

    .icon-btn {
      color: rgba(255, 255, 255, 0.9);
      font-size: 18px;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      transition: background 0.2s ease;
      position: relative;
    }

    .iqoo-header.light-bg .icon-btn {
      color: #374151;
    }

    .icon-btn:hover {
      background: rgba(255, 255, 255, 0.1);
    }

    .iqoo-header.light-bg .icon-btn:hover {
      background: rgba(0, 0, 0, 0.05);
    }

    .mobile-menu-btn {
      display: none;
      color: white;
      font-size: 24px;
    }

    .iqoo-header.light-bg .mobile-menu-btn {
      color: #111827;
    }

    /* App Container Layout */
    #app {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }

    .main-content {
      flex: 1;
      margin-top: var(--header-height);
    }

    /* Page Container */
    .page-container {
      width: 100%;
      animation: fadeIn 0.4s ease-out;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(6px); }
      to { opacity: 1; transform: translateY(0); }
    }

    /* Hero Section (Z11 Lite AI+) */
    .hero-section {
      position: relative;
      min-height: calc(100vh - var(--header-height));
      background: linear-gradient(100deg, #ffffff 42%, #eae7e3 42.1%, #ded9d3 100%);
      display: flex;
      align-items: center;
      padding: 40px 6%;
      overflow: hidden;
    }

    .hero-wrapper {
      max-width: 1360px;
      width: 100%;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1.1fr;
      align-items: center;
      gap: 40px;
    }

    .hero-content {
      z-index: 2;
    }

    .hero-badge-wrap {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 20px;
    }

    .hero-title-main {
      font-size: clamp(38px, 5vw, 64px);
      font-weight: 800;
      color: #111827;
      line-height: 1.1;
      letter-spacing: -1px;
    }

    .ai-pill {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: #2563eb;
      color: white;
      font-size: 14px;
      font-weight: 700;
      padding: 4px 10px;
      border-radius: var(--radius-full);
      box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
    }

    .hero-tagline {
      font-size: clamp(28px, 4vw, 48px);
      font-weight: 900;
      font-style: italic;
      text-transform: uppercase;
      letter-spacing: -0.5px;
      color: #000000;
      margin: 24px 0 32px 0;
      line-height: 1.15;
    }

    .hero-btn-group {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .btn-primary {
      background: #111827;
      color: #ffffff;
      padding: 14px 36px;
      border-radius: var(--radius-full);
      font-size: 15px;
      font-weight: 500;
      transition: all 0.25s ease;
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }

    .btn-primary:hover {
      background: #2563eb;
      transform: translateY(-2px);
      box-shadow: 0 10px 20px rgba(37, 99, 235, 0.25);
    }

    .btn-secondary {
      border: 1px solid #111827;
      color: #111827;
      padding: 13px 32px;
      border-radius: var(--radius-full);
      font-size: 15px;
      font-weight: 500;
      transition: all 0.25s ease;
    }

    .btn-secondary:hover {
      background: #111827;
      color: #ffffff;
    }

    .hero-visual {
      display: flex;
      justify-content: center;
      align-items: center;
      position: relative;
    }

    .hero-img {
      width: 100%;
      max-width: 620px;
      object-fit: contain;
      filter: drop-shadow(0 20px 30px rgba(0,0,0,0.15));
      transition: transform 0.4s ease;
    }

    .hero-img:hover {
      transform: scale(1.02);
    }

    /* More New Products Section */
    .section-container {
      max-width: 1360px;
      width: 90%;
      margin: 60px auto;
    }

    .section-header {
      margin-bottom: 28px;
    }

    .section-title {
      font-size: 32px;
      font-weight: 600;
      color: #1f2937;
      letter-spacing: -0.5px;
    }

    .product-banner-card {
      background: #ffffff;
      border-radius: var(--radius-lg);
      display: grid;
      grid-template-columns: 1fr 1.2fr;
      overflow: hidden;
      box-shadow: var(--shadow-sm);
      transition: box-shadow 0.3s ease, transform 0.3s ease;
      cursor: pointer;
    }

    .product-banner-card:hover {
      box-shadow: var(--shadow-md);
      transform: translateY(-4px);
    }

    .banner-text-content {
      padding: 60px 48px;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    .banner-model {
      font-size: clamp(32px, 4vw, 52px);
      font-weight: 800;
      color: #111827;
      margin-bottom: 12px;
    }

    .banner-sub {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 14px;
      color: #6b7280;
      margin-bottom: 16px;
    }

    .banner-headline {
      font-size: clamp(20px, 2.5vw, 30px);
      font-weight: 700;
      color: #1d4ed8;
      margin-bottom: 28px;
    }

    .banner-image-wrap {
      background: #f1f5f9;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }

    .banner-image-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.5s ease;
    }

    .product-banner-card:hover .banner-image-wrap img {
      transform: scale(1.04);
    }

    /* iQOO 15 Apex Banner */
    .apex-card {
      margin-top: 36px;
      background: linear-gradient(135deg, #ffffff 40%, #e2e8f0 100%);
      border-radius: var(--radius-lg);
      display: grid;
      grid-template-columns: 1fr 1.2fr;
      overflow: hidden;
      box-shadow: var(--shadow-sm);
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .apex-card:hover {
      box-shadow: var(--shadow-md);
      transform: translateY(-4px);
    }

    .apex-chip-tag {
      display: inline-block;
      border: 1px solid #1e293b;
      padding: 4px 14px;
      border-radius: var(--radius-full);
      font-size: 13px;
      font-weight: 500;
      color: #1e293b;
      margin-left: 8px;
    }

    .apex-cpu-spec {
      font-size: 20px;
      font-weight: 600;
      color: #2563eb;
      margin-top: 12px;
    }

    /* Discover Section Grid */
    .discover-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
      margin-top: 24px;
    }

    .grid-card {
      background: #ffffff;
      border-radius: var(--radius-md);
      overflow: hidden;
      position: relative;
      min-height: 380px;
      display: flex;
      flex-direction: column;
      box-shadow: var(--shadow-sm);
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .grid-card:hover {
      transform: translateY(-6px);
      box-shadow: var(--shadow-md);
    }

    .grid-card.full-bg-img {
      justify-content: flex-end;
    }

    .grid-card-bg-image {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .grid-card-content-overlay {
      position: relative;
      z-index: 2;
      padding: 28px;
      color: #ffffff;
      background: linear-gradient(0deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 70%);
      width: 100%;
    }

    .grid-card-title {
      font-size: 22px;
      font-weight: 700;
      margin-bottom: 6px;
    }

    .grid-card-subtitle {
      font-size: 14px;
      opacity: 0.9;
    }

    .grid-card-bottom-info {
      padding: 24px;
      background: #ffffff;
      margin-top: auto;
    }

    .grid-card-bottom-info .title {
      font-size: 14px;
      color: #6b7280;
      font-weight: 500;
      margin-bottom: 4px;
    }

    .grid-card-bottom-info .headline {
      font-size: 20px;
      font-weight: 700;
      color: #111827;
    }

    /* Footer Layout */
    .iqoo-footer {
      background: #191e26;
      color: #d1d5db;
      padding: 60px 0 30px 0;
      margin-top: auto;
      border-top: 1px solid rgba(255,255,255,0.05);
    }

    .footer-content {
      max-width: 1360px;
      width: 90%;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 40px;
    }

    .footer-column-title {
      font-size: 16px;
      font-weight: 600;
      color: #ffffff;
      margin-bottom: 24px;
    }

    .footer-links-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .footer-link-item {
      font-size: 13.5px;
      color: #9ca3af;
      transition: color 0.2s ease;
      cursor: pointer;
    }

    .footer-link-item:hover {
      color: #ffffff;
    }

    .contact-box {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .hotline-number {
      font-size: 32px;
      font-weight: 700;
      color: #ffffff;
      line-height: 1.1;
      letter-spacing: -0.5px;
      cursor: pointer;
    }

    .hotline-number:hover {
      color: var(--accent-yellow);
    }

    .contact-channel {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 14px;
      color: #d1d5db;
      cursor: pointer;
    }

    .contact-channel:hover {
      color: #ffffff;
    }

    .social-links {
      display: flex;
      align-items: center;
      gap: 14px;
      margin-top: 16px;
    }

    .social-icon-btn {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.1);
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;
      cursor: pointer;
    }

    .social-icon-btn:hover {
      background: var(--accent-yellow);
      color: #111827;
    }

    .footer-bottom {
      max-width: 1360px;
      width: 90%;
      margin: 40px auto 0 auto;
      padding-top: 24px;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 12.5px;
      color: #6b7280;
      flex-wrap: wrap;
      gap: 16px;
    }

    .legal-links {
      display: flex;
      gap: 20px;
    }

    .legal-link {
      color: #9ca3af;
      cursor: pointer;
    }

    .legal-link:hover {
      color: #ffffff;
    }

    /* Floating Actions Widget */
    .floating-actions {
      position: fixed;
      bottom: 30px;
      right: 30px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      z-index: 999;
    }

    .floating-btn {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background: #ffffff;
      color: #111827;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 16px rgba(0,0,0,0.15);
      transition: all 0.25s ease;
      cursor: pointer;
      font-size: 20px;
    }

    .floating-btn:hover {
      transform: translateY(-3px);
      box-shadow: 0 8px 24px rgba(0,0,0,0.25);
      background: var(--accent-yellow);
    }

    /* Secondary / Sub-Page Generic Templates */
    .page-hero-banner {
      background: linear-gradient(135deg, #161a22 0%, #252d3a 100%);
      color: white;
      padding: 70px 6%;
      text-align: center;
    }

    .page-hero-title {
      font-size: 42px;
      font-weight: 700;
      margin-bottom: 12px;
    }

    .page-hero-desc {
      font-size: 16px;
      color: #9ca3af;
      max-width: 600px;
      margin: 0 auto;
    }

    .content-grid-wrapper {
      max-width: 1280px;
      margin: 50px auto;
      padding: 0 20px;
    }

    /* Product Grid layout for catalog page */
    .catalog-filters {
      display: flex;
      gap: 12px;
      margin-bottom: 32px;
      overflow-x: auto;
      padding-bottom: 8px;
    }

    .filter-chip {
      padding: 8px 20px;
      border-radius: var(--radius-full);
      background: #e5e7eb;
      color: #374151;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      white-space: nowrap;
      transition: all 0.2s;
    }

    .filter-chip.active, .filter-chip:hover {
      background: #111827;
      color: #ffffff;
    }

    .product-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 28px;
    }

    .product-card {
      background: #ffffff;
      border-radius: var(--radius-md);
      overflow: hidden;
      box-shadow: var(--shadow-sm);
      transition: all 0.3s ease;
      display: flex;
      flex-direction: column;
      cursor: pointer;
    }

    .product-card:hover {
      transform: translateY(-6px);
      box-shadow: var(--shadow-md);
    }

    .product-card-img-wrap {
      background: #f8fafc;
      height: 240px;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }

    .product-card-img-wrap img {
      max-height: 100%;
      object-fit: contain;
      transition: transform 0.3s ease;
    }

    .product-card:hover .product-card-img-wrap img {
      transform: scale(1.05);
    }

    .product-card-body {
      padding: 20px;
      display: flex;
      flex-direction: column;
      flex: 1;
    }

    .product-card-title {
      font-size: 18px;
      font-weight: 700;
      color: #111827;
      margin-bottom: 6px;
    }

    .product-card-tagline {
      font-size: 13px;
      color: #6b7280;
      margin-bottom: 16px;
      flex: 1;
    }

    .product-card-price-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: auto;
    }

    .product-price {
      font-size: 20px;
      font-weight: 700;
      color: #1d4ed8;
    }

    .buy-btn-sm {
      background: #111827;
      color: white;
      padding: 8px 18px;
      border-radius: var(--radius-full);
      font-size: 13px;
      font-weight: 500;
      transition: background 0.2s ease;
    }

    .buy-btn-sm:hover {
      background: var(--accent-blue);
    }

    /* Modal / Drawer Overlay */
    .modal-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.6);
      backdrop-filter: blur(4px);
      z-index: 2000;
      display: flex;
      align-items: center;
      justify-content: center;
      animation: fadeIn 0.2s ease;
    }

    .modal-card {
      background: #ffffff;
      border-radius: var(--radius-lg);
      padding: 36px;
      max-width: 540px;
      width: 90%;
      box-shadow: var(--shadow-lg);
      position: relative;
    }

    .modal-close-btn {
      position: absolute;
      top: 20px;
      right: 20px;
      font-size: 24px;
      color: #9ca3af;
      cursor: pointer;
    }

    .modal-close-btn:hover {
      color: #111827;
    }

    /* Mobile Responsive Rules */
    @media (max-width: 1024px) {
      .hero-wrapper {
        grid-template-columns: 1fr;
        text-align: center;
      }
      .hero-btn-group {
        justify-content: center;
      }
      .product-banner-card, .apex-card {
        grid-template-columns: 1fr;
      }
      .banner-text-content {
        padding: 36px 24px;
      }
      .discover-grid {
        grid-template-columns: repeat(2, 1fr);
      }
      .footer-content {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 768px) {
      .iqoo-header {
        padding: 0 20px;
      }
      .header-nav {
        display: none;
      }
      .header-nav.mobile-active {
        display: flex;
        flex-direction: column;
        position: fixed;
        top: var(--header-height);
        left: 0;
        width: 100%;
        background: #161a22;
        padding: 24px 30px;
        gap: 20px;
        border-bottom: 1px solid rgba(255,255,255,0.1);
        animation: fadeIn 0.3s ease;
      }
      .mobile-menu-btn {
        display: flex;
      }
      .discover-grid {
        grid-template-columns: 1fr;
      }
      .footer-content {
        grid-template-columns: 1fr;
      }
      .footer-bottom {
        flex-direction: column;
        align-items: flex-start;
      }
    }
  `;

  document.head.appendChild(styleEl);
}
