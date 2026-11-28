/**
 * UniDesk - Main Renderer Process Entry Point (renderer.js)
 * Handles Theme Toggle, System Clock, Storage Diagnostics, and SPA Router Initialization.
 */

import { router } from './js/router.js';

class App {
  constructor() {
    this.currentTheme = localStorage.getItem('unidesk_theme') || 'dark';
  }

  async init() {
    this.setupTheme();
    this.setupClock();
    await this.setupDiagnostics();
    router.init('view-container');
  }

  setupTheme() {
    document.documentElement.setAttribute('data-theme', this.currentTheme);
    this.updateThemeButton();

    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', async () => {
        this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', this.currentTheme);
        localStorage.setItem('unidesk_theme', this.currentTheme);
        this.updateThemeButton();

        if (window.electronAPI) {
          try {
            const settings = (await window.electronAPI.storage.get('settings')) || {};
            settings.theme = this.currentTheme;
            await window.electronAPI.storage.set('settings', settings);
          } catch (e) {
            console.error('Failed to persist theme to database.json:', e);
          }
        }
      });
    }
  }

  updateThemeButton() {
    const iconSpan = document.getElementById('theme-icon');
    const labelSpan = document.getElementById('theme-label');
    if (!iconSpan || !labelSpan) return;

    if (this.currentTheme === 'dark') {
      iconSpan.innerHTML = `
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="5"/>
          <line x1="12" y1="1" x2="12" y2="3"/>
          <line x1="12" y1="21" x2="12" y2="23"/>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
          <line x1="1" y1="12" x2="3" y2="12"/>
          <line x1="21" y1="12" x2="23" y2="12"/>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
        </svg>
      `;
      labelSpan.textContent = 'Switch to Light';
    } else {
      iconSpan.innerHTML = `
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
        </svg>
      `;
      labelSpan.textContent = 'Switch to Dark';
    }
  }

  setupClock() {
    const clockEl = document.getElementById('header-clock');
    if (!clockEl) return;

    const updateTime = () => {
      const now = new Date();
      const options = {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      };
      clockEl.textContent = now.toLocaleDateString(undefined, options);
    };

    updateTime();
    setInterval(updateTime, 1000 * 30);
  }

  async setupDiagnostics() {
    if (!window.electronAPI) return;

    try {
      const settings = await window.electronAPI.storage.get('settings');
      if (settings) {
        const nameEl = document.getElementById('sidebar-user-name');
        const roleEl = document.getElementById('sidebar-user-role');
        if (nameEl && settings.studentName) nameEl.textContent = settings.studentName;
        if (roleEl) {
          roleEl.textContent = `${settings.shortUni || 'BAUST'} • ${settings.batch || '21st'} (${settings.levelTerm || 'Level-2, Term-I'})`;
        }
      }
    } catch (err) {
      console.error('Error fetching diagnostics:', err);
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const app = new App();
  app.init();
});
