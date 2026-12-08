/* ==========================================================================
   Ecoleeduads Public School — Vanilla JavaScript Interactions
   ========================================================================== */

(function () {
  "use strict";

  document.documentElement.classList.add("js-enabled");

  const header = document.getElementById("site-header");
  const navToggle = document.getElementById("nav-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = document.querySelectorAll(".nav-link");
  const backToTopBtn = document.getElementById("back-to-top");
  const yearEl = document.getElementById("current-year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* 1. Responsive Hamburger Menu */
  function closeMenu() {
    if (!navToggle || !primaryNav) return;
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation menu");
    primaryNav.classList.remove("is-open");
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", function () {
      const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isExpanded));
      navToggle.setAttribute(
        "aria-label",
        isExpanded ? "Open navigation menu" : "Close navigation menu"
      );
      primaryNav.classList.toggle("is-open", !isExpanded);
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    const navCta = primaryNav.querySelector(".nav-cta");
    if (navCta) {
      navCta.addEventListener("click", closeMenu);
    }

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMenu();
      }
    });
  }

  /* 2. Sticky Header Shadow, Back-to-Top Visibility & Active Nav Highlight */
  const sections = document.querySelectorAll("main section[id]");

  function handleScroll() {
    const scrollY = window.scrollY;

    if (header) {
      header.classList.toggle("is-scrolled", scrollY > 12);
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle("is-visible", scrollY > 420);
    }

    let currentId = "";
    sections.forEach(function (section) {
      const top = section.offsetTop - 130;
      if (scrollY >= top) {
        currentId = section.id;
      }
    });

    navLinks.forEach(function (link) {
      const href = link.getAttribute("href");
      link.classList.toggle("is-active", href === "#" + currentId);
    });
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* 3. Scroll Reveal Animations */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length > 0) {
    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* 4. Gallery Category Filtering & Lightbox Preview */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const galleryItems = document.querySelectorAll(".gallery-item");

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const filter = btn.getAttribute("data-filter");

      filterBtns.forEach(function (b) {
        b.classList.remove("is-active");
      });
      btn.classList.add("is-active");

      galleryItems.forEach(function (item) {
        const category = item.getAttribute("data-category");
        const shouldShow = filter === "all" || category === filter;
        item.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });

  const lightbox = document.getElementById("gallery-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  if (lightbox && lightboxImg && lightboxCaption) {
    document.querySelectorAll(".gallery-trigger").forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        const src = trigger.getAttribute("data-full");
        const caption = trigger.getAttribute("data-caption") || "";
        const thumb = trigger.querySelector("img");

        lightboxImg.src = src;
        lightboxImg.alt = thumb ? thumb.alt : caption;
        lightboxCaption.textContent = caption;

        if (typeof lightbox.showModal === "function") {
          lightbox.showModal();
        }
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener("click", function () {
        lightbox.close();
      });
    }

    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) {
        lightbox.close();
      }
    });
  }

  /* 5. Client-Side Form Validation (Demonstration Mode — No Backend Connected) */
  function setFieldError(inputEl, errorEl, message) {
    if (!inputEl || !errorEl) return;
    if (message) {
      inputEl.classList.add("is-invalid");
      inputEl.setAttribute("aria-invalid", "true");
      errorEl.textContent = message;
    } else {
      inputEl.classList.remove("is-invalid");
      inputEl.removeAttribute("aria-invalid");
      errorEl.textContent = "";
    }
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  }

  function isValidPhone(phone) {
    const digits = phone.replace(/\D/g, "");
    return digits.length >= 10 && digits.length <= 15;
  }

  function setFormFeedback(feedbackEl, type, message) {
    if (!feedbackEl) return;
    feedbackEl.className = "form-feedback " + (type === "success" ? "is-success" : "is-error");
    feedbackEl.textContent = message;
  }

  /* Admissions Enquiry Form */
  const admissionsForm = document.getElementById("admissions-form");
  if (admissionsForm) {
    admissionsForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const parentInput = document.getElementById("adm-parent");
      const studentInput = document.getElementById("adm-student");
      const gradeInput = document.getElementById("adm-grade");
      const emailInput = document.getElementById("adm-email");
      const phoneInput = document.getElementById("adm-phone");
      const feedbackEl = document.getElementById("admissions-feedback");

      let hasError = false;

      if (!parentInput.value.trim() || parentInput.value.trim().length < 2) {
        setFieldError(parentInput, document.getElementById("adm-parent-error"), "Please enter parent or guardian name.");
        hasError = true;
      } else {
        setFieldError(parentInput, document.getElementById("adm-parent-error"), "");
      }

      if (!studentInput.value.trim() || studentInput.value.trim().length < 2) {
        setFieldError(studentInput, document.getElementById("adm-student-error"), "Please enter student name.");
        hasError = true;
      } else {
        setFieldError(studentInput, document.getElementById("adm-student-error"), "");
      }

      if (!gradeInput.value) {
        setFieldError(gradeInput, document.getElementById("adm-grade-error"), "Please select a program level.");
        hasError = true;
      } else {
        setFieldError(gradeInput, document.getElementById("adm-grade-error"), "");
      }

      if (!isValidEmail(emailInput.value.trim())) {
        setFieldError(emailInput, document.getElementById("adm-email-error"), "Please enter a valid email address.");
        hasError = true;
      } else {
        setFieldError(emailInput, document.getElementById("adm-email-error"), "");
      }

      if (!isValidPhone(phoneInput.value.trim())) {
        setFieldError(phoneInput, document.getElementById("adm-phone-error"), "Please enter a valid 10–15 digit phone number.");
        hasError = true;
      } else {
        setFieldError(phoneInput, document.getElementById("adm-phone-error"), "");
      }

      if (hasError) {
        setFormFeedback(feedbackEl, "error", "Please correct the highlighted fields above before validating.");
        return;
      }

      setFormFeedback(
        feedbackEl,
        "success",
        "Validation successful (Demonstration Mode): All admission enquiry fields are valid, but no backend server is connected so your enquiry has not been transmitted online."
      );
      admissionsForm.reset();
    });
  }

  /* General Contact Form */
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const nameInput = document.getElementById("cnt-name");
      const emailInput = document.getElementById("cnt-email");
      const subjectInput = document.getElementById("cnt-subject");
      const messageInput = document.getElementById("cnt-message");
      const feedbackEl = document.getElementById("contact-feedback");

      let hasError = false;

      if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
        setFieldError(nameInput, document.getElementById("cnt-name-error"), "Please enter your full name.");
        hasError = true;
      } else {
        setFieldError(nameInput, document.getElementById("cnt-name-error"), "");
      }

      if (!isValidEmail(emailInput.value.trim())) {
        setFieldError(emailInput, document.getElementById("cnt-email-error"), "Please enter a valid email address.");
        hasError = true;
      } else {
        setFieldError(emailInput, document.getElementById("cnt-email-error"), "");
      }

      if (!subjectInput.value.trim() || subjectInput.value.trim().length < 3) {
        setFieldError(subjectInput, document.getElementById("cnt-subject-error"), "Please enter a brief subject.");
        hasError = true;
      } else {
        setFieldError(subjectInput, document.getElementById("cnt-subject-error"), "");
      }

      if (!messageInput.value.trim() || messageInput.value.trim().length < 10) {
        setFieldError(messageInput, document.getElementById("cnt-message-error"), "Please enter a message of at least 10 characters.");
        hasError = true;
      } else {
        setFieldError(messageInput, document.getElementById("cnt-message-error"), "");
      }

      if (hasError) {
        setFormFeedback(feedbackEl, "error", "Please fix the errors highlighted above before validating.");
        return;
      }

      setFormFeedback(
        feedbackEl,
        "success",
        "Validation successful (Demonstration Mode): Your message passed local validation, but no backend server is connected so nothing was sent."
      );
      contactForm.reset();
    });
  }
})();
