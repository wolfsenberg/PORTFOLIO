// GALLERY DATA FOR EACH PROJECT - ONLY FOR PROJECTS WITH GALLERIES
const projectGalleries = {
  gallery1: {
    images: [
      "SURROUNDSENSE/SURROUNDSENSE_WELCOME.png",
      "SURROUNDSENSE/SURROUNDSENSE2D.png", 
      "SURROUNDSENSE/SURROUNDSENSE_TEST.png",
      "SURROUNDSENSE/SURROUNDSENSE3D.png"
    ],
    currentIndex: 0,
  },
  gallery2: {
    images: [
      "PROJECT ZERO.png",
    ],
    currentIndex: 0,
  },
  gallery3: {
    images: [
      "ATIMONAN/ATIMONAN_LOGIN.png",
      "ATIMONAN/ATIMONAN_HOME.png",
      "ATIMONAN/ATIMONAN_SERVICES.png",
      "ATIMONAN/ATIMONAN_NEWS.png",
      "ATIMONAN/ATIMONAN_ABOUT.png",
      "ATIMONAN/ATIMONAN_CONTACT.png",
    ],
    currentIndex: 0,
  },
  gallery4: {
    images: [
      "POKEMON_FINDER.png",
    ],
    currentIndex: 0,
  },
  gallery5: {
    images: [
      "MOVIEBOXD1.png",
      "MOVIEBOXD2.png",
    ],
    currentIndex: 0,
  },
  gallery6: {
    images: [
      "BUSINESS_CARD.png",
    ],
    currentIndex: 0,
  },
  gallery7: {
    images: [
      "STRAWHATS.png",
    ],
    currentIndex: 0,
  },
  gallery8: {
    images: [
      "RFID_GRADE.png",
    ],
    currentIndex: 0,
  },
};

// MODAL FUNCTIONS
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    
    modal.style.opacity = "0";
    modal.style.display = "block";
    
    document.body.classList.add('modal-open');
    document.body.style.overflow = "hidden";
    
    setTimeout(() => {
      modal.style.opacity = "1";
      modal.style.transition = "opacity 0.3s ease";
    }, 10);

    // INITIALIZE GALLERY IF IT EXISTS
    const galleryId = modal.querySelector(".project-gallery")?.id;
    if (galleryId && projectGalleries[galleryId]) {
      initializeGallery(galleryId);
      const gallery = modal.querySelector(".project-gallery");
      if (gallery) {
        gallery.classList.add("has-images");
      }
    }

    if (projectGithubLinks[modalId]) {
      addGithubLink(modal, projectGithubLinks[modalId]);
    }
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    
    modal.style.opacity = "0";
    modal.style.transition = "opacity 0.3s ease";
    
    setTimeout(() => {
      modal.style.display = "none";
      modal.style.opacity = "1"; 
      
      // RESTORE SCROLLBAR
      document.body.classList.remove('modal-open');
      document.body.style.overflow = "";
    }, 300);
  }
}

// CLOSE MODAL WHEN CLICKING OUTSIDE OF THE MODAL CONTENT
document.addEventListener('click', function (event) {
  const modals = document.querySelectorAll(".modal");
  modals.forEach((modal) => {
    if (modal.style.display === "block" && event.target === modal) {
      closeModal(modal.id);
    }
  });
});

// CLOSE MODAL WITH ESCAPE KEY
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    const modals = document.querySelectorAll(".modal");
    modals.forEach((modal) => {
      if (modal.style.display === "block") {
        closeModal(modal.id);
      }
    });
  }
});


// GALLERY FUNCTIOS
function initializeGallery(galleryId) {
  const gallery = projectGalleries[galleryId];
  if (!gallery) return;

  gallery.currentIndex = 0;
  
  const galleryElement = document.getElementById(galleryId);
  if (galleryElement) {
    const images = galleryElement.querySelectorAll(".gallery-image");
    const dots = galleryElement.querySelectorAll(".gallery-dot");
    
    // RESET ALL IMAGES
    images.forEach(img => img.classList.remove("active"));
    dots.forEach(dot => dot.classList.remove("active"));
  }
  
  showImage(galleryId, gallery.currentIndex);
  updateDots(galleryId, gallery.currentIndex);

  // SHOW/HIDE NAVIGATION BUTTONS BASED ON IMAGE COUNT
  const navButtons = galleryElement.querySelectorAll(".gallery-nav");
  const dotsContainer = galleryElement.querySelector(".gallery-dots");

  if (gallery.images.length > 1) {
    navButtons.forEach((btn) => btn.classList.add("show"));
    if (dotsContainer) dotsContainer.style.display = "flex";
  } else {
    navButtons.forEach((btn) => btn.classList.remove("show"));
    if (dotsContainer) dotsContainer.style.display = "none";
  }
}

function changeImage(galleryId, direction) {
  const gallery = projectGalleries[galleryId];
  if (!gallery) return;

  gallery.currentIndex += direction;

  // WRAP AROUND
  if (gallery.currentIndex >= gallery.images.length) {
    gallery.currentIndex = 0;
  } else if (gallery.currentIndex < 0) {
    gallery.currentIndex = gallery.images.length - 1;
  }

  showImage(galleryId, gallery.currentIndex);
  updateDots(galleryId, gallery.currentIndex);
}

function currentImage(galleryId, index) {
  const gallery = projectGalleries[galleryId];
  if (!gallery) return;

  gallery.currentIndex = index - 1; // CONVERT TO 0-BASED INDEX
  showImage(galleryId, gallery.currentIndex);
  updateDots(galleryId, gallery.currentIndex);
}

// GITHUB LINKS FOR SPECIFIC PROJECTS
const projectGithubLinks = {
  'modal4': 'https://wolfsenberg.github.io/pokemon_finder/',
  'modal6': 'https://wolfsenberg.github.io/my_digital_business_card/',
  'modal7': 'https://wolfsenberg.github.io/semantic_web_sample/'
};

function addGithubLink(modal, githubUrl) {
  // avoid duplicates
  if (modal.querySelector('.github-link')) return;
  
  const linkContainer = document.createElement('div');
  linkContainer.className = 'github-link-container';
  
  const githubLink = document.createElement('a');
  githubLink.href = githubUrl;
  githubLink.target = '_blank';
  githubLink.rel = 'noopener noreferrer';
  githubLink.className = 'github-link';
  githubLink.innerHTML = '<i class="fab fa-github"></i> View Deployed GitHub Page';
  
  linkContainer.appendChild(githubLink);
  
  const description = modal.querySelector('.modal-description');
  if (description) {
    description.parentNode.insertBefore(linkContainer, description.nextSibling);
  }
}


function showImage(galleryId, index) {
  const galleryElement = document.getElementById(galleryId);
  if (!galleryElement) return;

  const images = galleryElement.querySelectorAll(".gallery-image");
  const gallery = projectGalleries[galleryId];

  // HIDE ALL IMAGES FIRST
  images.forEach((img) => {
    img.classList.remove("active");
  });

  // SHOW ONLY THE CURRENT IMAGE
  if (gallery && gallery.images[index] && images[index]) {
    images[index].classList.add("active");
  }

  // HIDE NAVIGATION IF ONLY ONE IMAGE
  const navButtons = galleryElement.querySelectorAll(".gallery-nav");
  const dots = galleryElement.querySelector(".gallery-dots");

  if (gallery && gallery.images.length <= 1) {
    navButtons.forEach((btn) => btn.classList.remove("show"));
    if (dots) dots.style.display = "none";
  } else {
    navButtons.forEach((btn) => btn.classList.add("show"));
    if (dots) dots.style.display = "flex";
  }
}

function updateDots(galleryId, activeIndex) {
  const galleryElement = document.getElementById(galleryId);
  if (!galleryElement) return;

  const dots = galleryElement.querySelectorAll(".gallery-dot");
  
  dots.forEach(dot => dot.classList.remove("active"));
  
  if (dots[activeIndex]) {
    dots[activeIndex].classList.add("active");
  }
}

// MOBILE MENU TOGGLE
function toggleMobileMenu() {
  const navMenu = document.querySelector(".nav-menu");
  const menuBtn = document.querySelector(".mobile-menu-btn i");

  if (navMenu && menuBtn) {
    navMenu.classList.toggle("active");
    if (navMenu.classList.contains("active")) {
      menuBtn.classList.remove("fa-bars");
      menuBtn.classList.add("fa-times");
    } else {
      menuBtn.classList.remove("fa-times");
      menuBtn.classList.add("fa-bars");
    }
  }
}

// KEYBOARD NAVIGATION FOR GALLERY
document.addEventListener("keydown", function (event) {
  const openModal = document.querySelector('.modal[style*="block"]');
  if (!openModal) return;

  const gallery = openModal.querySelector(".project-gallery");
  if (!gallery) return;

  const galleryId = gallery.id;

  if (event.key === "ArrowLeft") {
    event.preventDefault();
    changeImage(galleryId, -1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    changeImage(galleryId, 1);
  }
});

// NAVIGATION SCROLL EFFECT AND ACTIVE LINK HIGHLIGHTING
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll(".section, .header");

  if (navbar) {
    // ADD SCROLLED CLASS TO NAVBAR
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }

  // UPDATE ACTIVE NAVIGATION LINK
  let current = "home";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 150; // INCREASED OFFSET
    const sectionHeight = section.clientHeight;
    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  const certificationsSection = document.getElementById("certifications");
  if (certificationsSection) {
    const certTop = certificationsSection.offsetTop - 150;
    const certBottom = certTop + certificationsSection.clientHeight;
    if (scrollY >= certTop && scrollY < certBottom) {
      current = "certifications";
    }
  }

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

// SMOOTH SCROLL FOR NAVIGATION LINKS
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href").substring(1);
    const targetSection = document.getElementById(targetId);
    const navbar = document.querySelector(".navbar");

    if (targetSection && navbar) {
      const navHeight = navbar.offsetHeight;

      window.scrollTo({
        top: targetSection.offsetTop - navHeight,
        behavior: "smooth",
      });
    }

    // CLOSE MOBILE MENU IF OPEN
    const navMenu = document.querySelector(".nav-menu");
    const menuBtn = document.querySelector(".mobile-menu-btn i");
    if (navMenu && navMenu.classList.contains("active")) {
      navMenu.classList.remove("active");
      if (menuBtn) {
        menuBtn.classList.remove("fa-times");
        menuBtn.classList.add("fa-bars");
      }
    }
  });
});

// ADD INTERACTIVE EFFECTS
document.addEventListener("DOMContentLoaded", function () {
  // MOUSE TRACKING EFFECT TO CARDS
  const cards = document.querySelectorAll(
    ".project-card, .education-item, .achievement-item, .certification-item, .skill-category"
  );

  cards.forEach((card) => {
    card.addEventListener("mousemove", function (e) {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;

      if (card.classList.contains("project-card")) {
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px) scale(1.02)`;
      } else {
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
      }
    });

    card.addEventListener("mouseleave", function () {
      card.style.transform =
        "perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)";
    });
  });

  // INTERSECTION OBSERVE FOR ANIMATIONS
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  document.querySelectorAll(".section").forEach((section) => {
    section.style.opacity = "0";
    section.style.transform = "translateY(50px)";
    section.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(section);
  });

  // TYPING EFFECT TO TAGLINE
  const tagline = document.querySelector(".tagline");
  if (tagline) {
    const text = tagline.textContent;
    tagline.textContent = "";

    let i = 0;
    const typeWriter = () => {
      if (i < text.length) {
        tagline.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
      }
    };

    setTimeout(typeWriter, 2000);
  }
});

// TOUCH/SWIPE SUPPORT FOR MOBILE GALLERIES
let touchStartX = 0;
let touchEndX = 0;

function handleSwipe(galleryId) {
  if (!galleryId) return;

  if (touchEndX < touchStartX - 50) {
    // SWIPE LEFT - NEXT IMAGE
    changeImage(galleryId, 1);
  }
  if (touchEndX > touchStartX + 50) {
    // SWIPE RIGHT - PREVIOUS IMAGE
    changeImage(galleryId, -1);
  }
}

document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".gallery-images").forEach((gallery) => {
    const galleryContainer = gallery.closest(".project-gallery");
    const galleryId = galleryContainer ? galleryContainer.id : null;

    gallery.addEventListener("touchstart", function (e) {
      touchStartX = e.changedTouches[0].screenX;
    });

    gallery.addEventListener("touchend", function (e) {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe(galleryId);
    });
  });
});

// EXPORT FUNCTIONS FOR GLOBAL USE
window.openModal = openModal;
window.closeModal = closeModal;
window.toggleMobileMenu = toggleMobileMenu;
window.changeImage = changeImage;
window.currentImage = currentImage;