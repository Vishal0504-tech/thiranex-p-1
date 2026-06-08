/**
 * main.js - Global Portfolio JavaScript
 * Adheres strictly to WCAG 2.2 accessibility guidelines (focus management, keyboard traps, ARIA status changes)
 */

document.addEventListener('DOMContentLoaded', () => {
  initActiveNavigation();
  initMobileMenu();
  initThemeToggle();
  initScrollReveal();
});

/**
 * Marks the navigation link corresponding to the current page with aria-current="page".
 */
function initActiveNavigation() {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.site-nav a');
  
  navLinks.forEach(link => {
    // Get absolute link path vs current path
    const linkPath = new URL(link.href).pathname;
    
    // Check if the current pathname matches the link's pathname
    // Or if current pathname is '/' or empty, match with 'index.html'
    const isHome = currentPath === '/' || currentPath.endsWith('index.html') || currentPath === '';
    const linkIsHome = linkPath.endsWith('index.html') || linkPath === '/';

    if ((isHome && linkIsHome) || (currentPath.endsWith(linkPath) && !linkIsHome)) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

/**
 * Creates an accessible mobile menu drawer with focus trapping and key listeners.
 */
function initMobileMenu() {
  const toggleBtn = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  
  if (!toggleBtn || !nav) return;

  const navLinks = nav.querySelectorAll('a');
  // First and last focusable elements in mobile menu for focus trap
  const firstFocusable = toggleBtn;
  const lastFocusable = navLinks[navLinks.length - 1];

  let isOpen = false;

  function openMenu() {
    isOpen = true;
    nav.classList.add('is-open');
    toggleBtn.setAttribute('aria-expanded', 'true');
    toggleBtn.querySelector('.menu-icon-open').classList.add('sr-only');
    toggleBtn.querySelector('.menu-icon-close').classList.remove('sr-only');
    document.body.style.overflow = 'hidden'; // Prevent scrolling under the menu
    
    // Focus the first link in navigation after toggle button
    if (navLinks.length > 0) {
      setTimeout(() => navLinks[0].focus(), 100);
    }
  }

  function closeMenu() {
    isOpen = false;
    nav.classList.remove('is-open');
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.querySelector('.menu-icon-open').classList.remove('sr-only');
    toggleBtn.querySelector('.menu-icon-close').classList.add('sr-only');
    document.body.style.overflow = ''; // Restore body scroll
    toggleBtn.focus(); // Restore focus to the toggle button
  }

  toggleBtn.addEventListener('click', () => {
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Handle keyboard interaction (Escape to close, Tab to trap focus)
  document.addEventListener('keydown', (e) => {
    if (!isOpen) return;

    // Close menu on Escape key press
    if (e.key === 'Escape') {
      closeMenu();
      return;
    }

    // Keyboard Focus Trap inside the mobile nav drawer
    if (e.key === 'Tab') {
      // Check if we are on mobile display (navigation drawer is visible/active)
      if (window.innerWidth <= 768) {
        if (e.shiftKey) {
          // If shift-tabbing and focus is on first focusable element (toggleBtn), wrap to last
          if (document.activeElement === firstFocusable) {
            lastFocusable.focus();
            e.preventDefault();
          }
        } else {
          // If tabbing and focus is on last focusable element, wrap to first (toggleBtn)
          if (document.activeElement === lastFocusable) {
            firstFocusable.focus();
            e.preventDefault();
          }
        }
      }
    }
  });

  // Close the menu when clicking on a navigation link (useful for hash links or page navigation)
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        closeMenu();
      }
    });
  });
}

function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');

  if (!toggleBtn) return;

  const savedTheme = localStorage.getItem('theme');

  if (savedTheme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
    toggleBtn.textContent = '🌙';
  }

  toggleBtn.addEventListener('click', () => {
    const currentTheme =
      document.documentElement.getAttribute('data-theme');

    if (currentTheme === 'light') {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('theme', 'dark');
      toggleBtn.textContent = '☀️';
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');
      toggleBtn.textContent = '🌙';
    }
  });
}

function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    },
    {
      threshold: 0.15
    }
  );

  reveals.forEach(item => observer.observe(item));
}