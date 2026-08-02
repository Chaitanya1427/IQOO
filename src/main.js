/**
 * Main JavaScript Application Entry Point
 * Orchestrates dynamic DOM mounting, global style injection, and route handling.
 */
import { injectGlobalStyles } from './styles.js';
import { createHeader } from './components/Header.js';
import { createFooter } from './components/Footer.js';
import { createFloatingActions } from './components/FloatingActions.js';
import { Router } from './router.js';

import { renderHomePage } from './pages/HomePage.js';
import { renderProductsPage } from './pages/ProductsPage.js';
import { renderProductDetailPage } from './pages/ProductDetailPage.js';
import { renderEStorePage } from './pages/EStorePage.js';
import { renderCommunityPage } from './pages/CommunityPage.js';
import { renderOriginOSPage } from './pages/OriginOSPage.js';
import { renderSupportPage } from './pages/SupportPage.js';
import { renderGenericPage } from './pages/GenericPage.js';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Inject Dynamic CSS System
  injectGlobalStyles();

  // 2. Initialize App Layout Container
  const appContainer = document.getElementById('app');
  appContainer.innerHTML = '';

  // Header
  const header = createHeader();
  appContainer.appendChild(header);

  // Main Content View Slot
  const mainContent = document.createElement('main');
  mainContent.id = 'app-main-content';
  mainContent.className = 'main-content';
  appContainer.appendChild(mainContent);

  // Footer
  const footer = createFooter();
  appContainer.appendChild(footer);

  // Floating Assistant & Scroll-to-Top Widget
  const floatingWidget = createFloatingActions();
  appContainer.appendChild(floatingWidget);

  // 3. Register All Dynamic Page Routes
  const routes = {
    'home': () => renderHomePage(),
    'products': () => renderProductsPage(),
    'product/:id': (params) => renderProductDetailPage(params),
    'estore': () => renderEStorePage(),
    'community': () => renderCommunityPage(),
    'originos': () => renderOriginOSPage(),
    'support': () => renderSupportPage(),
    'about': () => renderGenericPage('about'),
    'student': () => renderGenericPage('student'),
    'live': () => renderGenericPage('live'),
    'orders': () => renderGenericPage('orders'),
    'faqs': () => renderGenericPage('faqs'),
    'service-center': () => renderGenericPage('service-center'),
    'imei-auth': () => renderGenericPage('imei-auth'),
    'spare-parts': () => renderGenericPage('spare-parts'),
    'terms': () => renderGenericPage('terms'),
    'equal-opportunity': () => renderGenericPage('equal-opportunity'),
    'privacy-estore': () => renderGenericPage('privacy-estore'),
    'payment-terms': () => renderGenericPage('payment-terms'),
    'privacy-support': () => renderGenericPage('privacy-support'),
    'cookies': () => renderGenericPage('cookies'),
    'warranty': () => renderGenericPage('warranty'),
    'whatsapp': () => renderGenericPage('whatsapp'),
    'email': () => renderGenericPage('email'),
    'social-x': () => renderGenericPage('social-x'),
    'social-ig': () => renderGenericPage('social-ig'),
    'social-fb': () => renderGenericPage('social-fb'),
    'social-yt': () => renderGenericPage('social-yt')
  };

  // Start Router
  new Router(routes, 'home');
});
