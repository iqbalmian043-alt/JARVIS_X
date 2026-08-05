"use strict";

document.addEventListener("DOMContentLoaded", () => {

  /* ============================================================
     1. LOADING SCREEN
     ============================================================ */
  const LoadingScreen = {
    elements: {
      screen: document.getElementById("loading-screen"),
      bar: document.getElementById("loadingBar"),
      percentage: document.getElementById("loadingPercentage"),
      status: document.getElementById("loadingStatus"),
    },

    statusMessages: [
      { text: "Initializing AI Core...", icon: "fa-microchip" },
      { text: "Loading Neural Engine...", icon: "fa-brain" },
      { text: "Connecting Memory...", icon: "fa-database" },
      { text: "Starting Voice Engine...", icon: "fa-microphone" },
      { text: "Optimizing Performance...", icon: "fa-bolt" },
      { text: "Loading Modules...", icon: "fa-puzzle-piece" },
      { text: "JARVIS_X Ready", icon: "fa-check-circle" },
    ],

    init() {
      let progress = 0;
      let messageIndex = 0;
      const totalDuration = 4000;
      const startTime = performance.now();

      const updateLoading = () => {
        const elapsed = performance.now() - startTime;
        progress = Math.min((elapsed / totalDuration) * 100, 100);

        if (this.elements.bar) {
          this.elements.bar.style.width = progress + "%";
        }
        if (this.elements.percentage) {
          this.elements.percentage.textContent = Math.round(progress) + "%";
        }

        const msgIndex = Math.min(
          Math.floor((progress / 100) * this.statusMessages.length),
          this.statusMessages.length - 1
        );

        if (msgIndex !== messageIndex) {
          messageIndex = msgIndex;
          const msg = this.statusMessages[messageIndex];
          if (this.elements.status) {
            this.elements.status.innerHTML =
              `<i class="fas ${msg.icon} fa-pulse"></i> <span>${msg.text}</span>`;
          }
        }

        if (progress < 100) {
          requestAnimationFrame(updateLoading);
        } else {
          this.complete();
        }
      };

      updateLoading();
    },

    complete() {
      setTimeout(() => {
        if (this.elements.screen) {
          this.elements.screen.classList.add("hidden");
        }
        document.body.style.overflow = "auto";

        setTimeout(() => {
          this.revealContent();
        }, 400);
      }, 400);
    },

    revealContent() {
      document.querySelectorAll(".reveal").forEach((el, i) => {
        setTimeout(() => {
          el.classList.add("visible");
        }, 100 + i * 80);
      });

      if (typeof Counters !== "undefined" && Counters.init) {
        Counters.init();
      }
    },
  };

  /* ============================================================
     2. GALAXY BACKGROUND
     ============================================================ */
  const GalaxyBackground = {
    canvas: null,
    ctx: null,
    w: 0,
    h: 0,
    stars: [],
    nebulaColors: [],
    nebulaOffset: 0,
    animationId: null,

    init() {
      this.canvas = document.getElementById("galaxy-canvas");
      if (!this.canvas) return;
      this.ctx = this.canvas.getContext("2d");

      this.nebulaColors = [
        { r: 0, g: 70, b: 190, a: 0.025 },
        { r: 100, g: 30, b: 170, a: 0.02 },
        { r: 0, g: 160, b: 210, a: 0.02 },
      ];

      this.resize();
      window.addEventListener("resize", () => this.resize());
      this.createStars();
      this.draw();
    },

    resize() {
      this.w = this.canvas.width = window.innerWidth;
      this.h = this.canvas.height = window.innerHeight;
    },

    createStars() {
      const count = 220;
      for (let i = 0; i < count; i++) {
        this.stars.push({
          x: Math.random() * this.w,
          y: Math.random() * this.h,
          r: Math.random() * 1.8 + 0.4,
          alpha: Math.random() * 0.7 + 0.2,
          speed: Math.random() * 0.01 + 0.002,
        });
      }
    },

    draw() {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.w, this.h);

      this.nebulaOffset += 0.0005;

      for (let i = 0; i < this.nebulaColors.length; i++) {
        const c = this.nebulaColors[i];
        const cx = this.w * (0.25 + 0.5 * Math.sin(this.nebulaOffset + i * 2.2));
        const cy = this.h * (0.35 + 0.4 * Math.cos(this.nebulaOffset * 0.6 + i * 1.7));
        const rad = Math.min(this.w, this.h) * (0.35 + 0.15 * Math.sin(this.nebulaOffset * 0.5 + i));

        const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, rad);
        grad.addColorStop(0, `rgba(${c.r},${c.g},${c.b},${c.a + 0.02})`);
        grad.addColorStop(0.6, `rgba(${c.r},${c.g},${c.b},${c.a})`);
        grad.addColorStop(1, `rgba(${c.r},${c.g},${c.b},0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const star of this.stars) {
        star.x += star.speed * 0.12;
        star.y -= star.speed * 0.04;

        if (star.x > this.w + 10) star.x = -10;
        if (star.y < -10) star.y = this.h + 10;

        const twinkle = 0.6 + 0.4 * Math.sin(performance.now() * 0.0015 + star.x * 0.5);
        ctx.globalAlpha = star.alpha * twinkle;
        ctx.fillStyle = "#EAF6FF";
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      this.animationId = requestAnimationFrame(() => this.draw());
    },

    destroy() {
      if (this.animationId) {
        cancelAnimationFrame(this.animationId);
        this.animationId = null;
      }
    },
  };

  /* ============================================================
     3. PARTICLES
     ============================================================ */
  const Particles = {
    layer: null,

    init() {
      this.layer = document.getElementById("particleLayer");
      if (!this.layer) return;
      this.createParticles();
    },

    createParticles() {
      const count = 30;
      for (let i = 0; i < count; i++) {
        const p = document.createElement("div");
        p.className = "particle";
        const size = Math.random() * 6 + 2;
        p.style.width = size + "px";
        p.style.height = size + "px";
        p.style.left = Math.random() * 100 + "%";
        p.style.animationDuration = Math.random() * 25 + 20 + "s";
        p.style.animationDelay = Math.random() * 20 + "s";
        p.style.opacity = Math.random() * 0.15 + 0.05;
        this.layer.appendChild(p);
      }
    },
  };

  /* ============================================================
     4. MOUSE PARALLAX
     ============================================================ */
  const MouseParallax = {
    elements: [],

    init() {
      this.elements = document.querySelectorAll(".parallax");
      if (this.elements.length === 0) return;

      document.addEventListener("mousemove", (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;

        this.elements.forEach((el) => {
          const speed = parseFloat(el.getAttribute("data-speed")) || 0.05;
          const xOffset = x * speed * 20;
          const yOffset = y * speed * 20;
          el.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
        });
      }, { passive: true });
    },
  };

  /* ============================================================
     5. NAVBAR
     ============================================================ */
  const Navbar = {
    navbar: null,
    menuToggle: null,
    navLinks: null,
    lastScroll: 0,

    init() {
      this.navbar = document.querySelector(".navbar");
      this.menuToggle = document.getElementById("menuToggle");
      this.navLinks = document.getElementById("navLinks");

      if (this.menuToggle && this.navLinks) {
        this.setupMobileMenu();
      }

      this.setupScrollDetection();
      this.setupActiveLinks();
    },

    setupMobileMenu() {
      this.menuToggle.addEventListener("click", () => {
        const isOpen = this.navLinks.classList.toggle("open");
        this.menuToggle.setAttribute("aria-expanded", isOpen);
        this.menuToggle.innerHTML = isOpen
          ? '<i class="fas fa-times" aria-hidden="true"></i>'
          : '<i class="fas fa-bars" aria-hidden="true"></i>';
      });

      this.navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          this.navLinks.classList.remove("open");
          this.menuToggle.setAttribute("aria-expanded", "false");
          this.menuToggle.innerHTML = '<i class="fas fa-bars" aria-hidden="true"></i>';
        });
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && this.navLinks.classList.contains("open")) {
          this.navLinks.classList.remove("open");
          this.menuToggle.setAttribute("aria-expanded", "false");
          this.menuToggle.innerHTML = '<i class="fas fa-bars" aria-hidden="true"></i>';
          this.menuToggle.focus();
        }
      });
    },

    setupScrollDetection() {
      window.addEventListener(
        "scroll",
        () => {
          const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
          if (currentScroll > 20) {
            this.navbar.classList.add("scrolled");
          } else {
            this.navbar.classList.remove("scrolled");
          }
          this.lastScroll = currentScroll;
        },
        { passive: true }
      );
    },

    setupActiveLinks() {
      const sections = document.querySelectorAll("section[id]");
      const navLinks = this.navLinks ? this.navLinks.querySelectorAll("a") : [];

      if (sections.length === 0 || navLinks.length === 0) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              navLinks.forEach((link) => {
                link.classList.remove("active");
                if (link.getAttribute("href") === "#" + id) {
                  link.classList.add("active");
                }
              });
            }
          });
        },
        {
          threshold: 0.3,
          rootMargin: "0px 0px -100px 0px",
        }
      );

      sections.forEach((section) => observer.observe(section));
    },
  };

  /* ============================================================
     6. SMOOTH SCROLL
     ============================================================ */
  const SmoothScroll = {
    init() {
      document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", (e) => {
          const targetId = anchor.getAttribute("href");
          if (targetId === "#") return;

          const target = document.querySelector(targetId);
          if (target) {
            e.preventDefault();
            const navbar = document.querySelector(".navbar");
            const navbarHeight = navbar ? navbar.offsetHeight : 0;
            const targetPosition =
              target.getBoundingClientRect().top + window.pageYOffset - navbarHeight - 20;

            window.scrollTo({
              top: targetPosition,
              behavior: "smooth",
            });

            history.pushState(null, "", targetId);
          }
        });
      });
    },
  };

  /* ============================================================
     7. BUTTON RIPPLE EFFECT
     ============================================================ */
  const RippleEffect = {
    init() {
      document.querySelectorAll(".btn, .btn-hero, .btn-nav, .btn-primary, .btn-secondary, .btn-submit").forEach((button) => {
        button.addEventListener("click", function (e) {
          const rect = this.getBoundingClientRect();
          const ripple = document.createElement("span");
          ripple.className = "ripple";
          const size = Math.max(rect.width, rect.height);
          ripple.style.width = ripple.style.height = size + "px";
          ripple.style.left = e.clientX - rect.left - size / 2 + "px";
          ripple.style.top = e.clientY - rect.top - size / 2 + "px";
          this.appendChild(ripple);
          setTimeout(() => ripple.remove(), 600);
        });
      });
    },
  };

  /* ============================================================
     8. REVEAL ON SCROLL
     ============================================================ */
  const RevealOnScroll = {
    init() {
      const reveals = document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale");

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
            }
          });
        },
        {
          threshold: 0.1,
          rootMargin: "0px 0px -50px 0px",
        }
      );

      reveals.forEach((el) => observer.observe(el));
    },
  };

  /* ============================================================
     9. COUNTER ANIMATION
     ============================================================ */
  const Counters = {
    init() {
      const counters = document.querySelectorAll(".stats-card .number");

      counters.forEach((counter) => {
        const target = parseInt(counter.getAttribute("data-target"), 10);
        if (isNaN(target)) return;

        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                this.animateCounter(counter, target);
                observer.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.3 }
        );

        observer.observe(counter);
      });
    },

    animateCounter(element, target) {
      const duration = 2000;
      const startTime = performance.now();
      const startValue = 0;

      const updateCounter = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(startValue + (target - startValue) * eased);

        if (target >= 1000) {
          element.textContent = current.toLocaleString();
        } else if (target === 99.9) {
          element.textContent = current.toFixed(1);
        } else {
          element.textContent = current;
        }

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          if (target >= 1000) {
            element.textContent = target.toLocaleString();
          } else if (target === 99.9) {
            element.textContent = "99.9";
          } else {
            element.textContent = target;
          }
        }
      };

      requestAnimationFrame(updateCounter);
    },
  };

  /* ============================================================
     10. FAQ ACCORDION
     ============================================================ */
  const FAQ = {
    init() {
      const items = document.querySelectorAll(".faq-item");

      items.forEach((item) => {
        const summary = item.querySelector("summary");
        if (!summary) return;

        summary.addEventListener("click", (e) => {
          e.preventDefault();

          items.forEach((other) => {
            if (other !== item && other.open) {
              other.open = false;
            }
          });

          item.open = !item.open;
        });
      });
    },
  };

  /* ============================================================
     11. CONTACT FORM
     ============================================================ */
  const ContactForm = {
    form: null,

    init() {
      this.form = document.getElementById("contactForm");
      if (!this.form) return;

      this.form.addEventListener("submit", (e) => {
        e.preventDefault();
        this.handleSubmit();
      });

      this.form.querySelectorAll("input, textarea").forEach((input) => {
        input.addEventListener("blur", () => {
          this.validateField(input);
        });
        input.addEventListener("input", () => {
          if (input.classList.contains("error")) {
            this.validateField(input);
          }
        });
      });
    },

    validateField(input) {
      const isValid = input.checkValidity();
      const errorElement = input.parentElement ? input.parentElement.querySelector(".input-error") : null;

      if (isValid) {
        input.classList.remove("error");
        input.classList.add("success");
        if (errorElement) {
          errorElement.classList.remove("show");
        }
        input.setAttribute("aria-invalid", "false");
      } else {
        input.classList.remove("success");
        input.classList.add("error");
        if (errorElement) {
          const message = input.validationMessage || "Please fill in this field";
          const span = errorElement.querySelector("span");
          if (span) span.textContent = message;
          errorElement.classList.add("show");
        }
        input.setAttribute("aria-invalid", "true");
      }
      return isValid;
    },

    handleSubmit() {
      const inputs = this.form.querySelectorAll("input, textarea");
      let allValid = true;

      inputs.forEach((input) => {
        if (!this.validateField(input)) {
          allValid = false;
        }
      });

      if (!allValid) {
        const firstError = this.form.querySelector(".error");
        if (firstError) firstError.focus();
        return;
      }

      const btn = this.form.querySelector(".btn-submit");
      const originalText = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-spinner fa-pulse"></i> Sending...';
      btn.disabled = true;

      setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-check"></i> Sent!';
        btn.style.background = "linear-gradient(135deg, #00FF99, #00b894)";
        this.form.reset();
        this.form.querySelectorAll(".success").forEach((el) => el.classList.remove("success"));

        setTimeout(() => {
          btn.innerHTML = originalText;
          btn.style.background = "";
          btn.disabled = false;
        }, 2000);
      }, 1500);
    },
  };

  /* ============================================================
     12. NEWSLETTER
     ============================================================ */
  const Newsletter = {
    input: null,
    button: null,

    init() {
      this.input = document.getElementById("newsletterEmail");
      this.button = document.getElementById("newsletterBtn");
      if (!this.input || !this.button) return;

      this.button.addEventListener("click", () => this.subscribe());
      this.input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          this.subscribe();
        }
      });
    },

    subscribe() {
      const email = this.input.value.trim();
      if (!email || !this.isValidEmail(email)) {
        this.input.style.borderColor = "#FF4C4C";
        this.input.setAttribute("aria-invalid", "true");
        this.input.focus();
        setTimeout(() => {
          this.input.style.borderColor = "";
          this.input.removeAttribute("aria-invalid");
        }, 2000);
        return;
      }

      const originalText = this.button.innerHTML;
      this.button.innerHTML = '<i class="fas fa-spinner fa-pulse"></i>';
      this.button.disabled = true;

      setTimeout(() => {
        this.button.innerHTML = '<i class="fas fa-check"></i> Subscribed!';
        this.button.style.background = "linear-gradient(135deg, #00FF99, #00b894)";
        this.input.value = "";
        this.input.style.borderColor = "#00FF99";
        setTimeout(() => {
          this.input.style.borderColor = "";
          this.button.innerHTML = originalText;
          this.button.style.background = "";
          this.button.disabled = false;
        }, 2000);
      }, 1200);
    },

    isValidEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    },
  };

  /* ============================================================
     13. LOGIN FUNCTIONALITY
     ============================================================ */
  const Login = {
    form: null,
    email: null,
    password: null,
    toggleBtn: null,

    init() {
      this.form = document.getElementById("loginForm");
      if (!this.form) return;

      this.email = document.getElementById("emailPhone");
      this.password = document.getElementById("password");
      this.toggleBtn = document.getElementById("togglePwd");

      this.setupValidation();
      this.setupTogglePassword();
      this.setupSubmit();
    },

    setupValidation() {
      if (this.email) {
        this.email.addEventListener("blur", () => this.validateEmail());
        this.email.addEventListener("input", () => {
          if (this.email.classList.contains("error")) {
            this.validateEmail();
          }
        });
      }

      if (this.password) {
        this.password.addEventListener("blur", () => this.validatePassword());
        this.password.addEventListener("input", () => {
          if (this.password.classList.contains("error")) {
            this.validatePassword();
          }
        });
      }
    },

    validateEmail() {
      const value = this.email.value.trim();
      const errorEl = document.getElementById("emailPhoneError");
      const iconEl = document.getElementById("emailPhoneIcon");

      if (!value) {
        this.setFieldState(this.email, false, "Email or phone required", errorEl, iconEl);
        return false;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const phoneRegex = /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,4}[-\s\.]?[0-9]{1,9}$/;

      if (emailRegex.test(value) || phoneRegex.test(value)) {
        this.setFieldState(this.email, true, "", errorEl, iconEl);
        return true;
      }

      this.setFieldState(this.email, false, "Invalid email or phone", errorEl, iconEl);
      return false;
    },

    validatePassword() {
      const value = this.password.value;
      const errorEl = document.getElementById("passwordError");
      const iconEl = document.getElementById("passwordIcon");

      if (!value) {
        this.setFieldState(this.password, false, "Password required", errorEl, iconEl);
        return false;
      }

      if (value.length < 6) {
        this.setFieldState(this.password, false, "Minimum 6 characters", errorEl, iconEl);
        return false;
      }

      this.setFieldState(this.password, true, "", errorEl, iconEl);
      return true;
    },

    setFieldState(input, isValid, message, errorEl, iconEl) {
      if (isValid) {
        input.classList.remove("error");
        input.classList.add("success");
        input.setAttribute("aria-invalid", "false");
        if (iconEl) iconEl.innerHTML = '<i class="fas fa-check-circle" style="color:#00E5FF;"></i>';
        if (errorEl) {
          errorEl.classList.remove("show");
        }
      } else {
        input.classList.remove("success");
        input.classList.add("error");
        input.setAttribute("aria-invalid", "true");
        if (iconEl) iconEl.innerHTML = '<i class="fas fa-circle" style="color:#4D6A75;"></i>';
        if (errorEl) {
          const span = errorEl.querySelector("span");
          if (span) span.textContent = message;
          errorEl.classList.add("show");
        }
      }
    },

    setupTogglePassword() {
      if (!this.toggleBtn || !this.password) return;

      this.toggleBtn.addEventListener("click", () => {
        const type = this.password.getAttribute("type") === "password" ? "text" : "password";
        this.password.setAttribute("type", type);
        const icon = this.toggleBtn.querySelector("i");
        if (icon) {
          icon.className = type === "password" ? "fas fa-eye" : "fas fa-eye-slash";
        }
      });

      this.toggleBtn.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          this.toggleBtn.click();
        }
      });
    },

    setupSubmit() {
      this.form.addEventListener("submit", (e) => {
        e.preventDefault();

        const isEmailValid = this.validateEmail();
        const isPasswordValid = this.validatePassword();

        if (isEmailValid && isPasswordValid) {
          const btn = this.form.querySelector(".btn-primary");
          const originalText = btn.innerHTML;
          btn.innerHTML = '<i class="fas fa-spinner fa-pulse"></i> Authenticating...';
          btn.disabled = true;

          setTimeout(() => {
            btn.innerHTML = "<span>✓ Logged in</span>";
            btn.style.background = "linear-gradient(135deg, #00E5FF, #00b894)";

            setTimeout(() => {
              btn.innerHTML = originalText;
              btn.style.background = "";
              btn.disabled = false;
              alert("✅ Login successful!");
            }, 1200);
          }, 1800);
        } else {
          if (!isEmailValid && this.email) this.email.focus();
          else if (!isPasswordValid && this.password) this.password.focus();
        }
      });
    },
  };

  /* ============================================================
     14. SIGNUP FUNCTIONALITY
     ============================================================ */
  const Signup = {
    form: null,
    password: null,
    confirmPassword: null,

    init() {
      this.form = document.getElementById("signupForm");
      if (!this.form) return;

      this.password = document.getElementById("password");
      this.confirmPassword = document.getElementById("confirmPassword");

      this.setupValidation();
      this.setupPasswordStrength();
      this.setupSubmit();
      this.setupTogglePasswords();
    },

    setupValidation() {
      const fullname = document.getElementById("fullname");
      if (fullname) {
        fullname.addEventListener("blur", () => this.validateRequired(fullname, "Full name required"));
        fullname.addEventListener("input", () => {
          if (fullname.classList.contains("error")) {
            this.validateRequired(fullname, "Full name required");
          }
        });
      }

      const username = document.getElementById("username");
      if (username) {
        username.addEventListener("blur", () => this.validateUsername(username));
        username.addEventListener("input", () => {
          if (username.classList.contains("error")) {
            this.validateUsername(username);
          }
        });
      }

      const email = document.getElementById("email");
      if (email) {
        email.addEventListener("blur", () => this.validateEmail(email));
        email.addEventListener("input", () => {
          if (email.classList.contains("error")) {
            this.validateEmail(email);
          }
        });
      }

      const phone = document.getElementById("phone");
      if (phone) {
        phone.addEventListener("blur", () => this.validatePhone(phone));
        phone.addEventListener("input", () => {
          if (phone.classList.contains("error")) {
            this.validatePhone(phone);
          }
        });
      }

      if (this.password) {
        this.password.addEventListener("blur", () => this.validatePassword());
        this.password.addEventListener("input", () => {
          if (this.password.classList.contains("error")) {
            this.validatePassword();
          }
          this.updatePasswordStrength();
          this.validateConfirmPassword();
        });
      }

      if (this.confirmPassword) {
        this.confirmPassword.addEventListener("blur", () => this.validateConfirmPassword());
        this.confirmPassword.addEventListener("input", () => {
          if (this.confirmPassword.classList.contains("error")) {
            this.validateConfirmPassword();
          }
        });
      }
    },

    validateRequired(input, message) {
      const value = input.value.trim();
      const errorEl = document.getElementById(input.id + "Error");
      const iconEl = document.getElementById(input.id + "Icon");

      if (!value) {
        this.setFieldState(input, false, message, errorEl, iconEl);
        return false;
      }

      this.setFieldState(input, true, "", errorEl, iconEl);
      return true;
    },

    validateUsername(input) {
      const value = input.value.trim();
      const errorEl = document.getElementById("usernameError");
      const iconEl = document.getElementById("usernameIcon");

      if (!value) {
        this.setFieldState(input, false, "Username required", errorEl, iconEl);
        return false;
      }

      if (value.length < 3) {
        this.setFieldState(input, false, "Minimum 3 characters", errorEl, iconEl);
        return false;
      }

      if (!/^[a-zA-Z0-9_]+$/.test(value)) {
        this.setFieldState(input, false, "Only letters, numbers and underscore", errorEl, iconEl);
        return false;
      }

      this.setFieldState(input, true, "", errorEl, iconEl);
      return true;
    },

    validateEmail(input) {
      const value = input.value.trim();
      const errorEl = document.getElementById("emailError");
      const iconEl = document.getElementById("emailIcon");

      if (!value) {
        this.setFieldState(input, false, "Email required", errorEl, iconEl);
        return false;
      }

      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!regex.test(value)) {
        this.setFieldState(input, false, "Invalid email format", errorEl, iconEl);
        return false;
      }

      this.setFieldState(input, true, "", errorEl, iconEl);
      return true;
    },

    validatePhone(input) {
      const value = input.value.trim();
      const errorEl = document.getElementById("phoneError");
      const iconEl = document.getElementById("phoneIcon");

      if (!value) {
        this.setFieldState(input, false, "Phone required", errorEl, iconEl);
        return false;
      }

      const regex = /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,4}[-\s\.]?[0-9]{1,9}$/;
      if (!regex.test(value)) {
        this.setFieldState(input, false, "Invalid phone number", errorEl, iconEl);
        return false;
      }

      this.setFieldState(input, true, "", errorEl, iconEl);
      return true;
    },

    validatePassword() {
      const value = this.password.value;
      const errorEl = document.getElementById("passwordError");
      const iconEl = document.getElementById("passwordIcon");

      if (!value) {
        this.setFieldState(this.password, false, "Password required", errorEl, iconEl);
        return false;
      }

      if (value.length < 6) {
        this.setFieldState(this.password, false, "Minimum 6 characters", errorEl, iconEl);
        return false;
      }

      this.setFieldState(this.password, true, "", errorEl, iconEl);
      return true;
    },

    validateConfirmPassword() {
      const errorEl = document.getElementById("confirmError");
      const iconEl = document.getElementById("confirmIcon");

      if (!this.confirmPassword.value) {
        this.setFieldState(this.confirmPassword, false, "Please confirm your password", errorEl, iconEl);
        return false;
      }

      if (this.confirmPassword.value !== this.password.value) {
        this.setFieldState(this.confirmPassword, false, "Passwords must match", errorEl, iconEl);
        return false;
      }

      this.setFieldState(this.confirmPassword, true, "", errorEl, iconEl);
      return true;
    },

    setFieldState(input, isValid, message, errorEl, iconEl) {
      if (isValid) {
        input.classList.remove("error");
        input.classList.add("success");
        input.setAttribute("aria-invalid", "false");
        if (iconEl) iconEl.innerHTML = '<i class="fas fa-check-circle" style="color:#00E5FF;"></i>';
        if (errorEl) {
          errorEl.classList.remove("show");
        }
      } else {
        input.classList.remove("success");
        input.classList.add("error");
        input.setAttribute("aria-invalid", "true");
        if (iconEl) iconEl.innerHTML = '<i class="fas fa-circle" style="color:#4D6A75;"></i>';
        if (errorEl) {
          const span = errorEl.querySelector("span");
          if (span) span.textContent = message;
          errorEl.classList.add("show");
        }
      }
    },

    setupPasswordStrength() {
      this.password.addEventListener("input", () => this.updatePasswordStrength());
    },

    updatePasswordStrength() {
      const value = this.password.value;
      const bars = document.querySelectorAll(".strength-bar");
      const label = document.getElementById("strengthLabel");

      if (!bars.length || !label) return;

      let strength = 0;
      if (value.length >= 6) strength++;
      if (value.length >= 10) strength++;
      if (/[A-Z]/.test(value) && /[a-z]/.test(value)) strength++;
      if (/\d/.test(value)) strength++;
      if (/[^A-Za-z0-9]/.test(value)) strength++;

      const strengthClasses = ["weak", "weak", "medium", "medium", "strong"];
      const strengthLevels = ["Very Weak", "Weak", "Fair", "Good", "Strong"];

      bars.forEach((bar, idx) => {
        bar.classList.remove("active", "weak", "medium", "strong");
        if (idx < strength) {
          bar.classList.add("active", strengthClasses[strength - 1]);
        }
      });

      label.textContent = value ? strengthLevels[strength - 1] || "Very Weak" : "";
      label.style.color = strength >= 4 ? "#00E5FF" : strength >= 3 ? "#f0a500" : "#FF4C4C";
    },

    setupTogglePasswords() {
      const togglePwd = document.getElementById("togglePwd");
      const toggleConfirm = document.getElementById("toggleConfirmPwd");

      if (togglePwd && this.password) {
        togglePwd.addEventListener("click", () => {
          this.togglePasswordVisibility(this.password, togglePwd);
        });
      }

      if (toggleConfirm && this.confirmPassword) {
        toggleConfirm.addEventListener("click", () => {
          this.togglePasswordVisibility(this.confirmPassword, toggleConfirm);
        });
      }
    },

    togglePasswordVisibility(input, button) {
      const type = input.getAttribute("type") === "password" ? "text" : "password";
      input.setAttribute("type", type);
      const icon = button.querySelector("i");
      if (icon) {
        icon.className = type === "password" ? "fas fa-eye" : "fas fa-eye-slash";
      }
    },

    setupSubmit() {
      this.form.addEventListener("submit", (e) => {
        e.preventDefault();

        const fullname = document.getElementById("fullname");
        const username = document.getElementById("username");
        const email = document.getElementById("email");
        const phone = document.getElementById("phone");
        const terms = document.getElementById("terms");

        const isFullnameValid = this.validateRequired(fullname, "Full name required");
        const isUsernameValid = this.validateUsername(username);
        const isEmailValid = this.validateEmail(email);
        const isPhoneValid = this.validatePhone(phone);
        const isPasswordValid = this.validatePassword();
        const isConfirmValid = this.validateConfirmPassword();

        if (!terms || !terms.checked) {
          terms.style.borderColor = "#FF4C4C";
          setTimeout(() => {
            terms.style.borderColor = "";
          }, 2000);
          return;
        }

        if (isFullnameValid && isUsernameValid && isEmailValid &&
            isPhoneValid && isPasswordValid && isConfirmValid) {
          const btn = this.form.querySelector(".btn-primary");
          const originalText = btn.innerHTML;
          btn.innerHTML = '<i class="fas fa-spinner fa-pulse"></i> Creating account...';
          btn.disabled = true;

          setTimeout(() => {
            btn.innerHTML = "<span>✓ Account Created</span>";
            btn.style.background = "linear-gradient(135deg, #00E5FF, #00b894)";

            setTimeout(() => {
              btn.innerHTML = originalText;
              btn.style.background = "";
              btn.disabled = false;
              alert("🎉 Account created successfully!");
              this.form.reset();
              document.querySelectorAll(".success").forEach((el) => el.classList.remove("success"));
            }, 1200);
          }, 2000);
        }
      });
    },
  };

  /* ============================================================
     15. OTP FUNCTIONALITY
     ============================================================ */
  const OTP = {
    inputs: null,
    container: null,
    form: null,
    timer: null,
    timeSeconds: 60,
    attempts: 3,
    correctOTP: "123456",

    init() {
      this.inputs = document.querySelectorAll(".otp-input");
      this.container = document.getElementById("otpContainer");
      this.form = document.getElementById("otpForm");

      if (!this.inputs.length || !this.container) return;

      this.setupInputs();
      this.setupTimer();
      this.setupForm();
      this.setupResend();
      this.focusFirst();
    },

    setupInputs() {
      this.inputs.forEach((input, index) => {
        input.addEventListener("input", (e) => {
          this.handleInput(e, index);
        });

        input.addEventListener("keydown", (e) => {
          this.handleKeydown(e, index);
        });

        input.addEventListener("paste", (e) => {
          this.handlePaste(e);
        });

        input.addEventListener("focus", () => {
          input.select();
        });
      });
    },

    handleInput(e, index) {
      const input = e.target;
      input.value = input.value.replace(/\D/g, "");
      if (input.value.length > 1) {
        input.value = input.value.slice(0, 1);
      }

      input.classList.remove("error", "success");
      this.clearStatus();

      if (input.value !== "") {
        this.focusNext(index);
      }

      if (this.getOTP().length === 6) {
        setTimeout(() => {
          if (this.form) this.form.dispatchEvent(new Event("submit"));
        }, 300);
      }
    },

    handleKeydown(e, index) {
      if (e.key === "Backspace") {
        if (e.target.value === "" && index > 0) {
          this.focusPrev(index);
        } else if (e.target.value !== "") {
          e.target.value = "";
          e.preventDefault();
        }
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        this.focusPrev(index);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        this.focusNext(index);
      } else if (e.key === "Delete") {
        e.target.value = "";
      }
    },

    handlePaste(e) {
      e.preventDefault();
      const pasted = (e.clipboardData || window.clipboardData).getData("text");
      const digits = pasted.replace(/\D/g, "").slice(0, 6);
      if (digits.length > 0) {
        this.setOTP(digits);
      }
    },

    focusNext(index) {
      if (index < this.inputs.length - 1) {
        this.inputs[index + 1].focus();
      } else {
        this.inputs[index].blur();
      }
    },

    focusPrev(index) {
      if (index > 0) {
        this.inputs[index - 1].focus();
      }
    },

    focusFirst() {
      if (this.inputs.length) {
        this.inputs[0].focus();
      }
    },

    getOTP() {
      let otp = "";
      this.inputs.forEach((input) => {
        otp += input.value;
      });
      return otp;
    },

    setOTP(value) {
      const digits = value.toString().slice(0, 6).split("");
      this.inputs.forEach((input, idx) => {
        input.value = digits[idx] || "";
      });

      for (let i = this.inputs.length - 1; i >= 0; i--) {
        if (this.inputs[i].value !== "") {
          if (i < this.inputs.length - 1) {
            this.inputs[i + 1].focus();
          } else {
            this.inputs[i].blur();
          }
          return;
        }
      }
      this.inputs[0].focus();
    },

    clearOTP() {
      this.inputs.forEach((input) => {
        input.value = "";
      });
      this.inputs[0].focus();
    },

    setStatus(message, type = "info") {
      const status = document.getElementById("statusMessage");
      if (!status) return;
      status.className = "status-message " + type;
      const icon = type === "error" ? "fa-exclamation-circle" : type === "success" ? "fa-check-circle" : "fa-info-circle";
      status.innerHTML = `<i class="fas ${icon}"></i> <span>${message}</span>`;
    },

    clearStatus() {
      const status = document.getElementById("statusMessage");
      if (!status) return;
      status.className = "status-message";
      status.innerHTML = "<span>Enter the 6-digit code sent to your device</span>";
    },

    setupTimer() {
      this.timer = document.getElementById("timerDisplay");
      if (!this.timer) return;
      this.startTimer(60);
    },

    startTimer(seconds) {
      this.timeSeconds = seconds;
      this.updateTimerDisplay();

      if (window.timerInterval) {
        clearInterval(window.timerInterval);
      }

      const resendBtn = document.getElementById("resendBtn");
      if (resendBtn) resendBtn.disabled = true;
      this.timer.classList.remove("warning");

      window.timerInterval = setInterval(() => {
        this.timeSeconds--;
        this.updateTimerDisplay();

        if (this.timeSeconds <= 10) {
          this.timer.classList.add("warning");
        }

        if (this.timeSeconds <= 0) {
          clearInterval(window.timerInterval);
          this.timer.classList.remove("warning");
          this.timer.textContent = "00:00";
          if (resendBtn) resendBtn.disabled = false;
          this.setStatus("OTP expired. Request a new one.", "error");
        }
      }, 1000);
    },

    updateTimerDisplay() {
      if (!this.timer) return;
      const mins = Math.floor(this.timeSeconds / 60);
      const secs = this.timeSeconds % 60;
      this.timer.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    },

    setupResend() {
      const resendBtn = document.getElementById("resendBtn");
      if (!resendBtn) return;

      resendBtn.addEventListener("click", () => {
        this.resetTimer();
        this.attempts = 3;
        this.clearOTP();
        this.inputs.forEach((inp) => inp.classList.remove("error", "success"));
        this.setStatus("New OTP sent successfully!", "success");
      });
    },

    resetTimer() {
      if (window.timerInterval) clearInterval(window.timerInterval);
      this.startTimer(60);
      const verifyBtn = document.getElementById("verifyBtn");
      if (verifyBtn) verifyBtn.disabled = false;
    },

    setupForm() {
      if (!this.form) return;

      this.form.addEventListener("submit", (e) => {
        e.preventDefault();
        this.verifyOTP();
      });
    },

    verifyOTP() {
      const otp = this.getOTP();

      if (otp.length < 6) {
        this.setStatus("Please enter all 6 digits", "error");
        this.inputs.forEach((inp, idx) => {
          if (inp.value === "") {
            inp.classList.add("error");
            setTimeout(() => inp.classList.remove("error"), 600);
            inp.focus();
          }
        });
        return;
      }

      if (otp === this.correctOTP) {
        this.inputs.forEach((inp) => inp.classList.add("success"));
        this.setStatus("✅ Verification successful! Redirecting...", "success");

        const verifyBtn = document.getElementById("verifyBtn");
        if (verifyBtn) {
          verifyBtn.disabled = true;
          verifyBtn.innerHTML = '<i class="fas fa-spinner fa-pulse"></i> Verifying...';

          setTimeout(() => {
            verifyBtn.innerHTML = '<i class="fas fa-check"></i> Verified';
            verifyBtn.style.background = "linear-gradient(135deg, #00FF99, #00b894)";

            setTimeout(() => {
              alert("🎉 OTP Verified Successfully!");
              verifyBtn.innerHTML = "<span>Verify OTP</span>";
              verifyBtn.style.background = "";
              verifyBtn.disabled = false;
              this.inputs.forEach((inp) => inp.classList.remove("success"));
              this.clearOTP();
              this.clearStatus();
            }, 1200);
          }, 1500);
        }
      } else {
        this.attempts--;
        this.inputs.forEach((inp) => {
          inp.classList.add("error");
          setTimeout(() => inp.classList.remove("error"), 600);
        });

        if (this.attempts <= 0) {
          this.setStatus("❌ Too many failed attempts. Request a new OTP.", "error");
          const verifyBtn = document.getElementById("verifyBtn");
          if (verifyBtn) {
            verifyBtn.disabled = true;
            setTimeout(() => {
              verifyBtn.disabled = false;
              this.resetTimer();
              this.clearOTP();
            }, 3000);
          }
        } else {
          this.setStatus(
            `❌ Invalid OTP. ${this.attempts} attempt${this.attempts > 1 ? "s" : ""} remaining.`,
            "error"
          );
          this.clearOTP();
        }
      }
    },
  };

  /* ============================================================
     16. REDUCED MOTION
     ============================================================ */
  const ReducedMotion = {
    init() {
      const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      if (mediaQuery.matches) {
        document.body.classList.add("reduced-motion");
        document.querySelectorAll(".animate, .animated, [data-animate]").forEach((el) => {
          el.style.animation = "none";
          el.style.transition = "none";
        });
      }

      mediaQuery.addEventListener("change", (e) => {
        if (e.matches) {
          document.body.classList.add("reduced-motion");
        } else {
          document.body.classList.remove("reduced-motion");
        }
      });
    },
  };

  /* ============================================================
     17. KEYBOARD SHORTCUTS
     ============================================================ */
  const KeyboardShortcuts = {
    init() {
      document.addEventListener("keydown", (e) => {
        // Escape key: Close modals, clear status messages
        if (e.key === "Escape") {
          // Close mobile menu if open
          const navLinks = document.getElementById("navLinks");
          const menuToggle = document.getElementById("menuToggle");
          if (navLinks && navLinks.classList.contains("open")) {
            navLinks.classList.remove("open");
            if (menuToggle) {
              menuToggle.setAttribute("aria-expanded", "false");
              menuToggle.innerHTML = '<i class="fas fa-bars" aria-hidden="true"></i>';
            }
          }

          // Clear OTP status
          const statusMsg = document.getElementById("statusMessage");
          if (statusMsg && !statusMsg.classList.contains("status-message")) {
            statusMsg.className = "status-message";
            statusMsg.innerHTML = "<span>Enter the 6-digit code</span>";
          }
        }

        // Ctrl+K: Search (placeholder for future)
        if ((e.ctrlKey || e.metaKey) && e.key === "k") {
          e.preventDefault();
          alert("🔍 Search feature coming soon!");
        }
      });
    },
  };

  /* ============================================================
     18. INITIALIZE ALL COMPONENTS
     ============================================================ */
  LoadingScreen.init();

  setTimeout(() => {
    GalaxyBackground.init();
    Particles.init();
    MouseParallax.init();
  }, 500);

  Navbar.init();
  SmoothScroll.init();
  RippleEffect.init();
  RevealOnScroll.init();
  FAQ.init();
  ContactForm.init();
  Newsletter.init();
  OTP.init();
  Login.init();
  Signup.init();
  ReducedMotion.init();
  KeyboardShortcuts.init();

  const debounce = (func, wait) => {
    let timeout;
    return function executedFunction() {
      const context = this;
      const args = arguments;
      const later = () => {
        clearTimeout(timeout);
        func.apply(context, args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  };

  const handleResize = debounce(() => {
    // GalaxyBackground handles its own resize
  }, 250);

  window.addEventListener("resize", handleResize);

  window.addEventListener("beforeunload", () => {
    GalaxyBackground.destroy();
    if (window.timerInterval) {
      clearInterval(window.timerInterval);
    }
  });

  console.log("🟦 JARVIS_X initialized successfully");
  console.log("🚀 System ready");
});