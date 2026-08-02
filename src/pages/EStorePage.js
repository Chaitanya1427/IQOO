/**
 * Dynamic JS E-Store Page
 * Features exclusive online store deals, student discount banners, trade-in program, and cart summary.
 */
import { Router } from '../router.js';

export function renderEStorePage() {
  const container = document.createElement('div');
  container.className = 'page-container';

  const hero = document.createElement('div');
  hero.className = 'page-hero-banner';
  hero.style.background = 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)';
  hero.innerHTML = `
    <span style="background:#ffe600; color:#111827; font-weight:700; font-size:12px; padding:4px 12px; border-radius:99px; display:inline-block; margin-bottom:12px;">OFFICIAL IQOO E-STORE</span>
    <h1 class="page-hero-title">Exclusive Store Offers & Student Benefits</h1>
    <p class="page-hero-desc">Enjoy up to ₹5,000 instant bank discount + 12 Months No Cost EMI + Free Express Delivery.</p>
  `;

  const wrapper = document.createElement('div');
  wrapper.className = 'content-grid-wrapper';
  wrapper.innerHTML = `
    <!-- Perks Grid -->
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 20px; margin-bottom: 40px;">
      <div style="background: white; padding: 24px; border-radius: 16px; box-shadow: var(--shadow-sm); display: flex; align-items: center; gap: 16px;">
        <div style="font-size: 32px;">⚡</div>
        <div>
          <h4 style="font-weight: 700; font-size: 16px;">Express Shipping</h4>
          <p style="font-size: 13px; color: #6b7280;">Delivered within 24-48 hours</p>
        </div>
      </div>
      <div style="background: white; padding: 24px; border-radius: 16px; box-shadow: var(--shadow-sm); display: flex; align-items: center; gap: 16px;">
        <div style="font-size: 32px;">💳</div>
        <div>
          <h4 style="font-weight: 700; font-size: 16px;">No Cost EMI</h4>
          <p style="font-size: 13px; color: #6b7280;">Up to 12 months EMI available</p>
        </div>
      </div>
      <div style="background: white; padding: 24px; border-radius: 16px; box-shadow: var(--shadow-sm); display: flex; align-items: center; gap: 16px;">
        <div style="font-size: 32px;">🔄</div>
        <div>
          <h4 style="font-weight: 700; font-size: 16px;">Exchange Bonus</h4>
          <p style="font-size: 13px; color: #6b7280;">Extra ₹3,000 value on old phones</p>
        </div>
      </div>
      <div style="background: white; padding: 24px; border-radius: 16px; box-shadow: var(--shadow-sm); display: flex; align-items: center; gap: 16px;">
        <div style="font-size: 32px;">🎓</div>
        <div>
          <h4 style="font-weight: 700; font-size: 16px;">Student Discount</h4>
          <p style="font-size: 13px; color: #6b7280;">Additional 5% off for students</p>
        </div>
      </div>
    </div>

    <!-- Store Products Showcase -->
    <h2 style="font-size: 24px; font-weight: 700; margin-bottom: 20px;">Hot Deals This Week</h2>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px;">
      <div class="product-card" id="estore-item-1">
        <div class="product-card-img-wrap">
          <img src="assets/iqoo_z11_hero.png" alt="iQOO Z11 Lite AI+">
        </div>
        <div class="product-card-body">
          <div class="product-card-title">iQOO Z11 Lite AI+</div>
          <div class="product-card-tagline">Comes with AI Camera & 6000mAh Battery</div>
          <div class="product-card-price-row">
            <span class="product-price">₹14,999</span>
            <button class="buy-btn-sm">Buy Now</button>
          </div>
        </div>
      </div>

      <div class="product-card" id="estore-item-2">
        <div class="product-card-img-wrap">
          <img src="assets/iqoo_15_apex.png" alt="iQOO 15 Apex">
        </div>
        <div class="product-card-body">
          <div class="product-card-title">iQOO 15 Apex Edition</div>
          <div class="product-card-tagline">Snapdragon® 8 Elite Gen 5</div>
          <div class="product-card-price-row">
            <span class="product-price">₹59,999</span>
            <button class="buy-btn-sm">Buy Now</button>
          </div>
        </div>
      </div>

      <div class="product-card" id="estore-item-3">
        <div class="product-card-img-wrap">
          <img src="assets/iqoo_tws_1e.png" alt="iQOO TWS 1e">
        </div>
        <div class="product-card-body">
          <div class="product-card-title">iQOO TWS 1e Earbuds</div>
          <div class="product-card-tagline">30dB Active Noise Cancellation</div>
          <div class="product-card-price-row">
            <span class="product-price">₹1,899</span>
            <button class="buy-btn-sm">Buy Now</button>
          </div>
        </div>
      </div>
    </div>
  `;

  wrapper.querySelector('#estore-item-1').addEventListener('click', () => Router.navigateTo('product/z11-lite'));
  wrapper.querySelector('#estore-item-2').addEventListener('click', () => Router.navigateTo('product/15-apex'));
  wrapper.querySelector('#estore-item-3').addEventListener('click', () => Router.navigateTo('product/tws-1e'));

  container.appendChild(hero);
  container.appendChild(wrapper);
  return container;
}
