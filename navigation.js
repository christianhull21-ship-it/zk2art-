(() => {
  const menu = document.querySelector(".mobile-overlay");
  const toggle = document.querySelector(".hamburgerContainer .hamburger-btn");
  const close = menu.querySelector(".close");
  const mobile = matchMedia("(max-width: 900px)");

  function setOpen(open) {
    menu.classList.toggle("active", open);
    document.body.classList.toggle("no-scroll", open);
    toggle.setAttribute("aria-expanded", String(open));
    menu.inert = !open;
    if (open) {
      menu.scrollTop = 0;
      close.focus({ preventScroll: true });
    } else if (mobile.matches) {
      toggle.focus({ preventScroll: true });
    }
  }

  menu.inert = true;
  toggle.setAttribute("aria-expanded", "false");
  toggle.addEventListener("click", () => setOpen(true));
  menu.addEventListener("click", event => {
    if (event.target.closest("a, .close") || event.target === menu) setOpen(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !menu.inert) setOpen(false);
  });
  mobile.addEventListener("change", () => setOpen(false));
})();
