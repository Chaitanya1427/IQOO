/**
 * Dynamic JS OriginOS Page
 * Showcases OriginOS UI elements, Atomic Components, and Game Space 3.0.
 */
import { Router } from '../router.js';

export function renderOriginOSPage() {
  const container = document.createElement('div');
  container.className = 'page-container';

  const hero = document.createElement('div');
  hero.className = 'page-hero-banner';
  hero.style.background = 'linear-gradient(135deg, #0284c7 0%, #0f172a 100%)';
  hero.innerHTML = `
    <span style="border: 1px solid #7dd3fc; color: #7dd3fc; font-size: 12px; font-weight: 600; padding: 4px 12px; border-radius: 99px; display: inline-block; margin-bottom: 12px;">SYSTEM ARCHITECTURE</span>
    <h1 class="page-hero-title">OriginOS 4 — Redefining Smoothness</h1>
    <p class="page-hero-desc">Powered by Ultra-Fast Animation Engine, Atomic Components, and Custom Game Space 3.0.</p>
  `;

  const wrapper = document.createElement('div');
  wrapper.className = 'content-grid-wrapper';
  wrapper.innerHTML = `
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px;">
      <div style="background: white; padding: 32px; border-radius: 20px; box-shadow: var(--shadow-sm);">
        <div style="font-size: 40px; margin-bottom: 16px;">⚛️</div>
        <h3 style="font-size: 20px; font-weight: 700; margin-bottom: 10px;">Atomic Components</h3>
        <p style="font-size: 14px; color: #6b7280; line-height: 1.6;">Access live flight tracking, real-time delivery status, and media control directly from home screen widgets without launching apps.</p>
      </div>

      <div style="background: white; padding: 32px; border-radius: 20px; box-shadow: var(--shadow-sm);">
        <div style="font-size: 40px; margin-bottom: 16px;">⚡</div>
        <h3 style="font-size: 20px; font-weight: 700; margin-bottom: 10px;">Ultra-Smooth Engine</h3>
        <p style="font-size: 14px; color: #6b7280; line-height: 1.6;">Dual-threaded parallel rendering eliminates frame stutters, guaranteeing 60-month lag-free certified experience.</p>
      </div>

      <div style="background: white; padding: 32px; border-radius: 20px; box-shadow: var(--shadow-sm);">
        <div style="font-size: 40px; margin-bottom: 16px;">🎮</div>
        <h3 style="font-size: 20px; font-weight: 700; margin-bottom: 10px;">Game Space 3.0</h3>
        <p style="font-size: 14px; color: #6b7280; line-height: 1.6;">Custom voice changer, Monster Mode CPU boost, 4D Game Vibration, and bypass charging to prevent overheating.</p>
      </div>
    </div>

    <!-- Supported Devices -->
    <div style="margin-top: 50px; background: white; padding: 36px; border-radius: 20px; box-shadow: var(--shadow-sm);">
      <h3 style="font-size: 22px; font-weight: 700; margin-bottom: 16px;">OriginOS 4 Rollout Plan</h3>
      <div style="display: flex; flex-wrap: wrap; gap: 12px;">
        <span class="filter-chip active" id="chip-15r">iQOO 15R (Pre-installed)</span>
        <span class="filter-chip active" id="chip-15apex">iQOO 15 Apex (Pre-installed)</span>
        <span class="filter-chip" id="chip-z11">iQOO Z11 Lite</span>
        <span class="filter-chip" id="chip-z10">iQOO Z10 Lite</span>
      </div>
    </div>
  `;

  wrapper.querySelector('#chip-15r').addEventListener('click', () => Router.navigateTo('product/15r'));
  wrapper.querySelector('#chip-15apex').addEventListener('click', () => Router.navigateTo('product/15-apex'));
  wrapper.querySelector('#chip-z11').addEventListener('click', () => Router.navigateTo('product/z11-lite'));
  wrapper.querySelector('#chip-z10').addEventListener('click', () => Router.navigateTo('product/z10-lite'));

  container.appendChild(hero);
  container.appendChild(wrapper);
  return container;
}
