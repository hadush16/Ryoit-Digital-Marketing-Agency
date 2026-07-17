/**
 * RYOIT Theme Toggle Utility
 * Handles dark/light theme switching with localStorage persistence
 * and system preference detection (prefers-color-scheme).
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'ryoit-theme';
  const LIGHT = 'light';
  const DARK = 'dark';

  /**
   * Determine the initial theme:
   * 1. Check localStorage for a saved preference
   * 2. Fall back to system preference (prefers-color-scheme)
   * 3. Default to dark
   */
  function getInitialTheme() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === LIGHT || saved === DARK) return saved;

    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      return LIGHT;
    }
    return DARK;
  }

  /**
   * Apply theme to the document
   */
  function applyTheme(theme) {
    if (theme === LIGHT) {
      document.body.setAttribute('data-theme', 'light');
    } else {
      document.body.removeAttribute('data-theme');
    }
    updateToggleIcon(theme);
  }

  /**
   * Update the toggle button icon (sun for dark mode, moon for light mode)
   */
  function updateToggleIcon(theme) {
    const toggleBtn = document.getElementById('theme-toggle');
    if (!toggleBtn) return;

    const icon = toggleBtn.querySelector('i');
    if (!icon) return;

    if (theme === LIGHT) {
      icon.className = 'bi bi-moon-stars-fill';
      toggleBtn.setAttribute('aria-label', 'Switch to dark theme');
      toggleBtn.title = 'Switch to Dark Mode';
    } else {
      icon.className = 'bi bi-sun-fill';
      toggleBtn.setAttribute('aria-label', 'Switch to light theme');
      toggleBtn.title = 'Switch to Light Mode';
    }
  }

  /**
   * Get current theme from DOM state
   */
  function getCurrentTheme() {
    return document.body.getAttribute('data-theme') === 'light' ? LIGHT : DARK;
  }

  /**
   * Toggle between themes
   */
  function toggleTheme() {
    const current = getCurrentTheme();
    const next = current === DARK ? LIGHT : DARK;
    applyTheme(next);
    localStorage.setItem(STORAGE_KEY, next);
  }

  /**
   * Initialize on DOM ready
   */
  function init() {
    // Apply initial theme immediately
    const initialTheme = getInitialTheme();
    applyTheme(initialTheme);

    // Bind toggle button
    const toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', function (e) {
        e.preventDefault();
        toggleTheme();
      });
    }

    // Listen for system preference changes
    if (window.matchMedia) {
      window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', function (e) {
        // Only auto-switch if user hasn't manually set a preference
        if (!localStorage.getItem(STORAGE_KEY)) {
          applyTheme(e.matches ? LIGHT : DARK);
        }
      });
    }
  }

  // Run as early as possible to prevent flash
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
