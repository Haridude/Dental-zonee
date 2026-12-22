const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const revealItems = document.querySelectorAll(".reveal");
const brokenImages = document.querySelectorAll("img");
const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

const staggeredGroups = document.querySelectorAll(
  ".service-grid, .doctor-track, .location-grid"
);

if (!motionQuery.matches) {
  staggeredGroups.forEach((group) => {
    group.querySelectorAll(".reveal").forEach((item, index) => {
      item.style.setProperty("--reveal-delay", `${Math.min(index * 65, 260)}ms`);
    });
  });
}

const closeMenu = () => {
  if (!menuToggle || !navLinks) {
    return;
  }

  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
};

const setHeaderState = () => {
  if (!header) {
    return;
  }

  header.classList.toggle("scrolled", window.scrollY > 18);
};

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("menu-open", isOpen);
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      closeMenu();
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  document.addEventListener("click", (event) => {
    if (!navLinks.classList.contains("open")) {
      return;
    }

    if (event.target.closest(".nav-shell")) {
      return;
    }

    closeMenu();
  });
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -70px 0px" }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

const hideBrokenImage = (img) => {
  img.classList.add("is-broken");
  img.alt = "";
  img.setAttribute("aria-hidden", "true");
};

brokenImages.forEach((img) => {
  img.addEventListener(
    "error",
    () => {
      hideBrokenImage(img);
    },
    { once: true }
  );

  if (img.complete && img.naturalWidth === 0) {
    hideBrokenImage(img);
  }
});

// Mouse-only light follows the pointer without doing work on touch devices.
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches && !motionQuery.matches) {
  let framePending = false;
  let pointerX = 50;
  let pointerY = 20;

  window.addEventListener(
    "pointermove",
    (event) => {
      pointerX = (event.clientX / window.innerWidth) * 100;
      pointerY = (event.clientY / window.innerHeight) * 100;

      if (framePending) {
        return;
      }

      framePending = true;
      window.requestAnimationFrame(() => {
        document.body.style.setProperty("--cursor-x", `${pointerX}%`);
        document.body.style.setProperty("--cursor-y", `${pointerY}%`);
        framePending = false;
      });
    },
    { passive: true }
  );
}
