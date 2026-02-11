// ===== SMOOTH SCROLL SNAP =====
document.documentElement.style.scrollBehavior = "smooth";

// ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe all panels and cards
document.querySelectorAll(".panel, .project-card, .skill-tag").forEach((element) => {
  element.style.opacity = "0";
  element.style.transform = "translateY(20px)";
  element.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  observer.observe(element);
});

// ===== PARALLAX TEXT MOVEMENT =====
document.querySelectorAll(".panel").forEach(panel => {
  panel.addEventListener("mousemove", e => {
    const rect = panel.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    
    const heading = panel.querySelector("h2, h3");
    const paragraph = panel.querySelector("p");
    
    if (heading) {
      heading.style.transform = `translate(${x * 8}px, ${y * 8}px)`;
      heading.style.transition = "transform 0.3s ease-out";
    }
    
    if (paragraph) {
      paragraph.style.transform = `translate(${x * 5}px, ${y * 5}px)`;
      paragraph.style.transition = "transform 0.3s ease-out";
    }
  });

  panel.addEventListener("mouseleave", () => {
    const heading = panel.querySelector("h2, h3");
    const paragraph = panel.querySelector("p");
    
    if (heading) heading.style.transform = "translate(0, 0)";
    if (paragraph) paragraph.style.transform = "translate(0, 0)";
  });
});

// ===== LINK HOVER EFFECTS =====
document.querySelectorAll("a").forEach(link => {
  link.addEventListener("mouseenter", () => {
    // Link hover effect without cursor
  });

  link.addEventListener("mouseleave", () => {
    // Link hover effect cleanup
  });
});

// ===== SKILL TAGS & PROJECT CARDS STAGGER ANIMATION =====
const skillTags = document.querySelectorAll(".skill-tag");
skillTags.forEach((tag, index) => {
  tag.style.opacity = "0";
  tag.style.animation = `slideInUp 0.6s ease forwards`;
  tag.style.animationDelay = `${index * 0.1}s`;
});

const projectCards = document.querySelectorAll(".project-card");
projectCards.forEach((card, index) => {
  card.style.opacity = "0";
  card.style.animation = `slideInUp 0.6s ease forwards`;
  card.style.animationDelay = `${index * 0.15}s`;
});

// ===== ADD ANIMATIONS TO CSS =====
if (!document.querySelector("style[data-custom-animations]")) {
  const style = document.createElement("style");
  style.setAttribute("data-custom-animations", "true");
  style.textContent = `
    @keyframes slideInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes float {
      0%, 100% {
        transform: translateY(0px);
      }
      50% {
        transform: translateY(-10px);
      }
    }

    .skill-tag {
      animation: float 3s ease-in-out infinite;
    }

    .project-card {
      animation: float 4s ease-in-out infinite;
    }
  `;
  document.head.appendChild(style);
}

// ===== SCROLL INDICATOR & ACTIVE SECTION TRACKING =====
const sections = document.querySelectorAll(".panel");
const navLinks = document.querySelectorAll(".nav-link");

const updateActiveNav = () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    if (window.scrollY >= sectionTop - 200) {
      current = section.id;
    }
  });

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (!href || !href.startsWith("#")) return;
    const targetId = href.slice(1);

    if (targetId === current) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    } else {
      link.classList.remove("active");
      link.removeAttribute("aria-current");
    }
  });
};

window.addEventListener("scroll", () => {
  const scrollPercentage =
    (window.scrollY /
      (document.documentElement.scrollHeight - window.innerHeight)) *
    100;
  document.documentElement.style.setProperty(
    "--scroll-percentage",
    scrollPercentage + "%"
  );

  updateActiveNav();
});

// ===== PAGE LOAD ANIMATION =====
window.addEventListener("load", () => {
  document.body.style.opacity = "1";
  updateActiveNav();
});

// ===== MOBILE NAV TOGGLE =====
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

if (hamburger && navMenu) {
  hamburger.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    hamburger.classList.toggle("active", isOpen);
    hamburger.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 768 && navMenu.classList.contains("open")) {
        navMenu.classList.remove("open");
        hamburger.classList.remove("active");
        hamburger.setAttribute("aria-expanded", "false");
      }
    });
  });
}

// ===== SCROLL TO TOP BUTTON =====
const scrollToTop = document.getElementById('scrollToTop');

if (scrollToTop) {
  // Show/hide button based on scroll position
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      scrollToTop.classList.add('visible');
    } else {
      scrollToTop.classList.remove('visible');
    }
  });

  // Scroll to top when clicked
  scrollToTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// ===== LOG SUCCESS =====
console.log("✨ Portfolio animations loaded successfully!");

