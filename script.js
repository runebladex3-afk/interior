document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  const contactBtn = document.getElementById("contactBtn");

  // MOBILE NAVIGATION
  if (menuToggle && nav) {
    menuToggle.addEventListener("click", function () {
      const open = nav.classList.toggle("active");

      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute(
        "aria-label",
        open ? "Close navigation" : "Open navigation"
      );

      menuToggle.innerHTML = open
        ? '<span></span><span></span>'
        : '<span></span><span></span>';
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
      });
    });

    // Close menu when tapping outside it
    document.addEventListener("click", function (event) {
      const clickedInside = nav.contains(event.target) ||
                            menuToggle.contains(event.target);

      if (!clickedInside) {
        nav.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
      }
    });
  }

  // CONTACT DEMO
  if (contactBtn) {
    contactBtn.addEventListener("click", function () {
      alert(
        "Thank you for your interest in Atelier Architects. " +
        "This is a portfolio demonstration website."
      );
    });
  }
});