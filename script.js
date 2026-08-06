/**
 * ============================================================
 * JARVIS_X - Main Application Script
 * Version: 1.0.0
 * Description: Complete production-ready JavaScript for JARVIS_X AI website
 * ============================================================
 */

// ============================================================
// 1. STRICT MODE & DOM READY
// ============================================================
'use strict';

document.addEventListener('DOMContentLoaded', function() {
  'use strict';

  // ============================================================
  // 2. NAVIGATION SYSTEM
  // ============================================================
  
  /**
   * Page navigation map - defines all routes and their corresponding HTML files
   */
  const routes = {
    'home': 'index.html',
    'index': 'index.html',
    'login': 'login.html',
    'signup': 'signup.html',
    'register': 'register.html',
    'forgot-password': 'forgot-password.html',
    'forgotpassword': 'forgot-password.html',
    'otp': 'otp.html',
    'dashboard': 'dashboard.html',
    'profile': 'profile.html',
    'settings': 'settings.html',
    'download': 'download.html',
    'faq': 'faq.html',
    'privacy': 'privacy.html',
    'terms': 'terms.html',
    'contact': 'contact.html',
    'about': 'about.html',
    'features': 'features.html',
    'pricing': 'pricing.html',
    'docs': 'docs.html',
    '404': '404.html'
  };

  /**
   * Navigate to a specific page with loading animation
   * @param {string} page - The page identifier or URL
   * @param {boolean} showLoading - Whether to show loading animation
   */
  function navigateTo(page, showLoading = true) {
    // Get the actual URL from routes or use the page directly if it's a full URL
    let url = routes[page] || page;
    
    // Ensure .html extension for relative pages
    if (!url.includes('.html') && !url.includes('http') && !url.includes('//')) {
      url = url + '.html';
    }
    
    // If showLoading is true, show loading animation
    if (showLoading) {
      showLoadingAnimation(function() {
        window.location.href = url;
      });
    } else {
      window.location.href = url;
    }
  }

  /**
   * Show loading animation before navigation
   * @param {Function} callback - Function to execute after loading animation
   */
  function showLoadingAnimation(callback) {
    // Check if loading screen already exists
    let loadingScreen = document.getElementById('loading-screen');
    
    // If no loading screen exists, create one dynamically
    if (!loadingScreen) {
      loadingScreen = createLoadingScreen();
    }
    
    // Show the loading screen
    loadingScreen.style.display = 'flex';
    loadingScreen.style.opacity = '1';
    
    // Animate the loading bar
    const loadingBar = loadingScreen.querySelector('.loading-bar-fill');
    const loadingPercentage = loadingScreen.querySelector('.loading-percentage');
    const loadingStatus = loadingScreen.querySelector('.loading-status');
    
    let progress = 0;
    const statusMessages = [
      'Loading page...',
      'Preparing interface...',
      'Almost there...'
    ];
    let msgIndex = 0;
    
    const interval = setInterval(function() {
      progress += Math.random() * 8 + 5;
      if (progress > 100) progress = 100;
      
      if (loadingBar) loadingBar.style.width = progress + '%';
      if (loadingPercentage) loadingPercentage.textContent = Math.round(progress) + '%';
      
      // Update status message
      if (loadingStatus && progress < 100) {
        const newIndex = Math.min(Math.floor(progress / 33), statusMessages.length - 1);
        if (newIndex !== msgIndex) {
          msgIndex = newIndex;
          loadingStatus.innerHTML = '<i class="fas fa-spinner fa-pulse"></i> ' + statusMessages[msgIndex];
        }
      }
      
      if (progress >= 100) {
        clearInterval(interval);
        // Execute callback after a short delay
        setTimeout(function() {
          if (callback) callback();
        }, 300);
      }
    }, 100);
  }

  /**
   * Create a loading screen dynamically if one doesn't exist
   * @returns {HTMLElement} The loading screen element
   */
  function createLoadingScreen() {
    const loadingScreen = document.createElement('div');
    loadingScreen.id = 'loading-screen';
    loadingScreen.style.cssText = `
      position: fixed;
      inset: 0;
      z-index: 99999;
      background: #050A14;
      display: none;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      transition: opacity 0.5s ease;
    `;
    
    loadingScreen.innerHTML = `
      <div style="text-align:center;">
        <div style="width:80px;height:80px;border-radius:50%;background:radial-gradient(circle at 30% 30%, #00E5FF, #0077AA);box-shadow:0 0 60px #00E5FF,0 0 120px rgba(0,229,255,0.2);animation:pulseOrb 1.8s ease-in-out infinite,floatOrb 2.4s ease-in-out infinite;margin:0 auto 24px;display:flex;align-items:center;justify-content:center;">
          <i class="fas fa-microchip" style="font-size:2.6rem;color:white;filter:drop-shadow(0 0 20px #00E5FF);"></i>
        </div>
        <div style="font-family:'Orbitron',monospace;font-weight:800;font-size:2.4rem;background:linear-gradient(135deg,#EAF6FF 0%,#7FE8FF 80%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px;">
          JARVIS<span style="color:#00E5FF;-webkit-text-fill-color:#00E5FF;background:none;">_X</span>
        </div>
        <div class="loading-status" style="color:#8EBBC6;font-size:0.9rem;font-weight:500;min-height:28px;margin-bottom:20px;letter-spacing:0.02em;">
          <i class="fas fa-spinner fa-pulse"></i> Loading page...
        </div>
        <div style="width:320px;max-width:80vw;height:4px;background:rgba(255,255,255,0.05);border-radius:4px;overflow:hidden;position:relative;">
          <div class="loading-bar-fill" style="height:100%;width:0%;background:linear-gradient(90deg,#00E5FF,#7FE8FF);border-radius:4px;transition:width 0.3s ease;box-shadow:0 0 20px rgba(0,229,255,0.3);"></div>
        </div>
        <div class="loading-percentage" style="color:#4D6A75;font-family:'Orbitron',monospace;font-size:0.85rem;margin-top:12px;letter-spacing:0.05em;">0%</div>
      </div>
    `;
    
    // Add keyframe animations
    const style = document.createElement('style');
    style.textContent = `
      @keyframes pulseOrb {
        0%, 100% { transform: scale(1); box-shadow: 0 0 60px #00E5FF, 0 0 120px rgba(0,229,255,0.2); }
        50% { transform: scale(1.04); box-shadow: 0 0 80px #7FE8FF, 0 0 160px rgba(127,232,255,0.3); }
      }
      @keyframes floatOrb {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-10px); }
      }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(loadingScreen);
    return loadingScreen;
  }

  // ============================================================
  // 3. BUTTON DETECTION & CONNECTION
  // ============================================================

  /**
   * Connect all buttons to navigation system
   * Automatically detects buttons by id, class, data attributes, and text content
   */
  function connectAllButtons() {
    // Get all buttons and anchor tags that look like buttons
    const buttonSelectors = [
      'button',
      'a.btn',
      'a.btn-nav',
      'a.btn-hero',
      'a.btn-primary',
      'a.btn-secondary',
      'a.btn-action',
      '[role="button"]',
      '.btn',
      '.btn-primary',
      '.btn-secondary',
      '.btn-hero',
      '.btn-nav',
      '.btn-action',
      '.btn-download',
      '.btn-pricing',
      '.btn-submit',
      '.btn-faq',
      '.btn-error',
      '.btn-settings',
      '.btn-progress'
    ];
    
    const elements = document.querySelectorAll(buttonSelectors.join(','));
    
    elements.forEach(function(element) {
      // Skip elements that already have click listeners or are disabled
      if (element.dataset.navConnected) return;
      if (element.disabled) return;
      
      // Determine the target page
      let targetPage = null;
      
      // Check data attributes first
      if (element.dataset.page) {
        targetPage = element.dataset.page;
      } else if (element.dataset.href) {
        targetPage = element.dataset.href;
      } else if (element.dataset.target) {
        targetPage = element.dataset.target;
      } else if (element.dataset.link) {
        targetPage = element.dataset.link;
      }
      
      // Check href attribute for anchor tags
      if (!targetPage && element.tagName === 'A' && element.getAttribute('href')) {
        const href = element.getAttribute('href');
        // Only process internal links
        if (href.startsWith('#') || href.startsWith('javascript:')) {
          // Skip anchor links and javascript: links
        } else if (href.includes('.html') || href === '/' || href === './') {
          targetPage = href;
        } else {
          // Check if it matches a route
          const routeKey = href.toLowerCase().replace(/[^a-z0-9-]/g, '');
          if (routes[routeKey]) {
            targetPage = routes[routeKey];
          } else if (routes[href]) {
            targetPage = routes[href];
          }
        }
      }
      
      // Check id
      if (!targetPage && element.id) {
        const id = element.id.toLowerCase();
        // Check if id matches any route or page name
        if (routes[id]) {
          targetPage = routes[id];
        } else if (id.includes('login')) {
          targetPage = 'login.html';
        } else if (id.includes('signup') || id.includes('register')) {
          targetPage = 'register.html';
        } else if (id.includes('forgot')) {
          targetPage = 'forgot-password.html';
        } else if (id.includes('otp')) {
          targetPage = 'otp.html';
        } else if (id.includes('home') || id.includes('index')) {
          targetPage = 'index.html';
        }
      }
      
      // Check class
      if (!targetPage && element.className) {
        const classes = element.className.split(' ');
        for (let i = 0; i < classes.length; i++) {
          const cls = classes[i].toLowerCase();
          if (routes[cls]) {
            targetPage = routes[cls];
            break;
          }
        }
      }
      
      // Check text content for common navigation patterns
      if (!targetPage) {
        const text = element.textContent.trim().toLowerCase();
        
        // Map text to pages
        const textMap = {
          'home': 'index.html',
          'login': 'login.html',
          'sign in': 'login.html',
          'log in': 'login.html',
          'signup': 'register.html',
          'sign up': 'register.html',
          'register': 'register.html',
          'create account': 'register.html',
          'forgot password': 'forgot-password.html',
          'reset password': 'forgot-password.html',
          'otp': 'otp.html',
          'verify': 'otp.html',
          'dashboard': 'dashboard.html',
          'profile': 'profile.html',
          'settings': 'settings.html',
          'download': 'download.html',
          'faq': 'faq.html',
          'privacy': 'privacy.html',
          'terms': 'terms.html',
          'contact': 'contact.html',
          'about': 'about.html',
          'features': 'features.html',
          'pricing': 'pricing.html',
          'docs': 'docs.html',
          'documentation': 'docs.html'
        };
        
        // Check if text matches any known page
        for (const [key, value] of Object.entries(textMap)) {
          if (text.includes(key)) {
            targetPage = value;
            break;
          }
        }
      }
      
      // If we found a target page, connect the click event
      if (targetPage) {
        // Store the target page on the element
        element.dataset.targetPage = targetPage;
        element.dataset.navConnected = 'true';
        
        // Remove existing click listeners by cloning (to prevent duplicates)
        const newElement = element.cloneNode(true);
        element.parentNode.replaceChild(newElement, element);
        
        // Add click listener to the new element
        newElement.addEventListener('click', function(e) {
          // Prevent default behavior for anchor tags and buttons
          e.preventDefault();
          
          // Check if this is a form submit button
          if (this.type === 'submit') {
            // Let form validation handle it
            const form = this.closest('form');
            if (form) {
              // Trigger form validation
              const isValid = form.checkValidity();
              if (!isValid) {
                // Show validation errors
                form.reportValidity();
                return;
              }
            }
          }
          
          // Get the target page from the stored data
          const page = this.dataset.targetPage || targetPage;
          
          // If it's a form submit button and form is valid, or regular button
          if (this.type !== 'submit' || (this.closest('form') && this.closest('form').checkValidity())) {
            navigateTo(page);
          }
        });
        
        // Preserve the target page on the new element
        newElement.dataset.targetPage = targetPage;
        newElement.dataset.navConnected = 'true';
      }
    });
  }

  // ============================================================
  // 4. FORM HANDLING
  // ============================================================

  /**
   * Handle form submissions with validation
   */
  function setupFormHandling() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(function(form) {
      // Skip forms that already have listeners
      if (form.dataset.formConnected) return;
      form.dataset.formConnected = 'true';
      
      form.addEventListener('submit', function(e) {
        // Check if the form is valid
        if (!this.checkValidity()) {
          e.preventDefault();
          this.reportValidity();
          return;
        }
        
        // Check if the form has a submit button with a target page
        const submitBtn = this.querySelector('button[type="submit"], input[type="submit"]');
        if (submitBtn && submitBtn.dataset.targetPage) {
          e.preventDefault();
          // Show a success message or loading animation before navigating
          const targetPage = submitBtn.dataset.targetPage;
          
          // Show success toast
          showToast('Form submitted successfully!', 'success');
          
          // Navigate after a delay
          setTimeout(function() {
            navigateTo(targetPage);
          }, 1000);
        }
      });
      
      // Real-time validation for inputs
      const inputs = form.querySelectorAll('input, textarea, select');
      inputs.forEach(function(input) {
        input.addEventListener('blur', function() {
          // Validate on blur
          if (this.required && !this.value.trim()) {
            this.classList.add('error');
          } else if (this.type === 'email' && this.value.trim() && !isValidEmail(this.value)) {
            this.classList.add('error');
          } else {
            this.classList.remove('error');
          }
        });
        
        input.addEventListener('input', function() {
          // Clear error state on input
          if (this.classList.contains('error')) {
            if (this.required && !this.value.trim()) {
              // Still invalid
            } else if (this.type === 'email' && this.value.trim() && !isValidEmail(this.value)) {
              // Still invalid
            } else {
              this.classList.remove('error');
            }
          }
        });
      });
    });
  }

  /**
   * Validate email address
   * @param {string} email - Email to validate
   * @returns {boolean} True if valid
   */
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // ============================================================
  // 5. TOAST NOTIFICATION SYSTEM
  // ============================================================

  /**
   * Show a toast notification
   * @param {string} message - Message to display
   * @param {string} type - Type of toast (success, error, info, warning)
   */
  function showToast(message, type = 'info') {
    // Remove existing toasts
    const existingToasts = document.querySelectorAll('.toast-notification');
    existingToasts.forEach(function(toast) {
      toast.remove();
    });
    
    // Create toast element
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    
    const colors = {
      success: '#00FF99',
      error: '#FF4C4C',
      info: '#00E5FF',
      warning: '#FFB800'
    };
    
    const icons = {
      success: 'fa-check-circle',
      error: 'fa-exclamation-circle',
      info: 'fa-info-circle',
      warning: 'fa-exclamation-triangle'
    };
    
    toast.style.cssText = `
      position: fixed;
      bottom: 24px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 9999;
      background: rgba(10, 18, 32, 0.95);
      backdrop-filter: blur(18px) saturate(180%);
      -webkit-backdrop-filter: blur(18px) saturate(180%);
      border: 1px solid ${colors[type]};
      border-radius: 16px;
      padding: 16px 28px;
      color: #EAF6FF;
      font-family: 'Inter', sans-serif;
      font-size: 0.95rem;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.8);
      display: flex;
      align-items: center;
      gap: 12px;
      opacity: 0;
      transform: translateX(-50%) translateY(20px);
      transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
      max-width: 90vw;
    `;
    
    toast.innerHTML = `
      <i class="fas ${icons[type]}" style="color:${colors[type]};font-size:1.2rem;"></i>
      <span>${message}</span>
      <button onclick="this.parentElement.remove()" style="background:transparent;border:none;color:#4D6A75;cursor:pointer;font-size:1rem;padding:4px;margin-left:4px;">
        <i class="fas fa-times"></i>
      </button>
    `;
    
    document.body.appendChild(toast);
    
    // Trigger animation
    setTimeout(function() {
      toast.style.opacity = '1';
      toast.style.transform = 'translateX(-50%) translateY(0)';
    }, 50);
    
    // Auto dismiss after 5 seconds
    setTimeout(function() {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(-50%) translateY(20px)';
      setTimeout(function() {
        toast.remove();
      }, 400);
    }, 5000);
  }

  // ============================================================
  // 6. PWA INSTALLATION
  // ============================================================

  /**
   * Setup PWA installation button
   */
  function setupPWAInstallation() {
    let deferredPrompt = null;
    
    // Check if app is already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      // App is already installed, hide install button
      document.querySelectorAll('.install-app-btn, .pwa-install-btn').forEach(function(btn) {
        btn.style.display = 'none';
      });
      return;
    }
    
    // Listen for beforeinstallprompt event
    window.addEventListener('beforeinstallprompt', function(e) {
      // Prevent Chrome 67+ from automatically showing the prompt
      e.preventDefault();
      // Store the event for later use
      deferredPrompt = e;
      
      // Show the install button
      document.querySelectorAll('.install-app-btn, .pwa-install-btn').forEach(function(btn) {
        btn.style.display = 'inline-flex';
        btn.disabled = false;
      });
    });
    
    // Handle install button clicks
    document.querySelectorAll('.install-app-btn, .pwa-install-btn').forEach(function(btn) {
      btn.addEventListener('click', async function() {
        if (!deferredPrompt) {
          showToast('App installation is not available at this time.', 'warning');
          return;
        }
        
        // Show the installation prompt
        deferredPrompt.prompt();
        
        // Wait for the user to respond to the prompt
        const result = await deferredPrompt.userChoice;
        
        if (result.outcome === 'accepted') {
          showToast('App installed successfully! 🎉', 'success');
          document.querySelectorAll('.install-app-btn, .pwa-install-btn').forEach(function(b) {
            b.style.display = 'none';
          });
        } else {
          showToast('Installation cancelled.', 'info');
        }
        
        // Clear the deferred prompt
        deferredPrompt = null;
      });
    });
    
    // Listen for app installed event
    window.addEventListener('appinstalled', function() {
      showToast('App installed successfully! 🎉', 'success');
      document.querySelectorAll('.install-app-btn, .pwa-install-btn').forEach(function(btn) {
        btn.style.display = 'none';
      });
    });
  }

  // ============================================================
  // 7. OFFLINE/ONLINE STATUS
  // ============================================================

  /**
   * Monitor online/offline status and notify users
   */
  function setupOfflineDetection() {
    // Create status indicator
    const indicator = document.createElement('div');
    indicator.id = 'connection-status';
    indicator.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 9998;
      padding: 8px 16px;
      text-align: center;
      font-size: 0.85rem;
      font-weight: 500;
      font-family: 'Inter', sans-serif;
      transform: translateY(-100%);
      transition: transform 0.4s cubic-bezier(0.23, 1, 0.32, 1);
      display: none;
    `;
    document.body.appendChild(indicator);
    
    function updateConnectionStatus() {
      const isOnline = navigator.onLine;
      const indicatorEl = document.getElementById('connection-status');
      
      if (isOnline) {
        indicatorEl.style.display = 'block';
        indicatorEl.style.background = 'rgba(0, 255, 153, 0.08)';
        indicatorEl.style.color = '#00FF99';
        indicatorEl.style.borderBottom = '1px solid rgba(0, 255, 153, 0.1)';
        indicatorEl.textContent = '🟢 Back online.';
        indicatorEl.style.transform = 'translateY(0)';
        
        // Hide after 3 seconds
        setTimeout(function() {
          indicatorEl.style.transform = 'translateY(-100%)';
          setTimeout(function() {
            indicatorEl.style.display = 'none';
          }, 400);
        }, 3000);
      } else {
        indicatorEl.style.display = 'block';
        indicatorEl.style.background = 'rgba(255, 76, 76, 0.08)';
        indicatorEl.style.color = '#FF4C4C';
        indicatorEl.style.borderBottom = '1px solid rgba(255, 76, 76, 0.1)';
        indicatorEl.textContent = '🔴 You are offline. Some features may be unavailable.';
        indicatorEl.style.transform = 'translateY(0)';
      }
    }
    
    // Listen for online/offline events
    window.addEventListener('online', updateConnectionStatus);
    window.addEventListener('offline', updateConnectionStatus);
    
    // Check initial status
    if (!navigator.onLine) {
      setTimeout(updateConnectionStatus, 500);
    }
    
    // Add manual check function
    window.checkConnection = function() {
      updateConnectionStatus();
    };
  }

  // ============================================================
  // 8. SMOOTH SCROLL FOR ANCHOR LINKS
  // ============================================================

  /**
   * Setup smooth scrolling for anchor links
   */
  function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
      // Skip if it has a data-page attribute (navigation)
      if (anchor.dataset.page || anchor.dataset.target) return;
      
      anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          const navbar = document.querySelector('.navbar');
          const navbarHeight = navbar ? navbar.offsetHeight : 0;
          const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight - 20;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
          
          // Update URL without scrolling
          history.pushState(null, '', targetId);
        }
      });
    });
  }

  // ============================================================
  // 9. BUTTON RIPPLE EFFECT
  // ============================================================

  /**
   * Add ripple effect to buttons
   */
  function setupRippleEffect() {
    document.querySelectorAll('.btn, .btn-primary, .btn-secondary, .btn-hero, .btn-nav, .btn-action, .btn-download, .btn-pricing, .btn-submit').forEach(function(button) {
      button.addEventListener('click', function(e) {
        const rect = this.getBoundingClientRect();
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        const size = Math.max(rect.width, rect.height);
        ripple.style.cssText = `
          position: absolute;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.25);
          width: ${size}px;
          height: ${size}px;
          left: ${e.clientX - rect.left - size / 2}px;
          top: ${e.clientY - rect.top - size / 2}px;
          transform: scale(0);
          animation: rippleAnim 0.6s linear;
          pointer-events: none;
        `;
        
        // Add animation if not already defined
        if (!document.querySelector('#ripple-style')) {
          const style = document.createElement('style');
          style.id = 'ripple-style';
          style.textContent = `
            @keyframes rippleAnim {
              to { transform: scale(4); opacity: 0; }
            }
          `;
          document.head.appendChild(style);
        }
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(function() {
          ripple.remove();
        }, 600);
      });
    });
  }

  // ============================================================
  // 10. NAVBAR SCROLL EFFECT
  // ============================================================

  /**
   * Add scroll effect to navbar
   */
  function setupNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    window.addEventListener('scroll', function() {
      const scrollY = window.pageYOffset || document.documentElement.scrollTop;
      if (scrollY > 20) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  // ============================================================
  // 11. REVEAL ON SCROLL ANIMATION
  // ============================================================

  /**
   * Setup reveal on scroll animations
   */
  function setupRevealOnScroll() {
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    
    if (revealElements.length === 0) return;
    
    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(function(el) {
      observer.observe(el);
    });
  }

  // ============================================================
  // 12. MOBILE MENU HANDLING
  // ============================================================

  /**
   * Setup mobile menu toggle
   */
  function setupMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    
    if (!menuToggle || !navLinks) return;
    
    menuToggle.addEventListener('click', function() {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', isOpen);
      menuToggle.innerHTML = isOpen
        ? '<i class="fas fa-times" aria-hidden="true"></i>'
        : '<i class="fas fa-bars" aria-hidden="true"></i>';
    });
    
    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(function(link) {
      link.addEventListener('click', function() {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.innerHTML = '<i class="fas fa-bars" aria-hidden="true"></i>';
      });
    });
    
    // Close menu on Escape key
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.innerHTML = '<i class="fas fa-bars" aria-hidden="true"></i>';
        menuToggle.focus();
      }
    });
  }

  // ============================================================
  // 13. ACTIVE NAV LINK DETECTION
  // ============================================================

  /**
   * Highlight active navigation link based on current page
   */
  function setActiveNavLink() {
    const currentPath = window.location.pathname;
    const currentPage = currentPath.split('/').pop() || 'index.html';
    
    document.querySelectorAll('.nav-links a').forEach(function(link) {
      const href = link.getAttribute('href');
      if (href === currentPage || (currentPage === 'index.html' && href === 'index.html')) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  // ============================================================
  // 14. PASSWORD VISIBILITY TOGGLE
  // ============================================================

  /**
   * Setup password visibility toggles
   */
  function setupPasswordToggles() {
    document.querySelectorAll('.toggle-pwd').forEach(function(btn) {
      btn.addEventListener('click', function() {
        const input = this.parentElement.querySelector('input[type="password"], input[type="text"]');
        if (!input) return;
        
        const isPassword = input.type === 'password';
        input.type = isPassword ? 'text' : 'password';
        
        const icon = this.querySelector('i');
        if (icon) {
          icon.className = isPassword ? 'fas fa-eye-slash' : 'fas fa-eye';
        }
      });
    });
  }

  // ============================================================
  // 15. OTP AUTO-FOCUS
  // ============================================================

  /**
   * Setup OTP input auto-focus and navigation
   */
  function setupOTPInputs() {
    const otpInputs = document.querySelectorAll('.otp-input');
    if (otpInputs.length === 0) return;
    
    otpInputs.forEach(function(input, index) {
      input.addEventListener('input', function(e) {
        // Only allow numbers
        this.value = this.value.replace(/\D/g, '');
        if (this.value.length > 1) {
          this.value = this.value.slice(0, 1);
        }
        
        // Move to next input
        if (this.value && index < otpInputs.length - 1) {
          otpInputs[index + 1].focus();
        }
      });
      
      input.addEventListener('keydown', function(e) {
        // Move to previous input on backspace
        if (e.key === 'Backspace' && !this.value && index > 0) {
          otpInputs[index - 1].focus();
        }
        
        // Allow arrow navigation
        if (e.key === 'ArrowLeft' && index > 0) {
          e.preventDefault();
          otpInputs[index - 1].focus();
        }
        if (e.key === 'ArrowRight' && index < otpInputs.length - 1) {
          e.preventDefault();
          otpInputs[index + 1].focus();
        }
      });
      
      // Paste support
      input.addEventListener('paste', function(e) {
        e.preventDefault();
        const pasted = (e.clipboardData || window.clipboardData).getData('text');
        const digits = pasted.replace(/\D/g, '').slice(0, otpInputs.length);
        
        if (digits.length > 0) {
          const inputs = otpInputs;
          for (let i = 0; i < digits.length && i < inputs.length; i++) {
            inputs[i].value = digits[i];
          }
          // Focus the next empty input or the last one
          const nextIndex = Math.min(digits.length, inputs.length - 1);
          inputs[nextIndex].focus();
        }
      });
      
      // Auto-submit when all OTP fields are filled
      input.addEventListener('input', function() {
        const allFilled = Array.from(otpInputs).every(function(inp) {
          return inp.value.length === 1;
        });
        
        if (allFilled) {
          const form = this.closest('form');
          if (form) {
            // Submit the form after a small delay
            setTimeout(function() {
              const submitBtn = form.querySelector('button[type="submit"], input[type="submit"]');
              if (submitBtn) {
                submitBtn.click();
              } else {
                form.dispatchEvent(new Event('submit'));
              }
            }, 300);
          }
        }
      });
    });
    
    // Focus the first input on load
    setTimeout(function() {
      otpInputs[0].focus();
    }, 500);
  }

  // ============================================================
  // 16. PASSWORD STRENGTH METER
  // ============================================================

  /**
   * Setup password strength meter
   */
  function setupPasswordStrength() {
    const passwordInput = document.getElementById('password');
    const strengthBars = document.querySelectorAll('.strength-bar');
    const strengthLabel = document.getElementById('strengthLabel');
    
    if (!passwordInput || strengthBars.length === 0) return;
    
    passwordInput.addEventListener('input', function() {
      const value = this.value;
      let strength = 0;
      
      if (value.length >= 6) strength++;
      if (value.length >= 10) strength++;
      if (/[A-Z]/.test(value) && /[a-z]/.test(value)) strength++;
      if (/\d/.test(value)) strength++;
      if (/[^A-Za-z0-9]/.test(value)) strength++;
      
      const strengthClasses = ['weak', 'weak', 'medium', 'medium', 'strong'];
      const strengthLevels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];
      const strengthColors = ['#FF4C4C', '#FF4C4C', '#f0a500', '#00E5FF', '#00FF99'];
      
      strengthBars.forEach(function(bar, idx) {
        bar.classList.remove('active', 'weak', 'medium', 'strong');
        if (idx < strength) {
          bar.classList.add('active', strengthClasses[strength - 1]);
        }
      });
      
      if (strengthLabel) {
        strengthLabel.textContent = value ? strengthLevels[strength - 1] || 'Very Weak' : '';
        strengthLabel.style.color = value ? strengthColors[strength - 1] : '#4D6A75';
      }
    });
  }

  // ============================================================
  // 17. REDUCED MOTION DETECTION
  // ============================================================

  /**
   * Detect reduced motion preference
   */
  function detectReducedMotion() {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      document.body.classList.add('reduced-motion');
    }
    
    mediaQuery.addEventListener('change', function(e) {
      if (e.matches) {
        document.body.classList.add('reduced-motion');
      } else {
        document.body.classList.remove('reduced-motion');
      }
    });
  }

  // ============================================================
  // 18. INITIALIZE ALL FEATURES
  // ============================================================

  // Run all setup functions
  function init() {
    // Navigation
    connectAllButtons();
    setupFormHandling();
    setupSmoothScroll();
    setActiveNavLink();
    
    // UI Enhancements
    setupRippleEffect();
    setupNavbarScroll();
    setupRevealOnScroll();
    setupMobileMenu();
    setupPasswordToggles();
    setupOTPInputs();
    setupPasswordStrength();
    
    // PWA & Offline
    setupPWAInstallation();
    setupOfflineDetection();
    
    // Accessibility
    detectReducedMotion();
    
    // Log initialization
    console.log('🟦 JARVIS_X Script initialized successfully');
    console.log('🚀 System ready');
  }

  // Initialize after DOM is ready
  init();

  // ============================================================
  // 19. PERFORMANCE OPTIMIZATION
  // ============================================================

  // Debounce function for resize events
  function debounce(func, wait) {
    let timeout;
    return function executedFunction() {
      const context = this;
      const args = arguments;
      const later = function() {
        clearTimeout(timeout);
        func.apply(context, args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  const handleResize = debounce(function() {
    // Handle any resize-specific logic here
  }, 250);

  window.addEventListener('resize', handleResize);

  // ============================================================
  // 20. CLEANUP ON PAGE UNLOAD
  // ============================================================

  window.addEventListener('beforeunload', function() {
    // Clean up any intervals or event listeners if needed
    // (Most will be cleaned up automatically by the browser)
  });

  // ============================================================
  // 21. EXPOSE UTILITY FUNCTIONS (for use in HTML)
  // ============================================================

  // Make utility functions globally accessible
  window.navigateTo = navigateTo;
  window.showToast = showToast;
  window.isValidEmail = isValidEmail;
  window.debounce = debounce;

});