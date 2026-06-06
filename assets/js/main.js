function initLucideIcons() {
  if (window.lucide) {
    lucide.createIcons();
  }
}

function initMobileMenu() {
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const mobileMenu = document.querySelector("[data-mobile-menu]");

  if (!menuToggle || !mobileMenu) return;

  function renderIcon(name) {
    const icon = menuToggle.querySelector("[data-lucide]");
    if (!icon) return;
    icon.setAttribute("data-lucide", name);
    initLucideIcons();
  }

  function closeMenu() {
    mobileMenu.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
    renderIcon("menu");
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("menu-open", isOpen);
    renderIcon(isOpen ? "x" : "menu");
  });

  mobileMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  window.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
}

function initHeaderScroll() {
  const header = document.querySelector("[data-header]");
  if (!header) return;
  function handleScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 20);
  }
  window.addEventListener("scroll", handleScroll);
  handleScroll();
}

function initBackToTop() {
  const backToTop = document.querySelector(".back-to-top");
  if (!backToTop) return;
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      backToTop.classList.add("is-visible");
    } else {
      backToTop.classList.remove("is-visible");
    }
  });
}

function initReviewsSlider() {
  const track = document.querySelector(".reviews-slider-track-kono-new");
  const cards = document.querySelectorAll(".review-card-kono-new");
  const prevBtn = document.querySelector(".prev-review-btn");
  const nextBtn = document.querySelector(".next-review-btn");
  
  if (!track || cards.length === 0) return;
  
  let currentIndex = 0;
  
  function getVisibleCardsCount() {
    if (window.innerWidth >= 992) return 3;
    if (window.innerWidth >= 768) return 2;
    return 1;
  }
  
  function updateSlider() {
    const visibleCards = getVisibleCardsCount();
    const maxIndex = Math.max(0, cards.length - visibleCards);
    
    if (currentIndex > maxIndex) {
      currentIndex = maxIndex;
    }
    
    if (prevBtn) prevBtn.disabled = currentIndex === 0;
    if (nextBtn) nextBtn.disabled = currentIndex === maxIndex;
    
    const cardWidth = cards[0].getBoundingClientRect().width;
    const gap = 24; // Khoảng cách gap trong CSS
    const offset = currentIndex * (cardWidth + gap);
    
    track.style.transform = `translateX(-${offset}px)`;
  }
  
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      const visibleCards = getVisibleCardsCount();
      const maxIndex = Math.max(0, cards.length - visibleCards);
      if (currentIndex < maxIndex) {
        currentIndex++;
        updateSlider();
      }
    });
  }
  
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      if (currentIndex > 0) {
        currentIndex--;
        updateSlider();
      }
    });
  }
  
  // Hỗ trợ vuốt/kéo (swipe/drag) trên mobile và desktop
  let startX = 0;
  let isDragging = false;
  const container = document.querySelector(".reviews-slider-container-kono-new");
  if (container) {
    container.addEventListener("touchstart", (e) => {
      startX = e.touches[0].clientX;
      isDragging = true;
    }, { passive: true });
    
    container.addEventListener("touchmove", (e) => {
      if (!isDragging) return;
      const currentX = e.touches[0].clientX;
      const diffX = startX - currentX;
      
      if (Math.abs(diffX) > 50) {
        if (diffX > 0) {
          nextBtn && nextBtn.click();
        } else {
          prevBtn && prevBtn.click();
        }
        isDragging = false;
      }
    }, { passive: true });
    
    container.addEventListener("touchend", () => {
      isDragging = false;
    });
    
    container.addEventListener("mousedown", (e) => {
      startX = e.clientX;
      isDragging = true;
      container.style.cursor = "grabbing";
    });
    
    container.addEventListener("mousemove", (e) => {
      if (!isDragging) return;
      const currentX = e.clientX;
      const diffX = startX - currentX;
      if (Math.abs(diffX) > 60) {
        if (diffX > 0) {
          nextBtn && nextBtn.click();
        } else {
          prevBtn && prevBtn.click();
        }
        isDragging = false;
      }
    });
    
    window.addEventListener("mouseup", () => {
      isDragging = false;
      container.style.cursor = "grab";
    });
  }
  
  window.addEventListener("resize", updateSlider);
  updateSlider();
}

function initFancybox() {
  if (window.Fancybox) {
    Fancybox.bind('[data-fancybox="gallery"]', {
      infinite: true,
      transitionEffect: "slide"
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initLucideIcons();
  initMobileMenu();
  initHeaderScroll();
  initBackToTop();
  initReviewsSlider();
  initFancybox();
});
