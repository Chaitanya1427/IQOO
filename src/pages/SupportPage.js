/**
 * Dynamic JS Support Page
 * Interactive Service Center Locator, Spare Parts Calculator, IMEI Checker, and Hotline info.
 */
import { Router } from '../router.js';

export function renderSupportPage() {
  const container = document.createElement('div');
  container.className = 'page-container';

  const hero = document.createElement('div');
  hero.className = 'page-hero-banner';
  hero.style.background = 'linear-gradient(135deg, #111827 0%, #1f2937 100%)';
  hero.innerHTML = `
    <h1 class="page-hero-title">iQOO Official Service & Support</h1>
    <p class="page-hero-desc">24/7 Helpline: 1800-572-4700 | Authorized Service Centers & Spare Parts Pricing</p>
  `;

  const wrapper = document.createElement('div');
  wrapper.className = 'content-grid-wrapper';
  wrapper.innerHTML = `
    <!-- Support Quick Tools -->
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px; margin-bottom: 50px;">
      
      <div style="background: white; padding: 32px; border-radius: 20px; box-shadow: var(--shadow-sm); cursor: pointer;" id="support-tool-service">
        <div style="font-size: 36px; margin-bottom: 12px;">📍</div>
        <h3 style="font-size: 20px; font-weight: 700; margin-bottom: 8px;">Service Center Locator</h3>
        <p style="font-size: 13.5px; color: #6b7280;">Find official iQOO authorized repair centers near your pin code.</p>
      </div>

      <div style="background: white; padding: 32px; border-radius: 20px; box-shadow: var(--shadow-sm); cursor: pointer;" id="support-tool-imei">
        <div style="font-size: 36px; margin-bottom: 12px;">🔍</div>
        <h3 style="font-size: 20px; font-weight: 700; margin-bottom: 8px;">IMEI Authentication</h3>
        <p style="font-size: 13.5px; color: #6b7280;">Verify genuine device origin, warranty period, and regional activation.</p>
      </div>

      <div style="background: white; padding: 32px; border-radius: 20px; box-shadow: var(--shadow-sm); cursor: pointer;" id="support-tool-parts">
        <div style="font-size: 36px; margin-bottom: 12px;">💰</div>
        <h3 style="font-size: 20px; font-weight: 700; margin-bottom: 8px;">Spare Parts Pricing</h3>
        <p style="font-size: 13.5px; color: #6b7280;">Transparent cost breakdown for out-of-warranty screen, battery & motherboard replacement.</p>
      </div>
    </div>

    <!-- FAQ Section -->
    <div style="background: white; padding: 40px; border-radius: 20px; box-shadow: var(--shadow-sm);">
      <h3 style="font-size: 24px; font-weight: 700; margin-bottom: 24px;">Frequently Asked Questions</h3>
      
      <div style="display: flex; flex-direction: column; gap: 16px;">
        <details style="border-bottom: 1px solid #e5e7eb; padding-bottom: 16px; cursor: pointer;">
          <summary style="font-size: 16px; font-weight: 600; color: #111827;">How do I claim student discount on iQOO phones?</summary>
          <p style="font-size: 14px; color: #4b5563; margin-top: 10px;">Visit our Student Program page, authenticate using your college ID or SheerID, and claim instant discount coupons up to ₹2,500.</p>
        </details>

        <details style="border-bottom: 1px solid #e5e7eb; padding-bottom: 16px; cursor: pointer;">
          <summary style="font-size: 16px; font-weight: 600; color: #111827;">What is the warranty period for iQOO smartphones?</summary>
          <p style="font-size: 14px; color: #4b5563; margin-top: 10px;">All iQOO smartphones come with 1 Year Manufacturer Warranty for the handset and 6 Months Warranty for in-box accessories (Charger & Cable).</p>
        </details>

        <details style="padding-bottom: 16px; cursor: pointer;">
          <summary style="font-size: 16px; font-weight: 600; color: #111827;">Where is the nearest authorized iQOO service center?</summary>
          <p style="font-size: 14px; color: #4b5563; margin-top: 10px;">We have over 650+ service centers nationwide across India. Enter your pincode in the Service Center Locator above to view operating hours.</p>
        </details>
      </div>
    </div>
  `;

  wrapper.querySelector('#support-tool-service').addEventListener('click', () => Router.navigateTo('service-center'));
  wrapper.querySelector('#support-tool-imei').addEventListener('click', () => Router.navigateTo('imei-auth'));
  wrapper.querySelector('#support-tool-parts').addEventListener('click', () => Router.navigateTo('spare-parts'));

  container.appendChild(hero);
  container.appendChild(wrapper);
  return container;
}
