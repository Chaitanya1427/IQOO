/**
 * Dynamic JS Header Component
 * Implements light font weight, small font size header links, responsive mobile menu,
 * and search/profile modals.
 */
import { Router } from '../router.js';

export function createHeader() {
  const header = document.createElement('header');
  header.className = 'iqoo-header';

  // Logo
  const logo = document.createElement('div');
  logo.className = 'header-logo';
  logo.innerHTML = 'iQOO<span>.</span>';
  logo.addEventListener('click', () => Router.navigateTo('home'));

  // Nav Menu
  const nav = document.createElement('nav');
  nav.className = 'header-nav';
  nav.id = 'header-nav-menu';

  const menuItems = [
    { label: 'Home', route: 'home' },
    { label: 'Products', route: 'products' },
    { label: 'E-Store', route: 'estore' },
    { label: 'Community', route: 'community' },
    { label: 'OriginOS', route: 'originos' },
    { label: 'Support', route: 'support' },
    { label: 'About iQOO', route: 'about' },
    { label: 'Student Program', route: 'student' },
    { label: 'iQOO Live', route: 'live' }
  ];

  menuItems.forEach(item => {
    const link = document.createElement('a');
    link.className = 'nav-link';
    link.textContent = item.label;
    link.setAttribute('data-route', item.route);
    link.addEventListener('click', (e) => {
      e.preventDefault();
      Router.navigateTo(item.route);
      // Close mobile menu if open
      nav.classList.remove('mobile-active');
    });
    nav.appendChild(link);
  });

  // Action Icons
  const actions = document.createElement('div');
  actions.className = 'header-actions';

  // Search Icon Button
  const searchBtn = document.createElement('button');
  searchBtn.className = 'icon-btn';
  searchBtn.ariaLabel = 'Search';
  searchBtn.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="11" cy="11" r="8"></circle>
      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </svg>
  `;
  searchBtn.addEventListener('click', () => openSearchModal());

  // Profile Icon Button
  const profileBtn = document.createElement('button');
  profileBtn.className = 'icon-btn';
  profileBtn.ariaLabel = 'Account';
  profileBtn.innerHTML = `
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>
  `;
  profileBtn.addEventListener('click', () => openProfileModal());

  // Mobile Hamburger Toggle
  const mobileToggle = document.createElement('button');
  mobileToggle.className = 'mobile-menu-btn icon-btn';
  mobileToggle.ariaLabel = 'Toggle navigation';
  mobileToggle.innerHTML = `
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <line x1="3" y1="6" x2="21" y2="6"></line>
      <line x1="3" y1="12" x2="21" y2="12"></line>
      <line x1="3" y1="18" x2="21" y2="18"></line>
    </svg>
  `;
  mobileToggle.addEventListener('click', () => {
    nav.classList.toggle('mobile-active');
  });

  actions.appendChild(searchBtn);
  actions.appendChild(profileBtn);
  actions.appendChild(mobileToggle);

  header.appendChild(logo);
  header.appendChild(nav);
  header.appendChild(actions);

  return header;
}

// Modal helper functions
function openSearchModal() {
  const modalOverlay = document.createElement('div');
  modalOverlay.className = 'modal-overlay';

  const modal = document.createElement('div');
  modal.className = 'modal-card';
  modal.innerHTML = `
    <button class="modal-close-btn">&times;</button>
    <h3 style="font-size: 22px; font-weight:700; margin-bottom: 20px;">Search iQOO Store</h3>
    <div style="display: flex; gap: 10px; margin-bottom: 24px;">
      <input type="text" id="search-input-field" placeholder="Search for iQOO 15 Apex, Z11 Lite, TWS..." style="flex:1; padding: 12px 18px; border-radius: 99px; border: 1px solid #d1d5db; font-size: 15px; outline: none;">
      <button id="search-submit-btn" style="background: #111827; color: white; border-radius: 99px; padding: 12px 24px; font-weight: 500;">Search</button>
    </div>
    <div style="font-size: 13px; color: #6b7280;">Popular Searches:</div>
    <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-top: 10px;">
      <span class="filter-chip" data-search="z11-lite">iQOO Z11 Lite</span>
      <span class="filter-chip" data-search="15-apex">iQOO 15 Apex</span>
      <span class="filter-chip" data-search="15r">iQOO 15R</span>
      <span class="filter-chip" data-search="tws-1e">iQOO TWS 1e</span>
    </div>
  `;

  modalOverlay.appendChild(modal);
  document.body.appendChild(modalOverlay);

  const close = () => modalOverlay.remove();
  modal.querySelector('.modal-close-btn').addEventListener('click', close);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) close();
  });

  const searchInput = modal.querySelector('#search-input-field');
  const executeSearch = (query) => {
    close();
    Router.navigateTo(`products?query=${encodeURIComponent(query)}`);
  };

  modal.querySelector('#search-submit-btn').addEventListener('click', () => {
    executeSearch(searchInput.value || 'iQOO');
  });

  modal.querySelectorAll('[data-search]').forEach(chip => {
    chip.addEventListener('click', () => {
      const targetId = chip.getAttribute('data-search');
      close();
      Router.navigateTo(`product/${targetId}`);
    });
  });
}

function openProfileModal() {
  const modalOverlay = document.createElement('div');
  modalOverlay.className = 'modal-overlay';

  const modal = document.createElement('div');
  modal.className = 'modal-card';
  modal.innerHTML = `
    <button class="modal-close-btn">&times;</button>
    <div style="text-align: center; padding: 10px 0;">
      <div style="width: 60px; height: 60px; border-radius: 50%; background: #f3f4f6; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 16px; font-size: 24px;">👤</div>
      <h3 style="font-size: 22px; font-weight:700; margin-bottom: 6px;">Sign in to iQOO Account</h3>
      <p style="font-size: 14px; color: #6b7280; margin-bottom: 24px;">Manage orders, track repairs, and enjoy student discounts.</p>
      
      <div style="display: flex; flex-direction: column; gap: 12px; text-align: left;">
        <div>
          <label style="font-size: 13px; font-weight: 500; color: #374151;">Mobile Number / Email</label>
          <input type="text" placeholder="Enter phone or email" style="width: 100%; padding: 12px; border-radius: 8px; border: 1px solid #d1d5db; margin-top: 4px; outline: none;">
        </div>
        <button style="background: #111827; color: white; padding: 14px; border-radius: 99px; font-weight: 600; margin-top: 10px;">Send OTP / Continue</button>
      </div>
      
      <div style="margin-top: 20px; font-size: 13px; color: #6b7280; display: flex; justify-content: space-around;">
        <a href="#orders" class="profile-quick-link" style="color: #2563eb;">My Orders</a>
        <a href="#support" class="profile-quick-link" style="color: #2563eb;">Service Status</a>
        <a href="#student" class="profile-quick-link" style="color: #2563eb;">Student Discount</a>
      </div>
    </div>
  `;

  modalOverlay.appendChild(modal);
  document.body.appendChild(modalOverlay);

  const close = () => modalOverlay.remove();
  modal.querySelector('.modal-close-btn').addEventListener('click', close);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) close();
  });

  modal.querySelectorAll('.profile-quick-link').forEach(link => {
    link.addEventListener('click', () => close());
  });
}
