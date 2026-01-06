// main.js - handles interactive stuff on the site

document.addEventListener("DOMContentLoaded", function () {
  // Initialize all components
  initMobileMenu();
  initPricingToggle();
  initFAQAccordion();
  initFAQCategories();
  initSmoothScroll();
  initNavbarScroll();
});

// mobile nav toggle
function initMobileMenu() {
  const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
  const navLinks = document.querySelector(".nav-links");

  if (!mobileMenuBtn || !navLinks) return;

  // set initial aria state
  mobileMenuBtn.setAttribute("aria-expanded", "false");

  mobileMenuBtn.addEventListener("click", function () {
    const isOpen = navLinks.classList.contains("active");

    this.classList.toggle("active");
    navLinks.classList.toggle("active");
    document.body.classList.toggle("menu-open");

    // update aria for screen readers
    this.setAttribute("aria-expanded", !isOpen);

    // prevent body scroll when menu is open (otherwise it looks janky)
    document.body.style.overflow = !isOpen ? "hidden" : "";
  });

  // Close menu when clicking on a link
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", function () {
      mobileMenuBtn.classList.remove("active");
      navLinks.classList.remove("active");
      document.body.classList.remove("menu-open");
      document.body.style.overflow = "";
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });

  // close menu if window gets resized past mobile breakpoint
  // (edge case but it happens)
  window.addEventListener("resize", function () {
    if (window.innerWidth > 768) {
      mobileMenuBtn.classList.remove("active");
      navLinks.classList.remove("active");
      document.body.classList.remove("menu-open");
      document.body.style.overflow = "";
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    }
  });
}

// pricing toggle (switches between monthly/yearly prices)
function initPricingToggle() {
  const toggleSwitch = document.querySelector(".toggle-switch");
  const toggleLabels = document.querySelectorAll(".toggle-label");
  const priceAmounts = document.querySelectorAll(".pricing-price .amount");

  if (!toggleSwitch || toggleLabels.length === 0) return;

  let isYearly = false;

  toggleSwitch.addEventListener("click", function () {
    isYearly = !isYearly;
    this.classList.toggle("active", isYearly);

    // Update labels
    toggleLabels.forEach((label) => {
      const period = label.dataset.period;
      label.classList.toggle(
        "active",
        (isYearly && period === "yearly") || (!isYearly && period === "monthly")
      );
    });

    // Update prices with animation
    priceAmounts.forEach((amount) => {
      const monthly = amount.dataset.monthly;
      const yearly = amount.dataset.yearly;

      if (monthly && yearly) {
        // quick fade when switching prices
        amount.style.opacity = "0";
        setTimeout(() => {
          amount.textContent = isYearly ? yearly : monthly;
          amount.style.opacity = "1";
        }, 150);
      }
    });
  });

  // Handle click on labels
  toggleLabels.forEach((label) => {
    label.addEventListener("click", function () {
      const period = this.dataset.period;
      const shouldBeYearly = period === "yearly";

      if (shouldBeYearly !== isYearly) {
        toggleSwitch.click();
      }
    });
  });
}

// faq accordion - only one open at a time
function initFAQAccordion() {
  const faqItems = document.querySelectorAll(".faq-item");

  if (faqItems.length === 0) return;

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");

    if (!question || !answer) return;

    // set up aria attributes
    const id = "faq-" + Math.random().toString(36).substr(2, 9);
    question.setAttribute("aria-expanded", "false");
    question.setAttribute("aria-controls", id);
    answer.setAttribute("id", id);

    function toggleFAQ() {
      const isActive = item.classList.contains("active");

      // close all items and reset aria
      faqItems.forEach((otherItem) => {
        otherItem.classList.remove("active");
        otherItem
          .querySelector(".faq-question")
          ?.setAttribute("aria-expanded", "false");
      });

      // toggle current item
      if (!isActive) {
        item.classList.add("active");
        question.setAttribute("aria-expanded", "true");
      }
    }

    question.addEventListener("click", toggleFAQ);

    // keyboard support
    question.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleFAQ();
      }
    });
  });
}

// faq category filter buttons
function initFAQCategories() {
  const categoryButtons = document.querySelectorAll(".faq-category");
  const faqItems = document.querySelectorAll(".faq-item");

  if (categoryButtons.length === 0 || faqItems.length === 0) return;

  categoryButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const category = this.dataset.category;

      // Update active button
      categoryButtons.forEach((btn) => btn.classList.remove("active"));
      this.classList.add("active");

      // Filter FAQ items
      faqItems.forEach((item) => {
        const itemCategory = item.dataset.category;

        if (category === "all" || itemCategory === category) {
          item.classList.remove("hidden");
        } else {
          item.classList.add("hidden");
          item.classList.remove("active");
        }
      });
    });
  });
}

// smooth scroll for anchor links
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");

      if (href === "#") return;

      const target = document.querySelector(href);

      if (target) {
        e.preventDefault();

        const navbarHeight =
          document.querySelector(".navbar")?.offsetHeight || 0;
        const targetPosition =
          target.getBoundingClientRect().top +
          window.pageYOffset -
          navbarHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });
}

// adds shadow to navbar when scrolled
function initNavbarScroll() {
  const navbar = document.querySelector(".navbar");

  if (!navbar) return;

  window.addEventListener("scroll", function () {
    if (window.pageYOffset > 10) {
      navbar.style.boxShadow = "0 4px 6px -1px rgb(0 0 0 / 0.1)";
    } else {
      navbar.style.boxShadow = "none";
    }
  });
}

// fade-in animations when elements scroll into view
function initScrollAnimations() {
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.1,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-fadeInUp");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe elements
  document
    .querySelectorAll(
      ".feature-card, .testimonial-card, .pricing-card, .team-card"
    )
    .forEach((el) => {
      observer.observe(el);
    });
}

// Initialize scroll animations after page load
window.addEventListener("load", initScrollAnimations);
