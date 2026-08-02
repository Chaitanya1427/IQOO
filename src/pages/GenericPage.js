/**
 * Dynamic Generic Page Engine
 * Generates tailored views for all secondary navigation & footer routes so EVERY link lands on a new page.
 */
import { Router } from '../router.js';

const genericPagesContent = {
  'about': {
    title: 'About iQOO',
    tagline: 'I Quest On and On',
    bannerBg: 'linear-gradient(135deg, #111827 0%, #374151 100%)',
    bodyHTML: `
      <div style="background: white; padding: 40px; border-radius: 20px; box-shadow: var(--shadow-sm); line-height: 1.8;">
        <h2 style="font-size: 24px; font-weight: 700; margin-bottom: 16px;">Our Brand Philosophy</h2>
        <p style="color: #4b5563; margin-bottom: 20px;">iQOO, a premium smartphone brand, stands for "I Quest On and On". Born with a DNA of performance and speed, iQOO targets tech-savvy youth and hardcore mobile gamers who demand uncompromised speed, extreme battery performance, and top-tier thermal engineering.</p>
        
        <h3 style="font-size: 20px; font-weight: 700; margin-top: 30px; margin-bottom: 12px;">Innovation Milestones</h3>
        <ul style="color: #4b5563; padding-left: 20px; font-size: 15px;">
          <li>First brand in India to introduce 200W Ultra FlashCharge technology.</li>
          <li>Official smartphone partner for BMW M Motorsport.</li>
          <li>Pioneered dual-chip technology combining Snapdragon flagships with custom Supercomputing Chip Q1/Q2.</li>
        </ul>
      </div>
    `
  },
  'student': {
    title: 'iQOO Student Program',
    tagline: 'Exclusive 5% Extra Off + Free Earbuds for Students',
    bannerBg: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    bodyHTML: `
      <div style="background: white; padding: 40px; border-radius: 20px; box-shadow: var(--shadow-sm); text-align: center;">
        <div style="font-size: 48px; margin-bottom: 16px;">🎓</div>
        <h2 style="font-size: 26px; font-weight: 800; margin-bottom: 10px;">Verify Student Identity with SheerID</h2>
        <p style="color: #6b7280; max-width: 500px; margin: 0 auto 28px auto;">Unlock instant discount coupons applicable on iQOO Z11 Lite, iQOO 15R, and iQOO 15 Apex series.</p>
        
        <div style="max-width: 400px; margin: 0 auto; display: flex; flex-direction: column; gap: 16px;">
          <input type="text" placeholder="College Email (.edu / .ac.in)" style="padding: 14px; border-radius: 8px; border: 1px solid #d1d5db; outline: none;">
          <button style="background: #111827; color: white; padding: 14px; border-radius: 99px; font-weight: 600;">Verify & Claim Coupon</button>
        </div>
      </div>
    `
  },
  'live': {
    title: 'iQOO Live Streams & Launch Events',
    tagline: 'Watch Global Keynotes, esports Championships & Unboxings Live',
    bannerBg: 'linear-gradient(135deg, #dc2626 0%, #991b1b 100%)',
    bodyHTML: `
      <div style="background: white; padding: 40px; border-radius: 20px; box-shadow: var(--shadow-sm); text-align: center;">
        <div style="background: #000000; border-radius: 16px; aspect-ratio: 16/9; display: flex; flex-direction: column; align-items: center; justify-content: center; color: white; margin-bottom: 24px;">
          <div style="font-size: 56px; margin-bottom: 12px;">🔴</div>
          <h3 style="font-size: 24px; font-weight: 700;">iQOO 15 Series Global Launch Keynote</h3>
          <p style="color: #9ca3af; font-size: 14px; margin-top: 6px;">Live Stream Replay • 2.4M Viewers</p>
        </div>
        <button style="background: #dc2626; color: white; padding: 12px 32px; border-radius: 99px; font-weight: 600;">Set Reminder for Next Event</button>
      </div>
    `
  },
  'orders': {
    title: 'My Orders & Order Tracking',
    tagline: 'Track shipment status, download invoices, and initiate returns',
    bannerBg: 'linear-gradient(135deg, #1f2937 0%, #111827 100%)',
    bodyHTML: `
      <div style="background: white; padding: 40px; border-radius: 20px; box-shadow: var(--shadow-sm);">
        <h3 style="font-size: 20px; font-weight: 700; margin-bottom: 16px;">Track Order Status</h3>
        <div style="display: flex; gap: 12px; max-width: 500px; margin-bottom: 30px;">
          <input type="text" placeholder="Enter Order ID (e.g. IQOO-98421)" style="flex: 1; padding: 12px; border-radius: 8px; border: 1px solid #d1d5db; outline: none;">
          <button style="background: #111827; color: white; padding: 12px 24px; border-radius: 8px; font-weight: 600;">Track</button>
        </div>
        <div style="font-size: 14px; color: #6b7280;">No recent purchases found. Need help? Contact customer care at <strong>1800-572-4700</strong>.</div>
      </div>
    `
  },
  'faqs': {
    title: 'Frequently Asked Questions',
    tagline: 'Answers to common questions about products, delivery, and warranty',
    bannerBg: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
    bodyHTML: `
      <div style="background: white; padding: 40px; border-radius: 20px; box-shadow: var(--shadow-sm); line-height: 1.8;">
        <h3 style="font-size: 20px; font-weight: 700; margin-bottom: 16px;">General FAQs</h3>
        <p><strong>Q: Is cash on delivery available?</strong><br>A: Yes, COD is available for orders up to ₹20,000 across 18,000+ pincodes in India.</p>
        <hr style="margin: 20px 0; border: none; border-top: 1px solid #e5e7eb;">
        <p><strong>Q: What is the return policy?</strong><br>A: We offer a 7-day replacement guarantee for any manufacturing defects or damaged shipments.</p>
      </div>
    `
  },
  'service-center': {
    title: 'Authorized Service Center Locator',
    tagline: 'Locate 650+ official iQOO repair centers across India',
    bannerBg: 'linear-gradient(135deg, #10b981 0%, #047857 100%)',
    bodyHTML: `
      <div style="background: white; padding: 40px; border-radius: 20px; box-shadow: var(--shadow-sm);">
        <h3 style="font-size: 20px; font-weight: 700; margin-bottom: 16px;">Search by State / Pincode</h3>
        <div style="display: flex; gap: 12px; max-width: 500px; margin-bottom: 30px;">
          <input type="text" placeholder="Enter Pincode (e.g. 110001 or 560001)" style="flex: 1; padding: 12px; border-radius: 8px; border: 1px solid #d1d5db; outline: none;">
          <button style="background: #047857; color: white; padding: 12px 24px; border-radius: 8px; font-weight: 600;">Find Centers</button>
        </div>
        <div style="background: #f8fafc; padding: 20px; border-radius: 12px; border-left: 4px solid #047857;">
          <strong style="font-size: 16px; color: #111827;">iQOO Flagship Service Hub - New Delhi</strong>
          <p style="font-size: 13.5px; color: #4b5563; margin-top: 6px;">Connaught Place Block B, Shop 14 • Timings: 10:00 AM - 7:00 PM (Open 7 Days)</p>
        </div>
      </div>
    `
  },
  'imei-auth': {
    title: 'IMEI Device Authentication',
    tagline: 'Verify official brand warranty and device genuineness',
    bannerBg: 'linear-gradient(135deg, #6366f1 0%, #4338ca 100%)',
    bodyHTML: `
      <div style="background: white; padding: 40px; border-radius: 20px; box-shadow: var(--shadow-sm);">
        <h3 style="font-size: 20px; font-weight: 700; margin-bottom: 12px;">Enter 15-Digit IMEI Number</h3>
        <p style="font-size: 13.5px; color: #6b7280; margin-bottom: 20px;">Dial *#06# on your device to view your IMEI 1 / IMEI 2 barcode number.</p>
        <div style="display: flex; gap: 12px; max-width: 500px;">
          <input type="text" placeholder="Enter 15-Digit IMEI" style="flex: 1; padding: 12px; border-radius: 8px; border: 1px solid #d1d5db; outline: none;">
          <button style="background: #4338ca; color: white; padding: 12px 24px; border-radius: 8px; font-weight: 600;">Authenticate</button>
        </div>
      </div>
    `
  },
  'spare-parts': {
    title: 'Spare Parts Price Directory',
    tagline: 'Transparent pricing for out-of-warranty screen, battery and camera modules',
    bannerBg: 'linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)',
    bodyHTML: `
      <div style="background: white; padding: 40px; border-radius: 20px; box-shadow: var(--shadow-sm);">
        <h3 style="font-size: 20px; font-weight: 700; margin-bottom: 20px;">Estimated Part Replacement Costs</h3>
        <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 14px;">
          <thead>
            <tr style="background: #f3f4f6; border-bottom: 2px solid #e5e7eb;">
              <th style="padding: 12px;">Model</th>
              <th style="padding: 12px;">Screen Display</th>
              <th style="padding: 12px;">Battery Unit</th>
              <th style="padding: 12px;">Main Motherboard</th>
            </tr>
          </thead>
          <tbody>
            <tr style="border-bottom: 1px solid #e5e7eb;">
              <td style="padding: 12px; font-weight:600;">iQOO Z11 Lite</td>
              <td style="padding: 12px;">₹3,200</td>
              <td style="padding: 12px;">₹1,450</td>
              <td style="padding: 12px;">₹6,800</td>
            </tr>
            <tr style="border-bottom: 1px solid #e5e7eb;">
              <td style="padding: 12px; font-weight:600;">iQOO 15R</td>
              <td style="padding: 12px;">₹6,900</td>
              <td style="padding: 12px;">₹1,950</td>
              <td style="padding: 12px;">₹16,500</td>
            </tr>
            <tr>
              <td style="padding: 12px; font-weight:600;">iQOO 15 Apex</td>
              <td style="padding: 12px;">₹9,800</td>
              <td style="padding: 12px;">₹2,400</td>
              <td style="padding: 12px;">₹22,000</td>
            </tr>
          </tbody>
        </table>
      </div>
    `
  },
  'terms': {
    title: 'Terms & Conditions',
    tagline: 'Legal terms governing website usage, product sales and warranties',
    bannerBg: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
    bodyHTML: `
      <div style="background: white; padding: 40px; border-radius: 20px; box-shadow: var(--shadow-sm); line-height: 1.8; color: #4b5563;">
        <h3 style="font-size: 20px; font-weight: 700; color: #111827; margin-bottom: 12px;">Website Terms of Use</h3>
        <p>By accessing the iQOO website, you agree to comply with all applicable copyright laws, trademark protections, and consumer protection regulations of India.</p>
      </div>
    `
  },
  'equal-opportunity': {
    title: 'Equal Opportunity Policy',
    tagline: 'Commitment to non-discrimination, diversity, and inclusive workplace standards',
    bannerBg: 'linear-gradient(135deg, #0d9488 0%, #115e59 100%)',
    bodyHTML: `
      <div style="background: white; padding: 40px; border-radius: 20px; box-shadow: var(--shadow-sm); line-height: 1.8; color: #4b5563;">
        <h3 style="font-size: 20px; font-weight: 700; color: #111827; margin-bottom: 12px;">Inclusion Statement</h3>
        <p>vivo Mobile India / iQOO provides equal employment and growth opportunities without regard to race, religion, gender, age, disability, or background.</p>
      </div>
    `
  }
};

export function renderGenericPage(routeKey) {
  const content = genericPagesContent[routeKey] || {
    title: routeKey.replace('-', ' ').toUpperCase(),
    tagline: 'Official iQOO Store Information',
    bannerBg: 'linear-gradient(135deg, #1f2937 0%, #111827 100%)',
    bodyHTML: `
      <div style="background: white; padding: 40px; border-radius: 20px; box-shadow: var(--shadow-sm); text-align: center;">
        <h2 style="font-size: 24px; font-weight: 700; margin-bottom: 12px;">${routeKey.replace('-', ' ').toUpperCase()}</h2>
        <p style="color: #6b7280; max-width: 600px; margin: 0 auto 20px auto;">You are viewing the official page for ${routeKey}. For urgent queries, please call customer care at 1800-572-4700.</p>
        <button id="back-home-btn" class="btn-primary">Return to Homepage</button>
      </div>
    `
  };

  const container = document.createElement('div');
  container.className = 'page-container';

  const hero = document.createElement('div');
  hero.className = 'page-hero-banner';
  hero.style.background = content.bannerBg;
  hero.innerHTML = `
    <h1 class="page-hero-title">${content.title}</h1>
    <p class="page-hero-desc">${content.tagline}</p>
  `;

  const wrapper = document.createElement('div');
  wrapper.className = 'content-grid-wrapper';
  wrapper.innerHTML = content.bodyHTML;

  const backBtn = wrapper.querySelector('#back-home-btn');
  if (backBtn) {
    backBtn.addEventListener('click', () => Router.navigateTo('home'));
  }

  container.appendChild(hero);
  container.appendChild(wrapper);
  return container;
}
