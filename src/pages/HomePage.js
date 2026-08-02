/**
 * Dynamic JS HomePage Module
 * Recreates the exact iQOO homepage sections from reference screenshots 1-4.
 */
import { Router } from '../router.js';

export function renderHomePage() {
  const container = document.createElement('div');
  container.className = 'page-container';

  // -------------------------------------------------------------
  // 1. HERO SECTION (iQOO Z11 Lite AI+)
  // -------------------------------------------------------------
  const heroSection = document.createElement('section');
  heroSection.className = 'hero-section';

  const heroWrapper = document.createElement('div');
  heroWrapper.className = 'hero-wrapper';

  const heroContent = document.createElement('div');
  heroContent.className = 'hero-content';
  heroContent.innerHTML = `
    <div class="hero-badge-wrap">
      <span class="hero-title-main">iQOO Z11 Lite</span>
      <span class="ai-pill">Comes with AI+</span>
    </div>
    <h1 class="hero-tagline">NON-STOP, NO LIMITS</h1>
    <div class="hero-btn-group">
      <button class="btn-primary" id="hero-buy-btn">
        Buy Now
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </button>
      <button class="btn-secondary" id="hero-learn-btn">Learn More</button>
    </div>
  `;

  const heroVisual = document.createElement('div');
  heroVisual.className = 'hero-visual';
  heroVisual.innerHTML = `
    <img src="assets/iqoo_z11_hero.png" alt="iQOO Z11 Lite AI+ Phone" class="hero-img">
  `;

  heroWrapper.appendChild(heroContent);
  heroWrapper.appendChild(heroVisual);
  heroSection.appendChild(heroWrapper);

  // Hero Button Events
  heroContent.querySelector('#hero-buy-btn').addEventListener('click', () => {
    Router.navigateTo('product/z11-lite');
  });
  heroContent.querySelector('#hero-learn-btn').addEventListener('click', () => {
    Router.navigateTo('product/z11-lite');
  });

  // -------------------------------------------------------------
  // 2. MORE NEW PRODUCTS SECTION (iQOO 15R & iQOO 15 APEX)
  // -------------------------------------------------------------
  const productsSection = document.createElement('section');
  productsSection.className = 'section-container';

  const sectionHeader = document.createElement('div');
  sectionHeader.className = 'section-header';
  sectionHeader.innerHTML = `<h2 class="section-title">More new products</h2>`;

  // iQOO 15R Card
  const card15R = document.createElement('div');
  card15R.className = 'product-banner-card';
  card15R.innerHTML = `
    <div class="banner-text-content">
      <div class="banner-model">iQOO 15R</div>
      <div class="banner-sub">
        <span>Powered by</span>
        <strong style="color: #ef4444; font-weight:700;">OriginOS</strong>
      </div>
      <div class="banner-headline">Flagship Power. Perfect Fit.</div>
      <div>
        <button class="btn-primary" style="padding: 10px 28px; font-size: 14px;">Explore iQOO 15R</button>
      </div>
    </div>
    <div class="banner-image-wrap">
      <img src="assets/iqoo_15r_banner.png" alt="iQOO 15R Flagship Camera">
    </div>
  `;
  card15R.addEventListener('click', () => {
    Router.navigateTo('product/15r');
  });

  // iQOO 15 Apex Card
  const card15Apex = document.createElement('div');
  card15Apex.className = 'apex-card';
  card15Apex.innerHTML = `
    <div class="banner-text-content">
      <div class="banner-model">
        iQOO 15
      </div>
      <div style="margin-bottom: 8px;">
        <span style="font-size: 22px; font-weight:500; color: #374151;">Now in New Colour</span>
        <span class="apex-chip-tag">Apex</span>
      </div>
      <div class="apex-cpu-spec">Snapdragon® 8 Elite Gen 5</div>
      <div style="margin-top: 24px;">
        <button class="btn-primary" style="padding: 10px 28px; font-size: 14px;">Discover Apex Edition</button>
      </div>
    </div>
    <div class="banner-image-wrap" style="background: #e2e8f0;">
      <img src="assets/iqoo_15_apex.png" alt="iQOO 15 Apex Phone">
    </div>
  `;
  card15Apex.addEventListener('click', () => {
    Router.navigateTo('product/15-apex');
  });

  productsSection.appendChild(sectionHeader);
  productsSection.appendChild(card15R);
  productsSection.appendChild(card15Apex);

  // -------------------------------------------------------------
  // 3. DISCOVER SECTION (Grid matching Screenshot 4)
  // -------------------------------------------------------------
  const discoverSection = document.createElement('section');
  discoverSection.className = 'section-container';

  const discoverHeader = document.createElement('div');
  discoverHeader.className = 'section-header';
  discoverHeader.innerHTML = `<h2 class="section-title" style="letter-spacing: 1px;">DISCOVER</h2>`;

  const discoverGrid = document.createElement('div');
  discoverGrid.className = 'discover-grid';

  // Card 1: iQOO Z10 Lite 5G
  const discCard1 = document.createElement('div');
  discCard1.className = 'grid-card full-bg-img';
  discCard1.innerHTML = `
    <img src="assets/iqoo_z10_lite.png" alt="iQOO Z10 Lite 5G" class="grid-card-bg-image">
    <div class="grid-card-content-overlay">
      <div class="grid-card-title">iQOO Z10 Lite 5G</div>
      <div class="grid-card-subtitle">6000mAh Large Battery</div>
    </div>
  `;
  discCard1.addEventListener('click', () => {
    Router.navigateTo('product/z10-lite');
  });

  // Card 2: Camera Close-up / Flagship Lifestyle
  const discCard2 = document.createElement('div');
  discCard2.className = 'grid-card full-bg-img';
  discCard2.innerHTML = `
    <img src="assets/iqoo_15r_banner.png" alt="OriginOS Camera Innovation" class="grid-card-bg-image">
    <div class="grid-card-content-overlay">
      <div class="grid-card-title">Pro-Grade Optics</div>
      <div class="grid-card-subtitle">Sony VCS True Color Main Sensor</div>
    </div>
  `;
  discCard2.addEventListener('click', () => {
    Router.navigateTo('originos');
  });

  // Card 3: iQOO TWS 1e
  const discCard3 = document.createElement('div');
  discCard3.className = 'grid-card';
  discCard3.innerHTML = `
    <div style="flex: 1; overflow: hidden; background: #fffbeb; display: flex; align-items: center; justify-content: center; padding: 20px;">
      <img src="assets/iqoo_tws_1e.png" alt="iQOO TWS 1e" style="max-height: 220px; object-fit: contain;">
    </div>
    <div class="grid-card-bottom-info">
      <div class="title">iQOO TWS 1e</div>
      <div class="headline">Noise Off. Play Epic.</div>
    </div>
  `;
  discCard3.addEventListener('click', () => {
    Router.navigateTo('product/tws-1e');
  });

  discoverGrid.appendChild(discCard1);
  discoverGrid.appendChild(discCard2);
  discoverGrid.appendChild(discCard3);

  discoverSection.appendChild(discoverHeader);
  discoverSection.appendChild(discoverGrid);

  // Assemble Page
  container.appendChild(heroSection);
  container.appendChild(productsSection);
  container.appendChild(discoverSection);

  return container;
}
