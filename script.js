/* Adapted from the MIT-licensed daisyUI Developer Portfolio template. */
(function () {
  "use strict";

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#site-nav");

  function closeMenu(returnFocus = false) {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open menu");
    navigation.classList.remove("is-open");
    if (returnFocus) menuButton.focus();
  }

  menuButton.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    navigation.classList.toggle("is-open", open);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => closeMenu());
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      closeMenu(true);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 560) closeMenu();
  });

  const filterBar = document.querySelector("[data-filters]");
  const status = document.querySelector("[data-status]");
  const projects = Array.from(document.querySelectorAll("[data-projects] [data-category]"));
  const categories = ["All", ...new Set(projects.map((project) => project.dataset.category))];

  function filterProjects(category) {
    let visible = 0;
    projects.forEach((project) => {
      const show = category === "All" || project.dataset.category === category;
      project.hidden = !show;
      if (show) visible += 1;
    });

    filterBar.querySelectorAll("button").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.textContent === category));
    });
    status.textContent = `Showing ${visible} project${visible === 1 ? "" : "s"}${category === "All" ? "" : ` in ${category}`}.`;
  }

  categories.forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = category;
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => filterProjects(category));
    filterBar.append(button);
  });

  filterProjects("All");
  document.querySelector("#year").textContent = new Date().getFullYear();

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if ("IntersectionObserver" in window && !reduceMotion.matches) {
    document.documentElement.classList.add("motion-ready");
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16, rootMargin: "0px 0px -7% 0px" });

    projects.forEach((project) => revealObserver.observe(project));
  }
})();
