/**
 * Alex Rivera Portfolio — Accessible Progressive Enhancement
 * Handles keyboard-accessible navigation, theme switching,
 * ARIA live project filtering, and WCAG-compliant form validation.
 */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js-nav-enhanced");

  /* ------------------------------------------------------------------------
     1. Accessible Responsive Navigation (aligned with min-width: 48rem)
     ------------------------------------------------------------------------ */
  function initNavigation() {
    var navToggle = document.getElementById("nav-toggle");
    var navList = document.getElementById("primary-nav");
    if (!navToggle || !navList) {
      return;
    }

    var desktopMedia = window.matchMedia("(min-width: 48rem)");

    function syncMenuForViewport() {
      if (!desktopMedia.matches) {
        var expanded = navToggle.getAttribute("aria-expanded") === "true";
        navList.classList.toggle("is-open", expanded);
        navList.hidden = !expanded;
      } else {
        navList.classList.remove("is-open");
        navList.hidden = false;
        navToggle.setAttribute("aria-expanded", "false");
      }
    }

    function setMenuOpen(isOpen) {
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navList.classList.toggle("is-open", isOpen);
      navList.hidden = !isOpen;
    }

    navToggle.addEventListener("click", function () {
      var currentlyOpen = navToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!currentlyOpen);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !desktopMedia.matches && navToggle.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        navToggle.focus();
      }
    });

    if (typeof desktopMedia.addEventListener === "function") {
      desktopMedia.addEventListener("change", syncMenuForViewport);
    } else if (typeof desktopMedia.addListener === "function") {
      desktopMedia.addListener(syncMenuForViewport);
    }

    syncMenuForViewport();
  }

  /* ------------------------------------------------------------------------
     2. Accessible Dynamic Theme Toggle (Light / High-Contrast Dark)
     ------------------------------------------------------------------------ */
  function initThemeToggle() {
    var toggleBtn = document.getElementById("theme-toggle");
    if (!toggleBtn) {
      return;
    }

    var storageKey = "portfolio-theme";
    var themeColorMeta = document.querySelector('meta[name="theme-color"]');
    var systemDarkMedia = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

    function getSavedTheme() {
      try {
        var saved = window.localStorage.getItem(storageKey);
        return saved === "dark" || saved === "light" ? saved : null;
      } catch (_err) {
        return null;
      }
    }

    function applyTheme(theme) {
      var isDark = theme === "dark";
      root.setAttribute("data-theme", isDark ? "dark" : "light");
      toggleBtn.setAttribute("aria-pressed", String(isDark));
      if (themeColorMeta) {
        themeColorMeta.setAttribute("content", isDark ? "#0b1120" : "#0b57d0");
      }
    }

    var savedTheme = getSavedTheme();
    if (savedTheme) {
      applyTheme(savedTheme);
    } else if (systemDarkMedia && systemDarkMedia.matches) {
      applyTheme("dark");
    } else {
      applyTheme("light");
    }

    if (systemDarkMedia && typeof systemDarkMedia.addEventListener === "function") {
      systemDarkMedia.addEventListener("change", function (event) {
        if (!getSavedTheme()) {
          applyTheme(event.matches ? "dark" : "light");
        }
      });
    }

    toggleBtn.addEventListener("click", function () {
      var nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
      try {
        window.localStorage.setItem(storageKey, nextTheme);
      } catch (_err) {
        // Ignore storage errors.
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Accessible Project Filter with ARIA Live Status
     ------------------------------------------------------------------------ */
  function initProjectFilter() {
    var filterButtons = document.querySelectorAll(".filter-btn");
    var projectCards = document.querySelectorAll(".project-card");
    var statusEl = document.getElementById("filter-status");

    if (!filterButtons.length || !projectCards.length || !statusEl) {
      return;
    }

    var filterNames = {
      all: "all",
      accessibility: "Accessibility",
      semantic: "Semantic Systems",
      seo: "SEO & Performance"
    };

    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        var selectedFilter = button.getAttribute("data-filter") || "all";
        var visibleCount = 0;

        filterButtons.forEach(function (btn) {
          btn.setAttribute("aria-pressed", String(btn === button));
        });

        projectCards.forEach(function (card) {
          var categories = (card.getAttribute("data-categories") || "").split(/\s+/);
          var matches = selectedFilter === "all" || categories.indexOf(selectedFilter) !== -1;
          card.hidden = !matches;
          if (matches) {
            visibleCount += 1;
          }
        });

        var label = filterNames[selectedFilter] || selectedFilter;
        if (selectedFilter === "all") {
          statusEl.textContent = "Showing all " + visibleCount + " projects.";
        } else {
          var noun = visibleCount === 1 ? "project" : "projects";
          statusEl.textContent = "Showing " + visibleCount + " " + label + " " + noun + ".";
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Accessible, Tab-Navigable Contact Form Validation
     ------------------------------------------------------------------------ */
  function initContactForm() {
    var form = document.getElementById("contact-form");
    if (!form) {
      return;
    }

    var errorSummary = document.getElementById("form-error-summary");
    var errorSummaryList = document.getElementById("error-summary-list");
    var successBanner = document.getElementById("form-success-status");
    var successText = document.getElementById("success-message-text");
    var resetBtn = document.getElementById("form-reset-btn");

    var nameInput = document.getElementById("contact-name");
    var emailInput = document.getElementById("contact-email");
    var topicSelect = document.getElementById("contact-topic");
    var subjectInput = document.getElementById("contact-subject");
    var messageInput = document.getElementById("contact-message");
    var consentInput = document.getElementById("contact-consent");
    var charCount = document.getElementById("char-count");

    var fieldConfigs = [
      {
        input: nameInput,
        errorEl: document.getElementById("name-error"),
        label: "Full Name",
        validate: function (el) {
          return el.value.trim().length >= 2 ? "" : "Enter your full name (at least 2 characters).";
        }
      },
      {
        input: emailInput,
        errorEl: document.getElementById("email-error"),
        label: "Email Address",
        validate: function (el) {
          var val = el.value.trim();
          if (!val) {
            return "Enter your email address.";
          }
          var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
          return emailPattern.test(val) ? "" : "Enter a valid email address such as name@example.com.";
        }
      },
      {
        input: topicSelect,
        errorEl: document.getElementById("topic-error"),
        label: "Inquiry Topic",
        validate: function (el) {
          return el.value ? "" : "Select an inquiry topic from the list.";
        }
      },
      {
        input: subjectInput,
        errorEl: document.getElementById("subject-error"),
        label: "Subject",
        validate: function (el) {
          return el.value.trim().length >= 3 ? "" : "Enter a subject of at least 3 characters.";
        }
      },
      {
        input: messageInput,
        errorEl: document.getElementById("message-error"),
        label: "Project Details",
        validate: function (el) {
          var len = el.value.trim().length;
          return len >= 20
            ? ""
            : "Enter at least 20 characters describing your inquiry (currently " + len + ").";
        }
      },
      {
        input: consentInput,
        errorEl: document.getElementById("consent-error"),
        label: "Privacy Consent",
        validate: function (el) {
          return el.checked ? "" : "Confirm the privacy consent checkbox before submitting.";
        }
      }
    ];

    function setFieldError(cfg, message) {
      if (!cfg.input || !cfg.errorEl) {
        return;
      }
      if (message) {
        cfg.input.setAttribute("aria-invalid", "true");
        cfg.errorEl.textContent = "Error: " + message;
      } else {
        cfg.input.removeAttribute("aria-invalid");
        cfg.errorEl.textContent = "";
      }
    }

    function updateCharCount() {
      if (messageInput && charCount) {
        charCount.textContent = String(messageInput.value.length);
      }
    }

    if (messageInput) {
      messageInput.addEventListener("input", updateCharCount);
      updateCharCount();
    }

    // Clear or update inline validation feedback when user edits a previously invalid field.
    fieldConfigs.forEach(function (cfg) {
      if (!cfg.input) {
        return;
      }
      var eventName = cfg.input.type === "checkbox" || cfg.input.tagName === "SELECT" ? "change" : "input";
      cfg.input.addEventListener(eventName, function () {
        if (cfg.input.getAttribute("aria-invalid") === "true") {
          setFieldError(cfg, cfg.validate(cfg.input));
        }
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var errors = [];

      fieldConfigs.forEach(function (cfg) {
        if (!cfg.input) {
          return;
        }
        var errMsg = cfg.validate(cfg.input);
        setFieldError(cfg, errMsg);
        if (errMsg) {
          errors.push({ cfg: cfg, message: errMsg });
        }
      });

      if (errors.length > 0) {
        if (successBanner) {
          successBanner.hidden = true;
        }
        if (errorSummary && errorSummaryList) {
          errorSummaryList.textContent = "";
          errors.forEach(function (item) {
            var li = document.createElement("li");
            var link = document.createElement("a");
            link.href = "#" + item.cfg.input.id;
            link.textContent = item.cfg.label + ": " + item.message;
            link.addEventListener("click", function (e) {
              e.preventDefault();
              item.cfg.input.focus();
            });
            li.appendChild(link);
            errorSummaryList.appendChild(li);
          });
          errorSummary.hidden = false;
          errorSummary.focus();
        }
        return;
      }

      if (errorSummary) {
        errorSummary.hidden = true;
      }
      if (errorSummaryList) {
        errorSummaryList.textContent = "";
      }

      var visitorName = nameInput ? nameInput.value.trim() : "Visitor";
      var chosenOption =
        topicSelect && topicSelect.selectedIndex > 0
          ? topicSelect.options[topicSelect.selectedIndex].text
          : "your project";

      if (successText) {
        successText.textContent =
          "Thank you, " +
          visitorName +
          ". Your inquiry regarding \"" +
          chosenOption +
          "\" passed all accessibility validation checks and is ready to send.";
      }

      form.reset();
      updateCharCount();

      fieldConfigs.forEach(function (cfg) {
        setFieldError(cfg, "");
      });

      if (successBanner) {
        successBanner.hidden = false;
        successBanner.focus();
      }
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        window.setTimeout(function () {
          fieldConfigs.forEach(function (cfg) {
            setFieldError(cfg, "");
          });
          if (errorSummary) {
            errorSummary.hidden = true;
          }
          if (errorSummaryList) {
            errorSummaryList.textContent = "";
          }
          if (successBanner) {
            successBanner.hidden = true;
          }
          updateCharCount();
        }, 0);
      });
    }
  }

  initNavigation();
  initThemeToggle();
  initProjectFilter();
  initContactForm();
})();
