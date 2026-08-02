/**
 * Dynamic JS Community Page
 * iQOO Official Gaming & Tech Community Hub.
 */
import { Router } from '../router.js';

export function renderCommunityPage() {
  const container = document.createElement('div');
  container.className = 'page-container';

  const hero = document.createElement('div');
  hero.className = 'page-hero-banner';
  hero.style.background = 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)';
  hero.innerHTML = `
    <h1 class="page-hero-title">iQOO Quest Community</h1>
    <p class="page-hero-desc">Connect with gamers, tech enthusiasts, and iQOO engineers. Share photography, gaming clips, and system feedback.</p>
  `;

  const wrapper = document.createElement('div');
  wrapper.className = 'content-grid-wrapper';
  wrapper.innerHTML = `
    <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 30px;">
      <!-- Forum Feed -->
      <div style="display: flex; flex-direction: column; gap: 20px;">
        <h3 style="font-size: 20px; font-weight: 700;">Trending Discussions</h3>

        <div style="background: white; padding: 24px; border-radius: 16px; box-shadow: var(--shadow-sm); cursor: pointer;" class="forum-card">
          <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
            <div style="width: 36px; height: 36px; border-radius: 50%; background: #ffe600; font-weight:700; display:flex; align-items:center; justify-content:center;">G</div>
            <div>
              <div style="font-weight: 600; font-size: 14px;">GamerPro_India</div>
              <div style="font-size: 12px; color: #9ca3af;">2 hours ago in #GamingPerformance</div>
            </div>
          </div>
          <h4 style="font-size: 18px; font-weight: 700; margin-bottom: 8px;">BGMI 120FPS Test on iQOO 15 Apex - Smooth as Butter!</h4>
          <p style="font-size: 14px; color: #4b5563; margin-bottom: 16px;">Tested the new Snapdragon 8 Elite Gen 5 on 2 hours continuous streaming. Thermals remained below 39°C with zero frame drops!</p>
          <div style="display: flex; gap: 20px; font-size: 13px; color: #6b7280;">
            <span>💬 142 Comments</span>
            <span>❤️ 890 Likes</span>
            <span>🔥 Featured</span>
          </div>
        </div>

        <div style="background: white; padding: 24px; border-radius: 16px; box-shadow: var(--shadow-sm); cursor: pointer;" class="forum-card">
          <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
            <div style="width: 36px; height: 36px; border-radius: 50%; background: #2563eb; color:white; font-weight:700; display:flex; align-items:center; justify-content:center;">O</div>
            <div>
              <div style="font-weight: 600; font-size: 14px;">OriginOS_Team</div>
              <div style="font-size: 12px; color: #9ca3af;">Official Announcement • 1 day ago</div>
            </div>
          </div>
          <h4 style="font-size: 18px; font-weight: 700; margin-bottom: 8px;">OriginOS 4 Beta Rollout Schedule & Feature Preview</h4>
          <p style="font-size: 14px; color: #4b5563; margin-bottom: 16px;">Check out the latest Atomic Widgets, customized game space overlay, and AI Battery Optimizations rolling out to Z & Neo series devices.</p>
          <div style="display: flex; gap: 20px; font-size: 13px; color: #6b7280;">
            <span>💬 320 Comments</span>
            <span>❤️ 1,420 Likes</span>
            <span>📌 Pinned</span>
          </div>
        </div>
      </div>

      <!-- Sidebar -->
      <div style="display: flex; flex-direction: column; gap: 20px;">
        <div style="background: white; padding: 24px; border-radius: 16px; box-shadow: var(--shadow-sm);">
          <h4 style="font-weight: 700; font-size: 16px; margin-bottom: 12px;">Community Stats</h4>
          <div style="display: flex; flex-direction: column; gap: 10px; font-size: 14px;">
            <div style="display:flex; justify-content:space-between;">
              <span style="color:#6b7280;">Registered Fans:</span>
              <strong>1.2M+</strong>
            </div>
            <div style="display:flex; justify-content:space-between;">
              <span style="color:#6b7280;">Daily Discussions:</span>
              <strong>4,500+</strong>
            </div>
            <div style="display:flex; justify-content:space-between;">
              <span style="color:#6b7280;">Contests Won:</span>
              <strong>350</strong>
            </div>
          </div>
          <button style="width: 100%; margin-top: 16px; background: #111827; color: white; padding: 10px; border-radius: 99px; font-weight: 600; font-size: 13px;">Create New Post</button>
        </div>
      </div>
    </div>
  `;

  container.appendChild(hero);
  container.appendChild(wrapper);
  return container;
}
