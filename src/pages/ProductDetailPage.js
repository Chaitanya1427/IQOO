/**
 * Dynamic JS Product Detail Page
 * Renders dedicated product view for any requested product ID.
 */
import { Router } from '../router.js';

const productDetailsMap = {
  'z11-lite': {
    name: 'iQOO Z11 Lite AI+',
    tagline: 'NON-STOP, NO LIMITS',
    price: '₹14,999',
    origPrice: '₹18,999',
    image: 'assets/iqoo_z11_hero.png',
    badge: 'Best Seller in Z Series',
    colors: [
      { name: 'Marble White', hex: '#f3f4f6' },
      { name: 'Dark Violet', hex: '#312e81' }
    ],
    variants: ['6GB + 128GB', '8GB + 256GB'],
    highlights: [
      'Qualcomm Snapdragon® 6 Gen 1 (4nm Processor)',
      '6000mAh Monster Battery with 44W FlashCharge',
      '120Hz Ultra Vision AMOLED Display with 1800 nits Peak Brightness',
      '50MP Ultra-Clear Sony Camera with AI Aura Light',
      'Funtouch OS 14 based on Android 14'
    ]
  },
  '15r': {
    name: 'iQOO 15R',
    tagline: 'Flagship Power. Perfect Fit. Powered by OriginOS.',
    price: '₹44,999',
    origPrice: '₹49,999',
    image: 'assets/iqoo_15r_banner.png',
    badge: 'OriginOS Flagship',
    colors: [
      { name: 'Titanium Metallic Blue', hex: '#60a5fa' },
      { name: 'Obsidian Black', hex: '#1e293b' }
    ],
    variants: ['12GB + 256GB', '16GB + 512GB'],
    highlights: [
      'Snapdragon® 8 Gen 3 Flagship Architecture',
      'Custom Supercomputing Chip Q1 for 144FPS Gaming',
      'Sony VCS True Color Main Camera with OIS',
      'OriginOS 4 Dynamic Interface & Atomic Widgets',
      '5500mAh Anode Battery with 120W Ultra Charge'
    ]
  },
  '15-apex': {
    name: 'iQOO 15 Apex Edition',
    tagline: 'Snapdragon® 8 Elite Gen 5 | Ultimate Gaming Phone',
    price: '₹59,999',
    origPrice: '₹64,999',
    image: 'assets/iqoo_15_apex.png',
    badge: 'Apex Limited Release',
    colors: [
      { name: 'Volcanic Apex Red', hex: '#dc2626' },
      { name: 'Silver Frost', hex: '#94a3b8' }
    ],
    variants: ['16GB + 512GB', '24GB + 1TB'],
    highlights: [
      'World Premier Snapdragon® 8 Elite Gen 5 Processor',
      '200W Dual-Cell FlashCharge (0 to 100% in 11 minutes)',
      '6.78-inch 2K 144Hz Samsung E7 AMOLED Display',
      'Monster Touch Dual Pressure-Sensitive Buttons',
      'Armor-Grade Vapor Chamber Cooling'
    ]
  },
  'z10-lite': {
    name: 'iQOO Z10 Lite 5G',
    tagline: '6000mAh Large Battery | IP64 Water Resistant',
    price: '₹10,999',
    origPrice: '₹13,999',
    image: 'assets/iqoo_z10_lite.png',
    badge: 'Value Champion',
    colors: [
      { name: 'Ocean Blue', hex: '#38bdf8' },
      { name: 'Cyber Green', hex: '#059669' }
    ],
    variants: ['4GB + 128GB', '6GB + 128GB'],
    highlights: [
      '6000mAh Battery with 4-Year Health Guarantee',
      'IP64 Dust & Water Resistance Certification',
      '50MP Sony AI Main Camera',
      'Dimensity 6300 5G Processor',
      'Up to 12GB Extended RAM'
    ]
  },
  'tws-1e': {
    name: 'iQOO TWS 1e',
    tagline: 'Noise Off. Play Epic.',
    price: '₹1,899',
    origPrice: '₹2,499',
    image: 'assets/iqoo_tws_1e.png',
    badge: 'Low Latency TWS',
    colors: [
      { name: 'Flame Yellow & Black', hex: '#eab308' }
    ],
    variants: ['Standard Edition'],
    highlights: [
      '30dB Active Noise Cancellation (ANC)',
      '42-Hour Total Battery Life with Fast Charging',
      '55ms Ultra-Low Gaming Latency',
      '11mm High-Resolution Dynamic Drivers',
      'Dual-Device Smart Connection'
    ]
  }
};

export function renderProductDetailPage(params) {
  const productId = params.id || 'z11-lite';
  const prod = productDetailsMap[productId] || productDetailsMap['z11-lite'];

  const container = document.createElement('div');
  container.className = 'page-container';

  const wrapper = document.createElement('div');
  wrapper.style.cssText = 'max-width: 1200px; margin: 40px auto; padding: 0 20px;';

  // Breadcrumb
  const breadcrumb = document.createElement('div');
  breadcrumb.style.cssText = 'font-size: 13px; color: #6b7280; margin-bottom: 24px; display: flex; gap: 8px;';
  breadcrumb.innerHTML = `
    <span style="cursor:pointer;" id="bc-home">Home</span> / 
    <span style="cursor:pointer;" id="bc-products">Products</span> / 
    <strong style="color: #111827;">${prod.name}</strong>
  `;
  breadcrumb.querySelector('#bc-home').addEventListener('click', () => Router.navigateTo('home'));
  breadcrumb.querySelector('#bc-products').addEventListener('click', () => Router.navigateTo('products'));

  // Main Layout
  const grid = document.createElement('div');
  grid.style.cssText = 'display: grid; grid-template-columns: 1fr 1fr; gap: 50px; align-items: start;';

  // Left Visual
  const leftCol = document.createElement('div');
  leftCol.style.cssText = 'background: #ffffff; border-radius: 20px; padding: 40px; text-align: center; box-shadow: var(--shadow-sm);';
  leftCol.innerHTML = `
    <span style="display:inline-block; background: #eff6ff; color: #2563eb; font-weight:600; font-size:12px; padding:4px 12px; border-radius:99px; margin-bottom: 20px;">
      ${prod.badge}
    </span>
    <img src="${prod.image}" alt="${prod.name}" style="max-height: 420px; width: auto; margin: 0 auto; object-fit: contain;">
  `;

  // Right Details
  const rightCol = document.createElement('div');
  rightCol.innerHTML = `
    <h1 style="font-size: 36px; font-weight: 800; color: #111827; margin-bottom: 8px;">${prod.name}</h1>
    <p style="font-size: 16px; color: #4b5563; margin-bottom: 20px;">${prod.tagline}</p>
    
    <div style="display: flex; align-items: baseline; gap: 12px; margin-bottom: 24px; padding-bottom: 20px; border-bottom: 1px solid #e5e7eb;">
      <span style="font-size: 36px; font-weight: 800; color: #1d4ed8;">${prod.price}</span>
      <span style="font-size: 18px; color: #9ca3af; text-decoration: line-through;">${prod.origPrice}</span>
      <span style="background: #dcfce7; color: #15803d; font-size: 13px; font-weight: 600; padding: 2px 8px; border-radius: 4px;">Save Extra</span>
    </div>

    <!-- Color selector -->
    <div style="margin-bottom: 24px;">
      <label style="font-size: 14px; font-weight: 600; color: #374151; display: block; margin-bottom: 10px;">Color Finish</label>
      <div style="display: flex; gap: 12px;">
        ${prod.colors.map((c, i) => `
          <div style="display: flex; align-items: center; gap: 8px; padding: 8px 16px; border: ${i===0 ? '2px solid #2563eb' : '1px solid #d1d5db'}; border-radius: 99px; cursor: pointer; background: white;">
            <span style="width: 14px; height: 14px; border-radius: 50%; background: ${c.hex}; display: inline-block; border: 1px solid #ccc;"></span>
            <span style="font-size: 13px; font-weight: 500;">${c.name}</span>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Storage Variants -->
    <div style="margin-bottom: 28px;">
      <label style="font-size: 14px; font-weight: 600; color: #374151; display: block; margin-bottom: 10px;">Storage & RAM</label>
      <div style="display: flex; gap: 12px;">
        ${prod.variants.map((v, i) => `
          <div style="padding: 10px 20px; border: ${i===0 ? '2px solid #2563eb' : '1px solid #d1d5db'}; border-radius: 8px; font-weight: 500; font-size: 14px; cursor: pointer; background: white;">
            ${v}
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Highlights -->
    <div style="margin-bottom: 32px;">
      <h3 style="font-size: 16px; font-weight: 700; margin-bottom: 12px;">Key Highlights</h3>
      <ul style="list-style-type: disc; padding-left: 20px; color: #4b5563; font-size: 14px; line-height: 1.8;">
        ${prod.highlights.map(h => `<li>${h}</li>`).join('')}
      </ul>
    </div>

    <!-- Action Buttons -->
    <div style="display: flex; gap: 16px;">
      <button id="add-to-cart-btn" class="btn-primary" style="flex: 1; justify-content: center; padding: 16px; font-size: 16px;">Buy Now</button>
      <button id="add-wishlist-btn" class="btn-secondary" style="padding: 16px 24px; font-size: 16px;">♥ Add to Wishlist</button>
    </div>
  `;

  grid.appendChild(leftCol);
  grid.appendChild(rightCol);
  wrapper.appendChild(breadcrumb);
  wrapper.appendChild(grid);
  container.appendChild(wrapper);

  // Buy Now Modal Trigger
  rightCol.querySelector('#add-to-cart-btn').addEventListener('click', () => {
    openCheckoutModal(prod);
  });

  return container;
}

function openCheckoutModal(prod) {
  const modalOverlay = document.createElement('div');
  modalOverlay.className = 'modal-overlay';

  const modal = document.createElement('div');
  modal.className = 'modal-card';
  modal.innerHTML = `
    <button class="modal-close-btn">&times;</button>
    <div style="text-align: center;">
      <div style="font-size: 40px; margin-bottom: 12px;">🛍️</div>
      <h3 style="font-size: 22px; font-weight:700; margin-bottom: 6px;">Added to Cart</h3>
      <p style="font-size: 14px; color: #6b7280; margin-bottom: 20px;">You are purchasing <strong>${prod.name}</strong> for <strong>${prod.price}</strong></p>
      
      <div style="background: #f8fafc; padding: 16px; border-radius: 12px; text-align: left; font-size: 13px; margin-bottom: 24px;">
        <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
          <span>Subtotal</span>
          <strong>${prod.price}</strong>
        </div>
        <div style="display: flex; justify-content: space-between; margin-bottom: 8px; color: #16a34a;">
          <span>Express Delivery</span>
          <strong>FREE</strong>
        </div>
        <div style="display: flex; justify-content: space-between; font-weight:700; font-size: 15px; border-top: 1px dashed #cbd5e1; padding-top: 8px;">
          <span>Total Payable</span>
          <span>${prod.price}</span>
        </div>
      </div>

      <div style="display: flex; gap: 12px;">
        <button id="continue-shopping-btn" class="btn-secondary" style="flex:1;">Keep Shopping</button>
        <button id="go-to-checkout-btn" class="btn-primary" style="flex:1; justify-content: center;">Proceed to Checkout</button>
      </div>
    </div>
  `;

  modalOverlay.appendChild(modal);
  document.body.appendChild(modalOverlay);

  const close = () => modalOverlay.remove();
  modal.querySelector('.modal-close-btn').addEventListener('click', close);
  modal.querySelector('#continue-shopping-btn').addEventListener('click', close);
  modal.querySelector('#go-to-checkout-btn').addEventListener('click', () => {
    close();
    Router.navigateTo('estore');
  });
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) close();
  });
}
