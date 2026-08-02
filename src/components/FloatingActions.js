/**
 * Dynamic Floating Action Buttons (Customer Assistant + Back to Top)
 * Appears on bottom-right of viewport as seen in iQOO reference designs.
 */
import { Router } from '../router.js';

export function createFloatingActions() {
  const container = document.createElement('div');
  container.className = 'floating-actions';

  // Assistant Bot Button
  const assistantBtn = document.createElement('button');
  assistantBtn.className = 'floating-btn';
  assistantBtn.title = 'Customer Support Assistant';
  assistantBtn.innerHTML = `
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
      <circle cx="9" cy="10" r="1"></circle>
      <circle cx="15" cy="10" r="1"></circle>
    </svg>
  `;
  assistantBtn.addEventListener('click', () => {
    Router.navigateTo('support');
  });

  // Scroll to Top Button
  const scrollTopBtn = document.createElement('button');
  scrollTopBtn.className = 'floating-btn';
  scrollTopBtn.title = 'Scroll to Top';
  scrollTopBtn.innerHTML = `
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="18 15 12 9 6 15"></polyline>
    </svg>
  `;
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  container.appendChild(assistantBtn);
  container.appendChild(scrollTopBtn);

  return container;
}
