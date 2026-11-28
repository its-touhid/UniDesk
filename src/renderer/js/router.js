/**
 * UniDesk - Pure Vanilla JavaScript SPA Router
 * Zero external frameworks. Hash-based client-side routing.
 */

import { DashboardView } from '../dashboard/dashboard.js';
import { AcademicsView } from '../academics/academics.js';
import { StudyView } from '../study/study.js';
import { DesktopToolsView } from '../desktop-tools/desktop-tools.js';
import { FocusView } from '../focus/focus.js';
import { CampusLifeView } from '../campus-life/campus-life.js';

class Router {
  constructor() {
    this.routes = {
      '#dashboard': DashboardView,
      '#academics': AcademicsView,
      '#study': StudyView,
      '#desktop-tools': DesktopToolsView,
      '#focus': FocusView,
      '#campus-life': CampusLifeView
    };

    this.defaultRoute = '#dashboard';
    this.container = null;
    this.headerTitle = null;
    this.headerBreadcrumbs = null;
  }

  /**
   * Initializes router listeners and loads current route.
   */
  init(containerId = 'view-container') {
    this.container = document.getElementById(containerId);
    this.headerTitle = document.getElementById('header-title');
    this.headerBreadcrumbs = document.getElementById('header-breadcrumbs');

    if (!this.container) {
      console.error(`Router error: Container #${containerId} not found.`);
      return;
    }

    // Listen to hash changes
    window.addEventListener('hashchange', () => this.handleRoute());

    // Listen to sidebar nav click events
    document.querySelectorAll('.nav-link[data-route]').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetRoute = link.getAttribute('data-route');
        this.navigate(targetRoute);
      });
    });

    // Initial route handling
    this.handleRoute();
  }

  /**
   * Navigates to a route hash.
   */
  navigate(route) {
    if (!route.startsWith('#')) {
      route = `#${route}`;
    }
    window.location.hash = route;
  }

  /**
   * Handles route changes, updates UI states and invokes view life-cycles.
   */
  async handleRoute() {
    let currentHash = window.location.hash || this.defaultRoute;

    if (!this.routes[currentHash]) {
      console.warn(`Route ${currentHash} not found, redirecting to ${this.defaultRoute}`);
      currentHash = this.defaultRoute;
      window.location.hash = this.defaultRoute;
    }

    const view = this.routes[currentHash];

    // Update active nav links in sidebar
    this.updateActiveNav(currentHash);

    // Update Header titles
    if (this.headerTitle && view.title) {
      this.headerTitle.textContent = view.title;
    }
    if (this.headerBreadcrumbs && view.breadcrumbs) {
      this.headerBreadcrumbs.textContent = view.breadcrumbs;
    }

    // Render View Content
    try {
      this.container.innerHTML = `
        <div style="display: flex; align-items: center; justify-content: center; height: 200px;">
          <div style="font-size: var(--text-sm); color: var(--text-muted); font-family: var(--font-mono);">
            Loading workspace view...
          </div>
        </div>
      `;

      const html = await view.render();
      this.container.innerHTML = html;

      // Invoke afterRender hook if present
      if (typeof view.afterRender === 'function') {
        view.afterRender();
      }
    } catch (err) {
      console.error(`Failed to render view for ${currentHash}:`, err);
      this.container.innerHTML = `
        <div class="card" style="border-color: var(--danger);">
          <h2 style="color: var(--danger); margin-bottom: 8px;">View Render Error</h2>
          <p style="color: var(--text-secondary); font-size: var(--text-sm);">${err.message}</p>
        </div>
      `;
    }
  }

  /**
   * Highlights the active link in the sidebar
   */
  updateActiveNav(activeHash) {
    document.querySelectorAll('.nav-link[data-route]').forEach(link => {
      const linkRoute = link.getAttribute('data-route');
      if (linkRoute === activeHash) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }
}

export const router = new Router();
