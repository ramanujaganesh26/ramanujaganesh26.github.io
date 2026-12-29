/* ==========================================================================
   Kestrel Digital — Progressive Enhancement & Interactive Behaviors
   Zero dependencies, accessible native HTML5 <dialog> & ARIA state management
   ========================================================================== */

(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Toast Feedback Utility
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById("toast");
  const toastTextEl = document.getElementById("toast-text");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl || !toastTextEl) return;
    toastTextEl.textContent = message;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 4200);
  }

  /* ------------------------------------------------------------------------
     2. Sticky Header Scroll Elevation & Active Section Scroll Spy
     ------------------------------------------------------------------------ */
  const header = document.querySelector(".site-header");
  const navLinks = Array.from(document.querySelectorAll(".site-nav__link"));
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute("href")?.slice(1);
      return id ? document.getElementById(id) : null;
    })
    .filter(Boolean);

  function setActiveNav(activeId) {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute("href") === `#${activeId}`;
      link.classList.toggle("is-active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function syncHeaderState() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 18);
    if (window.scrollY < 100) {
      setActiveNav("about");
    }
  }

  window.addEventListener("scroll", syncHeaderState, { passive: true });
  syncHeaderState();

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 100) {
          setActiveNav("about");
          return;
        }
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          setActiveNav(entry.target.id);
        });
      },
      { rootMargin: "-30% 0px -58% 0px", threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  /* ------------------------------------------------------------------------
     3. Accessible Mobile Drawer
     ------------------------------------------------------------------------ */
  const drawer = document.getElementById("mobile-drawer");
  const menuOpenBtn = document.getElementById("mobile-menu-open");

  function openDrawer() {
    if (!drawer || drawer.open) return;
    drawer.showModal();
    menuOpenBtn?.setAttribute("aria-expanded", "true");
  }

  function closeDrawer() {
    if (!drawer || !drawer.open) return;
    drawer.close();
    menuOpenBtn?.setAttribute("aria-expanded", "false");
  }

  menuOpenBtn?.addEventListener("click", openDrawer);

  drawer?.addEventListener("click", (event) => {
    if (event.target === drawer) closeDrawer();
  });

  drawer?.addEventListener("close", () => {
    menuOpenBtn?.setAttribute("aria-expanded", "false");
  });

  document.querySelectorAll("[data-close-drawer], [data-drawer-link]").forEach((el) => {
    el.addEventListener("click", closeDrawer);
  });

  /* ------------------------------------------------------------------------
     4. Service & Case Study Interactive Detail Modal
     ------------------------------------------------------------------------ */
  const detailData = {
    service: {
      seo: {
        title: "Search Engine Optimization",
        serviceValue: "Search Engine Optimization",
        summary:
          "Capture compounding organic demand through technical architecture, high-intent keyword strategy, and authoritative content.",
        kpis: [
          { value: "3.2×", label: "Avg. organic traffic lift" },
          { value: "90 Days", label: "First ranking milestones" },
          { value: "100%", label: "White-hat technical audits" },
        ],
        bullets: [
          "Core Web Vitals, schema markup, and crawl-budget architecture",
          "Bottom-of-funnel keyword mapping aligned directly to pipeline revenue",
          "Digital PR and editorial authority building across industry publications",
        ],
      },
      ppc: {
        title: "Pay-Per-Click Advertising",
        serviceValue: "Pay-Per-Click Advertising",
        summary:
          "High-efficiency search, shopping, and display campaigns engineered around verified pipeline return instead of wasted clicks.",
        kpis: [
          { value: "-34%", label: "Lower cost per lead" },
          { value: "4.1×", label: "Median blended ROAS" },
          { value: "Weekly", label: "Bid & creative sprints" },
        ],
        bullets: [
          "Granular Google & Microsoft Ads campaign structuring with negative-keyword hygiene",
          "Dedicated high-converting landing page variants matched to search intent",
          "Offline CRM conversion syncing so bidding algorithms optimize for closed revenue",
        ],
      },
      social: {
        title: "Social Media Marketing",
        serviceValue: "Social Media Marketing",
        summary:
          "Distinctive organic storytelling and paid social engines that convert attention into loyal communities and direct revenue.",
        kpis: [
          { value: "+140%", label: "Avg. engagement growth" },
          { value: "24/7", label: "Community & sentiment care" },
          { value: "Multi-Format", label: "Video, carousels & UGC" },
        ],
        bullets: [
          "Platform-native editorial calendars tailored for LinkedIn, Instagram, and TikTok",
          "Systematic creative testing matrices to identify winning hooks rapidly",
          "Creator partnerships and social proof amplification tied to sales attribution",
        ],
      },
      email: {
        title: "Email Marketing",
        serviceValue: "Email Marketing",
        summary:
          "Automated lifecycle journeys and editorial newsletters that nurture prospects and maximize customer lifetime value.",
        kpis: [
          { value: "42%", label: "Avg. open rate benchmark" },
          { value: "+28%", label: "Repeat purchase lift" },
          { value: "99.4%", label: "Inbox deliverability" },
        ],
        bullets: [
          "Behavioral welcome, onboarding, win-back, and cart-recovery automations",
          "Audience segmentation by purchase cadence and engagement signals",
          "SPF/DKIM/DMARC authentication and ongoing deliverability monitoring",
        ],
      },
      content: {
        title: "Content Creation",
        serviceValue: "Content Creation",
        summary:
          "Research-backed articles, customer stories, playbooks, and interactive assets crafted to earn trust and accelerate deals.",
        kpis: [
          { value: "2.6×", label: "Time-on-page improvement" },
          { value: "Full-Funnel", label: "TOFU, MOFU & BOFU assets" },
          { value: "Subject-Led", label: "SME-interviewed writing" },
        ],
        bullets: [
          "Editorial calendars driven by sales objections and search opportunity",
          "Long-form guides, comparison pages, and conversion-focused case studies",
          "Multi-channel repurposing kits for social, email, and sales enablement",
        ],
      },
      analytics: {
        title: "Analytics and Tracking",
        serviceValue: "Analytics and Tracking",
        summary:
          "End-to-end measurement architecture that turns fragmented ad and site events into crystal-clear revenue decisions.",
        kpis: [
          { value: "100%", label: "Server-side event hygiene" },
          { value: "Real-Time", label: "Executive Looker dashboards" },
          { value: "Zero", label: "Vanity metric fluff" },
        ],
        bullets: [
          "GA4, Google Tag Manager server-side setup, and privacy-compliant consent flows",
          "Multi-touch attribution linking ad spend directly to CRM pipeline stages",
          "Funnel cohort analysis and conversion rate optimization testing roadmaps",
        ],
      },
    },
    case: {
      restaurant: {
        title: "Local Restaurant PPC Growth",
        serviceValue: "Pay-Per-Click Advertising",
        summary:
          "Rebuilt geo-targeted Google Search & Maps campaigns around high-intent dining hours, private events, and online reservations.",
        kpis: [
          { value: "+50%", label: "Website traffic growth" },
          { value: "+25%", label: "Direct sales increase" },
          { value: "5.2×", label: "Return on ad spend" },
        ],
        bullets: [
          "Segmented ad schedules to boost visibility during peak lunch and weekend booking windows",
          "Redesigned mobile menu & reservation landing pages to cut tap-to-book steps in half",
          "Implemented call and booking tracking to eliminate unproductive broad-match spend",
        ],
      },
      "b2b-saas": {
        title: "Quarry Cloud Organic Breakthrough",
        serviceValue: "Search Engine Optimization",
        summary:
          "Overhauled site taxonomy, technical performance, and solution-led comparison content for a Series B workflow platform.",
        kpis: [
          { value: "#1 Page", label: "48 target keywords" },
          { value: "+200%", label: "Organic traffic increase" },
          { value: "+84%", label: "Inbound SQL demos" },
        ],
        bullets: [
          "Resolved index bloat and cut page load times by 58% across documentation and product pages",
          "Built 35 bottom-of-funnel integration and competitor comparison hubs",
          "Earned 60+ authoritative editorial backlinks through original benchmark studies",
        ],
      },
      "retail-chain": {
        title: "Bramble Retail Social Scale",
        serviceValue: "Social Media Marketing",
        summary:
          "Combined creator-led short-form video with localized catalog ads to unify brand discovery and measurable online checkout.",
        kpis: [
          { value: "+25%", label: "Follower growth" },
          { value: "+20%", label: "Online sales lift" },
          { value: "-29%", label: "Lower customer acquisition cost" },
        ],
        bullets: [
          "Launched a modular creator studio producing 20+ fresh video hooks every month",
          "Paired organic community spotlights with dynamic retargeting product feeds",
          "Synchronized seasonal drops across social, email, and SMS for compounding launch days",
        ],
      },
    },
  };

  const detailModal = document.getElementById("detail-modal");
  const detailTitle = document.getElementById("detail-modal-title");
  const detailBody = document.getElementById("detail-modal-body");
  const detailCta = document.getElementById("detail-modal-cta");
  let activeDetailService = "Full Growth Proposal";

  function openDetailModal(type, id) {
    const entry = detailData[type]?.[id];
    if (!entry || !detailModal || !detailTitle || !detailBody) return;

    activeDetailService = entry.serviceValue;
    detailTitle.textContent = entry.title;

    const kpisHtml = entry.kpis
      .map(
        (kpi) => `
          <div class="modal__kpi">
            <strong>${kpi.value}</strong>
            <span>${kpi.label}</span>
          </div>`
      )
      .join("");

    const bulletsHtml = entry.bullets.map((b) => `<li>${b}</li>`).join("");

    detailBody.innerHTML = `
      <p>${entry.summary}</p>
      <div class="modal__kpis">${kpisHtml}</div>
      <ul class="modal__list">${bulletsHtml}</ul>
    `;

    detailModal.showModal();
  }

  document.querySelectorAll("[data-detail-type]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openDetailModal(btn.dataset.detailType, btn.dataset.detailId);
    });
  });

  function jumpToQuoteSection(serviceName) {
    const quoteRadio = document.querySelector(
      '#contact-form input[name="inquiryType"][value="quote"]'
    );
    const serviceSelect = document.getElementById("contact-service");
    const contactSection = document.getElementById("contact");

    if (quoteRadio) {
      quoteRadio.checked = true;
      quoteRadio.dispatchEvent(new Event("change", { bubbles: true }));
    }
    if (serviceSelect && serviceName) {
      const match = Array.from(serviceSelect.options).find(
        (opt) => opt.value === serviceName
      );
      if (match) serviceSelect.value = serviceName;
    }
    contactSection?.scrollIntoView({ behavior: "smooth" });
    window.setTimeout(() => {
      document.getElementById("contact-name")?.focus({ preventScroll: true });
    }, 450);
  }

  detailCta?.addEventListener("click", () => {
    detailModal?.close();
    jumpToQuoteSection(activeDetailService);
  });

  document.querySelectorAll("[data-jump-quote]").forEach((btn) => {
    btn.addEventListener("click", () => {
      jumpToQuoteSection(btn.dataset.jumpQuote);
    });
  });

  /* ------------------------------------------------------------------------
     5. Quote Consultation & Privacy Native <dialog> Modals
     ------------------------------------------------------------------------ */
  const quoteModal = document.getElementById("quote-modal");
  const quoteTopic = document.getElementById("modal-topic");
  const quoteForm = document.getElementById("quote-modal-form");
  const privacyModal = document.getElementById("privacy-modal");

  document.querySelectorAll("[data-open-quote]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!quoteModal) return;
      const topic = btn.dataset.openQuote;
      if (quoteTopic && topic) {
        const match = Array.from(quoteTopic.options).find(
          (opt) => opt.value === topic
        );
        if (match) quoteTopic.value = topic;
      }
      quoteModal.showModal();
    });
  });

  document.getElementById("open-privacy-btn")?.addEventListener("click", () => {
    privacyModal?.showModal();
  });

  document.querySelectorAll("dialog.modal").forEach((dialog) => {
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => dialog.close());
    });
  });

  quoteForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!quoteForm.checkValidity()) {
      quoteForm.reportValidity();
      return;
    }
    const formData = new FormData(quoteForm);
    const name = String(formData.get("name") || "").trim();
    const topic = String(formData.get("topic") || "your project");
    quoteForm.reset();
    quoteModal?.close();
    showToast(
      `Thanks${name ? `, ${name}` : ""}! Consultation request received for ${topic}.`
    );
  });

  /* ------------------------------------------------------------------------
     6. Team "See all team" Toggle
     ------------------------------------------------------------------------ */
  const toggleTeamBtn = document.getElementById("toggle-team-btn");
  const extraMembers = Array.from(
    document.querySelectorAll("[data-extra-member]")
  );

  toggleTeamBtn?.addEventListener("click", () => {
    const isExpanded = toggleTeamBtn.getAttribute("aria-expanded") === "true";
    const nextState = !isExpanded;
    extraMembers.forEach((card) => {
      card.hidden = !nextState;
    });
    toggleTeamBtn.setAttribute("aria-expanded", String(nextState));
    toggleTeamBtn.textContent = nextState ? "Show core team" : "See all team";
  });

  /* ------------------------------------------------------------------------
     7. Testimonials Interactive Carousel (Centered Active + Peeking Sides)
     ------------------------------------------------------------------------ */
  const viewport = document.getElementById("testimonials-viewport");
  const track = document.getElementById("testimonials-track");
  const slides = Array.from(document.querySelectorAll(".testimonial-slide"));
  const starButtons = Array.from(document.querySelectorAll("[data-go-slide]"));
  const prevBtn = document.getElementById("carousel-prev");
  const nextBtn = document.getElementById("carousel-next");

  let currentSlide = 1; // Center on slide 2 by default so left & right peeks mirror Figma

  function updateCarousel(index, { instant = false } = {}) {
    if (!viewport || !track || !slides.length) return;
    currentSlide = (index + slides.length) % slides.length;

    const targetSlide = slides[currentSlide];
    const viewportWidth = viewport.clientWidth;
    const viewportStyle = window.getComputedStyle(viewport);
    const padStart = parseFloat(viewportStyle.paddingLeft) || 0;
    const slideCenter = targetSlide.offsetLeft + targetSlide.offsetWidth / 2;
    const desiredOffset = viewportWidth / 2 - padStart - slideCenter;

    if (instant) {
      track.style.transition = "none";
      track.style.transform = `translate3d(${desiredOffset}px, 0, 0)`;
      // Force layout flush before restoring smooth transitions
      void track.offsetHeight;
      track.style.transition = "";
    } else {
      track.style.transform = `translate3d(${desiredOffset}px, 0, 0)`;
    }

    slides.forEach((slide, idx) => {
      const active = idx === currentSlide;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", String(!active));
    });

    starButtons.forEach((btn, idx) => {
      const active = idx === currentSlide;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
  }

  prevBtn?.addEventListener("click", () => updateCarousel(currentSlide - 1));
  nextBtn?.addEventListener("click", () => updateCarousel(currentSlide + 1));

  starButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.goSlide);
      if (!Number.isNaN(idx)) updateCarousel(idx);
    });
  });

  // Keyboard & pointer swipe support
  const carouselRegion = document.querySelector(".testimonials-shell");
  carouselRegion?.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      updateCarousel(currentSlide - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      updateCarousel(currentSlide + 1);
    }
  });

  let touchStartX = null;
  viewport?.addEventListener(
    "touchstart",
    (event) => {
      touchStartX = event.changedTouches[0]?.clientX ?? null;
    },
    { passive: true }
  );

  viewport?.addEventListener(
    "touchend",
    (event) => {
      if (touchStartX === null) return;
      const deltaX = (event.changedTouches[0]?.clientX ?? touchStartX) - touchStartX;
      if (Math.abs(deltaX) > 48) {
        updateCarousel(deltaX < 0 ? currentSlide + 1 : currentSlide - 1);
      }
      touchStartX = null;
    },
    { passive: true }
  );

  window.addEventListener("resize", () => updateCarousel(currentSlide, { instant: true }), {
    passive: true,
  });
  window.addEventListener("load", () => updateCarousel(currentSlide, { instant: true }));
  updateCarousel(currentSlide, { instant: true });

  /* ------------------------------------------------------------------------
     8. Contact Form & Newsletter Form Validation + Feedback
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contact-form");
  const contactStatus = document.getElementById("contact-status");

  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.checkValidity()) {
      const firstInvalid = contactForm.querySelector(":invalid");
      firstInvalid?.focus();
      contactForm.reportValidity();
      return;
    }

    const data = new FormData(contactForm);
    const inquiry = data.get("inquiryType") === "quote" ? "quote request" : "message";
    const name = String(data.get("name") || "").trim();

    if (contactStatus) {
      contactStatus.textContent = `Thank you${name ? `, ${name}` : ""}! Your ${inquiry} has been received—our team will reply within 1 business day.`;
      contactStatus.classList.add("is-visible");
    }
    showToast("Message sent! Check your inbox for our confirmation.");
    contactForm.reset();
  });

  const newsletterForm = document.getElementById("newsletter-form");
  newsletterForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!newsletterForm.checkValidity()) {
      newsletterForm.reportValidity();
      return;
    }
    const emailInput = document.getElementById("newsletter-email");
    const email = emailInput?.value.trim() || "your inbox";
    newsletterForm.reset();
    showToast(`Subscribed ${email} to Kestrel growth insights.`);
  });
})();
