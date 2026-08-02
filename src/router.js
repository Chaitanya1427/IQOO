/**
 * Client-Side Dynamic SPA Router
 * Ensures every single link on the website is clickable and renders a new page view.
 */

export class Router {
  constructor(routes, defaultRoute = 'home') {
    this.routes = routes;
    this.defaultRoute = defaultRoute;
    this.currentRoute = null;

    // Listen for hash changes
    window.addEventListener('hashchange', () => this.handleRoute());
    window.addEventListener('DOMContentLoaded', () => this.handleRoute());
  }

  static navigateTo(path) {
    window.location.hash = path;
  }

  handleRoute() {
    let hash = window.location.hash.replace('#', '').trim();
    if (!hash) {
      hash = this.defaultRoute;
    }

    // Parse route params (e.g. product/z11-lite)
    let routeHandler = this.routes[hash];
    let params = {};

    if (!routeHandler) {
      // Check for parametric routes like product/:id
      const hashParts = hash.split('/');
      for (const pattern in this.routes) {
        const patternParts = pattern.split('/');
        if (patternParts.length === hashParts.length) {
          let match = true;
          let tempParams = {};
          for (let i = 0; i < patternParts.length; i++) {
            if (patternParts[i].startsWith(':')) {
              const paramName = patternParts[i].slice(1);
              tempParams[paramName] = hashParts[i];
            } else if (patternParts[i] !== hashParts[i]) {
              match = false;
              break;
            }
          }
          if (match) {
            routeHandler = this.routes[pattern];
            params = tempParams;
            break;
          }
        }
      }
    }

    // Fallback to home if unknown route
    if (!routeHandler) {
      routeHandler = this.routes[this.defaultRoute];
    }

    this.currentRoute = hash;

    // Scroll window to top on page navigation
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Mount page
    const appEl = document.getElementById('app-main-content');
    if (appEl) {
      appEl.innerHTML = '';
      const pageNode = routeHandler(params);
      if (pageNode) {
        appEl.appendChild(pageNode);
      }
    }

    // Update active nav state in Header
    this.updateActiveNavLinks(hash);
  }

  updateActiveNavLinks(currentHash) {
    const navLinks = document.querySelectorAll('[data-route]');
    navLinks.forEach(link => {
      const targetRoute = link.getAttribute('data-route');
      if (targetRoute === currentHash || (currentHash.startsWith('product') && targetRoute === 'products')) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }
}
