// Auto update footer year
document.addEventListener("DOMContentLoaded", function () {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});

// Smooth scroll shadow
window.addEventListener("scroll", function () {
  const header = document.querySelector(".main-header");
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// ===================== HERO: Reveal + Petals PNG + Parallax + Cotton Rotate =====================

// ===================== HERO: Full Track Slider + Petals PNG + Parallax + Cotton Rotate =====================


/* slider*/

document.addEventListener("DOMContentLoaded", function () {
  const sliderTrack = document.querySelector(".hero-slider-track");
  const slides = document.querySelectorAll(".hero-slide");
  const prevBtn = document.querySelector(".hero-prev");
  const nextBtn = document.querySelector(".hero-next");
  const dots = document.querySelectorAll(".hero-dot");

  if (!sliderTrack || !slides.length) return;

  let currentSlide = 0;
  let autoSlide;

  function showSlide(index) {
    if (index < 0) {
      currentSlide = slides.length - 1;
    } else if (index >= slides.length) {
      currentSlide = 0;
    } else {
      currentSlide = index;
    }

    sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

    dots.forEach(function (dot) {
      dot.classList.remove("active");
    });

    if (dots[currentSlide]) {
      dots[currentSlide].classList.add("active");
    }

    slides.forEach(function (slide) {
      slide.classList.remove("is-active");
    });

    slides[currentSlide].classList.add("is-active");
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  function prevSlide() {
    showSlide(currentSlide - 1);
  }

  function startAutoSlide() {
    autoSlide = setInterval(nextSlide, 3000);
  }

  function stopAutoSlide() {
    clearInterval(autoSlide);
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      stopAutoSlide();
      nextSlide();
      startAutoSlide();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      stopAutoSlide();
      prevSlide();
      startAutoSlide();
    });
  }

  dots.forEach(function (dot) {
    dot.addEventListener("click", function () {
      const slideIndex = Number(this.getAttribute("data-slide"));

      stopAutoSlide();
      showSlide(slideIndex);
      startAutoSlide();
    });
  });

  showSlide(0);
  startAutoSlide();
});

/*slider end*/

document.addEventListener("DOMContentLoaded", function () {

  // Reveal
  document.querySelectorAll(".hero-reveal").forEach((el) => {
    requestAnimationFrame(() => el.classList.add("show"));
  });

  // Petals (PNG)
  const layer = document.querySelector(".petals-layer");
  if (layer) {
    const count = window.innerWidth < 768 ? 10 : 16;

    for (let i = 0; i < count; i++) {
      const img = document.createElement("img");
      img.src = Math.random() > 0.5
        ? "assets/images/decor/petal-1.png"
        : "assets/images/decor/petal-2.png";
      img.className = "petal";

      const left = Math.random() * 100;
      const duration = 7 + Math.random() * 7;   // 7–14s
      const delay = Math.random() * 6;          // 0–6s
      const size = 16 + Math.random() * 18;     // 16–34px
      const drift = 40 + Math.random() * 100;   // 40–140px
      const x = (Math.random() * 30 - 15);      // -15..15

      img.style.left = left + "%";
      img.style.width = size + "px";
      img.style.animationDuration = duration + "s";
      img.style.animationDelay = delay + "s";
      img.style.setProperty("--drift", drift + "px");
      img.style.setProperty("--x", x + "px");
      img.style.opacity = (0.40 + Math.random() * 0.45).toFixed(2);

      layer.appendChild(img);
    }
  }

  // Parallax (mouse drift desktop only)
  const floats = document.querySelectorAll(".hero-float[data-depth]");
  const isDesktop = window.matchMedia("(min-width: 992px)").matches;

  if (floats.length && isDesktop) {
    const hero = document.querySelector(".hero-premium");
    let mouseX = 0, mouseY = 0;

    hero.addEventListener("mousemove", (e) => {
      const rect = hero.getBoundingClientRect();
      mouseX = (e.clientX - rect.left) / rect.width - 0.5;
      mouseY = (e.clientY - rect.top) / rect.height - 0.5;
    });

    function animate() {
      floats.forEach((el) => {
        const depth = parseFloat(el.getAttribute("data-depth")) || 0.1;
        const x = mouseX * 40 * depth;
        const y = mouseY * 30 * depth;
        el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${el.dataset.r || 0}deg)`;
      });
      requestAnimationFrame(animate);
    }
    animate();
  }

  // Cotton rotate on scroll (subtle premium)
  const cottons = document.querySelectorAll(".hero-float.cotton");
  function onScroll() {
    const y = window.scrollY || 0;
    cottons.forEach((el, i) => {
      const base = (i % 2 === 0) ? 10 : -8;
      const rot = base + (y * 0.03);
      el.dataset.r = rot.toFixed(2);
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
});

// ===== Product slider controls + drag =====//
// ===================== PRODUCT SIZE SLIDER =====================
// ===================== ULTRA PREMIUM REVIEWS SLIDER =====================
document.addEventListener("DOMContentLoaded", function () {
  const section = document.querySelector("#reviews.reviews-premium");
  if (!section) return;

  const slider = section.querySelector("#reviewSlider");
  const prevBtn = section.querySelector('[data-review-slide="prev"]');
  const nextBtn = section.querySelector('[data-review-slide="next"]');
  const progressBar = section.querySelector(".review-slider-progress span");

  if (!slider) return;

  function getScrollAmount() {
    const card = slider.querySelector(".review-card");
    if (!card) return 320;

    const gap = parseInt(window.getComputedStyle(slider).gap) || 20;
    return card.offsetWidth + gap;
  }

  function updateProgress() {
    if (!progressBar) return;

    const maxScroll = slider.scrollWidth - slider.clientWidth;
    const percentage = maxScroll <= 0 ? 100 : (slider.scrollLeft / maxScroll) * 100;
    progressBar.style.width = `${Math.max(8, percentage)}%`;
  }

  function goNext() {
    const amount = getScrollAmount();
    const maxScroll = slider.scrollWidth - slider.clientWidth;

    if (slider.scrollLeft >= maxScroll - 8) {
      slider.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      slider.scrollBy({ left: amount, behavior: "smooth" });
    }
  }

  function goPrev() {
    const amount = getScrollAmount();

    if (slider.scrollLeft <= 8) {
      slider.scrollTo({ left: slider.scrollWidth, behavior: "smooth" });
    } else {
      slider.scrollBy({ left: -amount, behavior: "smooth" });
    }
  }

  if (nextBtn) nextBtn.addEventListener("click", goNext);
  if (prevBtn) prevBtn.addEventListener("click", goPrev);

  /* Desktop drag */
  let isDown = false;
  let startX = 0;
  let scrollLeft = 0;

  slider.addEventListener("mousedown", function (e) {
    isDown = true;
    slider.classList.add("dragging");
    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
  });

  slider.addEventListener("mouseleave", function () {
    isDown = false;
    slider.classList.remove("dragging");
  });

  slider.addEventListener("mouseup", function () {
    isDown = false;
    slider.classList.remove("dragging");
  });

  slider.addEventListener("mousemove", function (e) {
    if (!isDown) return;

    e.preventDefault();
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 1.25;
    slider.scrollLeft = scrollLeft - walk;
  });

  slider.addEventListener("scroll", updateProgress);
  window.addEventListener("resize", updateProgress);

  updateProgress();
});
// ===== PRODUCT slider END =====

// ===================== ULTRA PREMIUM PRODUCT TYPE SLIDER =====================
// ===================== PRODUCT TYPE AUTO 1-BY-1 SLIDER =====================
document.addEventListener("DOMContentLoaded", function () {
  const section = document.querySelector("#products-type");
  if (!section) return;

  const slider = section.querySelector("#productSliderType");
  const cards = section.querySelectorAll(".product-card-Type");
  const prevBtn = section.querySelector('[data-slide="prev"]');
  const nextBtn = section.querySelector('[data-slide="next"]');

  if (!slider || !cards.length) return;

  let autoTimer = null;
  const autoDelay = 2600;

  function getScrollAmount() {
    const card = slider.querySelector(".product-card-Type");
    const gap = parseInt(window.getComputedStyle(slider).gap) || 16;
    return card.offsetWidth + gap;
  }

  function goNext() {
    const amount = getScrollAmount();
    const maxScroll = slider.scrollWidth - slider.clientWidth;

    if (slider.scrollLeft >= maxScroll - 10) {
      slider.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      slider.scrollBy({ left: amount, behavior: "smooth" });
    }
  }

  function goPrev() {
    const amount = getScrollAmount();

    if (slider.scrollLeft <= 10) {
      slider.scrollTo({ left: slider.scrollWidth, behavior: "smooth" });
    } else {
      slider.scrollBy({ left: -amount, behavior: "smooth" });
    }
  }

  function startAutoSlide() {
    stopAutoSlide();
    autoTimer = setInterval(goNext, autoDelay);
  }

  function stopAutoSlide() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      stopAutoSlide();
      goNext();
      startAutoSlide();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      stopAutoSlide();
      goPrev();
      startAutoSlide();
    });
  }

  slider.addEventListener("mouseenter", stopAutoSlide);
  slider.addEventListener("mouseleave", startAutoSlide);
  slider.addEventListener("touchstart", stopAutoSlide, { passive: true });
  slider.addEventListener("touchend", startAutoSlide, { passive: true });

  startAutoSlide();
});

// ===================== PRODUCT TYPE END ===================== //

// ===================== REVIEWS AUTO SLIDER 1-BY-1 =====================
document.addEventListener("DOMContentLoaded", function () {
  const section = document.querySelector("#reviews");
  if (!section) return;

  const slider = section.querySelector("#reviewSlider");
  const cards = section.querySelectorAll(".review-card");
  const prevBtn = section.querySelector('[data-review-slide="prev"]');
  const nextBtn = section.querySelector('[data-review-slide="next"]');

  if (!slider || !cards.length) return;

  let autoTimer = null;
  const autoDelay = 2600;

  function getScrollAmount() {
    const card = slider.querySelector(".review-card");
    const gap = parseInt(window.getComputedStyle(slider).gap) || 18;
    return card.offsetWidth + gap;
  }

  function goNext() {
    const amount = getScrollAmount();
    const maxScroll = slider.scrollWidth - slider.clientWidth;

    if (slider.scrollLeft >= maxScroll - 10) {
      slider.scrollTo({
        left: 0,
        behavior: "smooth"
      });
    } else {
      slider.scrollBy({
        left: amount,
        behavior: "smooth"
      });
    }
  }

  function goPrev() {
    const amount = getScrollAmount();

    if (slider.scrollLeft <= 10) {
      slider.scrollTo({
        left: slider.scrollWidth,
        behavior: "smooth"
      });
    } else {
      slider.scrollBy({
        left: -amount,
        behavior: "smooth"
      });
    }
  }

  function startAutoSlide() {
    stopAutoSlide();
    autoTimer = setInterval(goNext, autoDelay);
  }

  function stopAutoSlide() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      stopAutoSlide();
      goNext();
      startAutoSlide();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      stopAutoSlide();
      goPrev();
      startAutoSlide();
    });
  }

  slider.addEventListener("mouseenter", stopAutoSlide);
  slider.addEventListener("mouseleave", startAutoSlide);
  slider.addEventListener("touchstart", stopAutoSlide, { passive: true });
  slider.addEventListener("touchend", startAutoSlide, { passive: true });

  startAutoSlide();
});

// ===================== REVIEWS AUTO SLIDER END ===================== //
document.getElementById("year").textContent = new Date().getFullYear();


//===================== PRODUCT QUANTITY ===================== //

document.addEventListener("DOMContentLoaded", function () {
  const productSlider = document.getElementById("productSlider");
  const prevBtn = document.querySelector('[data-slide="prev"]');
  const nextBtn = document.querySelector('[data-slide="next"]');

  if (!productSlider) return;

  function getSlideWidth() {
    const card = productSlider.querySelector(".product-card");
    if (!card) return 300;

    const sliderStyle = window.getComputedStyle(productSlider);
    const gap = parseInt(sliderStyle.columnGap || sliderStyle.gap, 10) || 24;

    return card.offsetWidth + gap;
  }

  function slideNext() {
    const maxScroll = productSlider.scrollWidth - productSlider.clientWidth;

    if (productSlider.scrollLeft >= maxScroll - 5) {
      productSlider.scrollTo({
        left: 0,
        behavior: "smooth"
      });
    } else {
      productSlider.scrollBy({
        left: getSlideWidth(),
        behavior: "smooth"
      });
    }
  }

  function slidePrev() {
    if (productSlider.scrollLeft <= 5) {
      productSlider.scrollTo({
        left: productSlider.scrollWidth,
        behavior: "smooth"
      });
    } else {
      productSlider.scrollBy({
        left: -getSlideWidth(),
        behavior: "smooth"
      });
    }
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", function (e) {
      e.preventDefault();
      slideNext();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", function (e) {
      e.preventDefault();
      slidePrev();
    });
  }

  setInterval(slideNext, 3000);
});





// ===================== TECHNOLOGY PAGE JS =====================

document.addEventListener("DOMContentLoaded", function () {

  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Navbar scroll shadow
  const header = document.querySelector(".main-header");

  function handleHeaderScroll() {
    if (!header) return;

    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", handleHeaderScroll, {
    passive: true
  });

  handleHeaderScroll();

  // Technology hero reveal
  document.querySelectorAll(".tech-reveal").forEach((el) => {
    requestAnimationFrame(() => {
      el.classList.add("show");
    });
  });

  // Close mobile menu after clicking link
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  const navbarCollapse = document.querySelector(".navbar-collapse");

  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      if (!navbarCollapse) return;

      if (navbarCollapse.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
        bsCollapse.hide();
      }
    });
  });

});


// ===================== WHY US PAGE JS =====================

document.addEventListener("DOMContentLoaded", function () {

  // Auto update footer year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Navbar scroll shadow
  const header = document.querySelector(".main-header");

  function handleHeaderScroll() {
    if (!header) return;

    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", handleHeaderScroll, {
    passive: true
  });

  handleHeaderScroll();

  // Why page reveal animation
  document.querySelectorAll(".why-page-reveal").forEach((el) => {
    requestAnimationFrame(() => {
      el.classList.add("show");
    });
  });

  // Close mobile navbar after link click
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  const navbarCollapse = document.querySelector(".navbar-collapse");

  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      if (!navbarCollapse) return;

      if (navbarCollapse.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
        bsCollapse.hide();
      }
    });
  });

});



// ===================== REVIEWS PAGE JS =====================

document.addEventListener("DOMContentLoaded", function () {

  // Auto update footer year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Navbar scroll shadow
  const header = document.querySelector(".main-header");

  function handleHeaderScroll() {
    if (!header) return;

    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", handleHeaderScroll, {
    passive: true
  });

  handleHeaderScroll();

  // Reviews page reveal animation
  document.querySelectorAll(".reviews-page-reveal").forEach((el) => {
    requestAnimationFrame(() => {
      el.classList.add("show");
    });
  });

  // Reviews page slider controls + drag
  const reviewsPageSlider = document.getElementById("reviewsPageSlider");

  if (reviewsPageSlider) {
    const prevBtn = document.querySelector('[data-reviews-page-slide="prev"]');
    const nextBtn = document.querySelector('[data-reviews-page-slide="next"]');

    function scrollByReviewCard(dir) {
      const card = reviewsPageSlider.querySelector(".reviews-page-card");
      const step = card ? card.getBoundingClientRect().width + 18 : 330;

      reviewsPageSlider.scrollBy({
        left: dir * step,
        behavior: "smooth"
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => scrollByReviewCard(-1));
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => scrollByReviewCard(1));
    }

    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;

    reviewsPageSlider.addEventListener("mousedown", (e) => {
      isDown = true;
      reviewsPageSlider.classList.add("dragging");
      startX = e.pageX - reviewsPageSlider.offsetLeft;
      scrollLeft = reviewsPageSlider.scrollLeft;
    });

    window.addEventListener("mouseup", () => {
      isDown = false;
      reviewsPageSlider.classList.remove("dragging");
    });

    window.addEventListener("mousemove", (e) => {
      if (!isDown) return;

      e.preventDefault();
      const x = e.pageX - reviewsPageSlider.offsetLeft;
      const walk = (x - startX) * 1.2;
      reviewsPageSlider.scrollLeft = scrollLeft - walk;
    });
  }

  // Close mobile navbar after link click
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  const navbarCollapse = document.querySelector(".navbar-collapse");

  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      if (!navbarCollapse) return;

      if (navbarCollapse.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
        bsCollapse.hide();
      }
    });
  });

});


// ===================== FAQS PAGE JS =====================

document.addEventListener("DOMContentLoaded", function () {

  // Auto update footer year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Navbar scroll shadow
  const header = document.querySelector(".main-header");

  function handleHeaderScroll() {
    if (!header) return;

    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", handleHeaderScroll, {
    passive: true
  });

  handleHeaderScroll();

  // FAQ page reveal animation
  document.querySelectorAll(".faqs-page-reveal").forEach((el) => {
    requestAnimationFrame(() => {
      el.classList.add("show");
    });
  });

  // FAQ search
  const faqSearchInput = document.getElementById("faqSearchInput");
  const faqItems = document.querySelectorAll(".faq-search-item");
  const faqNoResult = document.getElementById("faqNoResult");
  const faqGroupTitles = document.querySelectorAll(".faq-group-title");

  if (faqSearchInput && faqItems.length) {
    faqSearchInput.addEventListener("input", function () {
      const query = faqSearchInput.value.toLowerCase().trim();
      let visibleCount = 0;

      faqItems.forEach((item) => {
        const text = item.innerText.toLowerCase();

        if (text.includes(query)) {
          item.style.display = "";
          visibleCount++;
        } else {
          item.style.display = "none";
        }
      });

      faqGroupTitles.forEach((title) => {
        title.style.display = query ? "none" : "";
      });

      if (faqNoResult) {
        faqNoResult.classList.toggle("show", visibleCount === 0);
      }
    });
  }

  // Close mobile navbar after link click
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  const navbarCollapse = document.querySelector(".navbar-collapse");

  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      if (!navbarCollapse) return;

      if (navbarCollapse.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
        bsCollapse.hide();
      }
    });
  });

});




// ===================== CONTACT PAGE JS =====================

document.addEventListener("DOMContentLoaded", function () {

  // Auto update footer year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Navbar scroll shadow
  const header = document.querySelector(".main-header");

  function handleHeaderScroll() {
    if (!header) return;

    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", handleHeaderScroll, {
    passive: true
  });

  handleHeaderScroll();

  // Contact page reveal animation
  document.querySelectorAll(".contact-page-reveal").forEach((el) => {
    requestAnimationFrame(() => {
      el.classList.add("show");
    });
  });

  // Contact form to WhatsApp
  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("contactName")?.value.trim() || "";
      const phone = document.getElementById("contactPhone")?.value.trim() || "";
      const type = document.getElementById("contactType")?.value.trim() || "";
      const city = document.getElementById("contactCity")?.value.trim() || "";
      const message = document.getElementById("contactMessage")?.value.trim() || "";

      const whatsappMessage =
        `Hi FlyDayz Team,%0A%0A` +
        `I want to send an enquiry.%0A%0A` +
        `Name: ${encodeURIComponent(name)}%0A` +
        `Phone: ${encodeURIComponent(phone)}%0A` +
        `Enquiry Type: ${encodeURIComponent(type)}%0A` +
        `City / Area: ${encodeURIComponent(city)}%0A` +
        `Message: ${encodeURIComponent(message)}`;

      window.open(`https://wa.me/917209770033?text=${whatsappMessage}`, "_blank");
    });
  }

  // Close mobile navbar after link click
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  const navbarCollapse = document.querySelector(".navbar-collapse");

  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      if (!navbarCollapse) return;

      if (navbarCollapse.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
        bsCollapse.hide();
      }
    });
  });

});