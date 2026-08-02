/**
 * Dynamic JS Products Catalog Page
 * Lists all iQOO smartphone lineups with category filter chips.
 */
import { Router } from '../router.js';

const productsData = [
  {
    id: 'z11-lite',
    name: 'iQOO Z11 Lite AI+',
    category: 'z-series',
    headline: 'NON-STOP, NO LIMITS',
    price: '₹14,999',
    origPrice: '₹18,999',
    image: 'assets/iqoo_z11_hero.png',
    specs: ['Snapdragon 6 Gen 1', '6000mAh Battery', '120Hz AMOLED']
  },
  {
    id: '15r',
    name: 'iQOO 15R',
    category: 'number-series',
    headline: 'Flagship Power. Perfect Fit.',
    price: '₹44,999',
    origPrice: '₹49,999',
    image: 'assets/iqoo_15r_banner.png',
    specs: ['Snapdragon 8 Gen 3', 'Sony VCS Camera', '144Hz Display']
  },
  {
    id: '15-apex',
    name: 'iQOO 15 Apex Edition',
    category: 'number-series',
    headline: 'Snapdragon® 8 Elite Gen 5',
    price: '₹59,999',
    origPrice: '₹64,999',
    image: 'assets/iqoo_15_apex.png',
    specs: ['Snapdragon 8 Elite', 'Supercomputing Chip Q2', '200W FlashCharge']
  },
  {
    id: 'z10-lite',
    name: 'iQOO Z10 Lite 5G',
    category: 'z-series',
    headline: '6000mAh Large Battery',
    price: '₹10,999',
    origPrice: '₹13,999',
    image: 'assets/iqoo_z10_lite.png',
    specs: ['50MP Sony AI Camera', 'IP64 Dust & Water', '90Hz Refresh']
  },
  {
    id: 'tws-1e',
    name: 'iQOO TWS 1e',
    category: 'audio',
    headline: 'Noise Off. Play Epic.',
    price: '₹1,899',
    origPrice: '₹2,499',
    image: 'assets/iqoo_tws_1e.png',
    specs: ['30dB Active Noise Cancellation', '42h Battery Life', '55ms Low Latency']
  },
  {
    id: 'neo-10',
    name: 'iQOO Neo 10 Pro',
    category: 'neo-series',
    headline: 'Dual-Chip Performance Beast',
    price: '₹35,999',
    origPrice: '₹39,999',
    image: 'assets/iqoo_z11_hero.png',
    specs: ['Dimensity 9300+', '1.5K 144Hz AMOLED', '120W FlashCharge']
  }
];

export function renderProductsPage() {
  const container = document.createElement('div');
  container.className = 'page-container';

  // Hero Header
  const hero = document.createElement('div');
  hero.className = 'page-hero-banner';
  hero.innerHTML = `
    <h1 class="page-hero-title">iQOO Smartphones & Gear</h1>
    <p class="page-hero-desc">Explore cutting-edge performance, dual-chip innovation, and flagship gaming aesthetics.</p>
  `;

  const wrapper = document.createElement('div');
  wrapper.className = 'content-grid-wrapper';

  // Filter Chips
  const filters = document.createElement('div');
  filters.className = 'catalog-filters';

  const categories = [
    { label: 'All Products', key: 'all' },
    { label: 'Number Series', key: 'number-series' },
    { label: 'Z Series', key: 'z-series' },
    { label: 'Neo Series', key: 'neo-series' },
    { label: 'Audio & Gear', key: 'audio' }
  ];

  let currentCategory = 'all';

  categories.forEach(cat => {
    const chip = document.createElement('button');
    chip.className = `filter-chip ${cat.key === currentCategory ? 'active' : ''}`;
    chip.textContent = cat.label;
    chip.addEventListener('click', () => {
      filters.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      currentCategory = cat.key;
      renderGrid();
    });
    filters.appendChild(chip);
  });

  // Product Grid container
  const grid = document.createElement('div');
  grid.className = 'product-grid';

  function renderGrid() {
    grid.innerHTML = '';
    const filtered = currentCategory === 'all' 
      ? productsData 
      : productsData.filter(p => p.category === currentCategory);

    filtered.forEach(prod => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.innerHTML = `
        <div class="product-card-img-wrap">
          <img src="${prod.image}" alt="${prod.name}">
        </div>
        <div class="product-card-body">
          <div class="product-card-title">${prod.name}</div>
          <div class="product-card-tagline">${prod.headline}</div>
          <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom: 16px;">
            ${prod.specs.map(s => `<span style="font-size:11px; background:#f3f4f6; padding:3px 8px; border-radius:4px; color:#4b5563;">${s}</span>`).join('')}
          </div>
          <div class="product-card-price-row">
            <div>
              <span class="product-price">${prod.price}</span>
              <span style="font-size:12px; color:#9ca3af; text-decoration:line-through; margin-left:6px;">${prod.origPrice}</span>
            </div>
            <button class="buy-btn-sm">Buy Now</button>
          </div>
        </div>
      `;
      card.addEventListener('click', () => {
        Router.navigateTo(`product/${prod.id}`);
      });
      grid.appendChild(card);
    });
  }

  renderGrid();

  wrapper.appendChild(filters);
  wrapper.appendChild(grid);

  container.appendChild(hero);
  container.appendChild(wrapper);

  return container;
}
