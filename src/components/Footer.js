/**
 * Dynamic JS Footer Component
 * Full matching layout with screenshot 5, featuring interactive links for every section.
 */
import { Router } from '../router.js';

export function createFooter() {
  const footer = document.createElement('footer');
  footer.className = 'iqoo-footer';

  const container = document.createElement('div');
  container.className = 'footer-content';

  // Column 1: Purchase Online
  const col1 = document.createElement('div');
  col1.innerHTML = `
    <h4 class="footer-column-title">Purchase Online</h4>
    <ul class="footer-links-list">
      <li class="footer-link-item" data-route="orders">My orders</li>
      <li class="footer-link-item" data-route="privacy-estore">Privacy Terms for E-Store</li>
      <li class="footer-link-item" data-route="payment-terms">Payment Terms and Policies</li>
    </ul>
  `;

  // Column 2: Support
  const col2 = document.createElement('div');
  col2.innerHTML = `
    <h4 class="footer-column-title">Support</h4>
    <ul class="footer-links-list">
      <li class="footer-link-item" data-route="faqs">FAQs</li>
      <li class="footer-link-item" data-route="service-center">Service Center</li>
      <li class="footer-link-item" data-route="imei-auth">IMEI Authentication</li>
      <li class="footer-link-item" data-route="spare-parts">Query of spare parts price</li>
    </ul>
  `;

  // Column 3: About iQOO
  const col3 = document.createElement('div');
  col3.innerHTML = `
    <h4 class="footer-column-title">About iQOO</h4>
    <ul class="footer-links-list">
      <li class="footer-link-item" data-route="about">Info</li>
      <li class="footer-link-item" data-route="terms">Terms and Conditions</li>
      <li class="footer-link-item" data-route="equal-opportunity">Equal Opportunity Policy</li>
    </ul>
  `;

  // Column 4: Hotline & Socials
  const col4 = document.createElement('div');
  col4.className = 'contact-box';
  col4.innerHTML = `
    <div style="font-size: 13px; color: #9ca3af; display: flex; align-items: center; gap: 6px;">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
      24*7
    </div>
    <div class="hotline-number" data-route="support">1800-572-4700</div>
    <div class="contact-channel" data-route="whatsapp">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
      Whatsapp (24*7)
    </div>
    <div class="contact-channel" data-route="email">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>
      Email us (Reply in 24h)
    </div>
    <div style="margin-top: 10px; font-size: 13px; color: #ffffff; font-weight: 500;">Follow us</div>
    <div class="social-links">
      <div class="social-icon-btn" data-route="social-x" title="Twitter/X">𝕏</div>
      <div class="social-icon-btn" data-route="social-ig" title="Instagram">📷</div>
      <div class="social-icon-btn" data-route="social-fb" title="Facebook">f</div>
      <div class="social-icon-btn" data-route="social-yt" title="YouTube">▶</div>
    </div>
  `;

  container.appendChild(col1);
  container.appendChild(col2);
  container.appendChild(col3);
  container.appendChild(col4);

  // Footer Bottom Copyright & Legal
  const bottom = document.createElement('div');
  bottom.className = 'footer-bottom';
  bottom.innerHTML = `
    <div>vivo Mobile India Pvt Ltd. All rights reserved.</div>
    <div class="legal-links">
      <span class="legal-link" data-route="cookies">Cookies Policy</span>
      <span>|</span>
      <span class="legal-link" data-route="warranty">Warranty Terms</span>
      <span>|</span>
      <span class="legal-link" data-route="privacy-support">Privacy Support</span>
    </div>
  `;

  footer.appendChild(container);
  footer.appendChild(bottom);

  // Attach event listeners to all interactive items
  footer.querySelectorAll('[data-route]').forEach(el => {
    el.addEventListener('click', () => {
      const route = el.getAttribute('data-route');
      Router.navigateTo(route);
    });
  });

  return footer;
}
