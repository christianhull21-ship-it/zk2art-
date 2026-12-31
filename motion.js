(() => {
  const main = document.querySelector(".page-content");
  const preference = matchMedia("(prefers-reduced-motion: no-preference)");
  const cards = document.querySelectorAll(
    ".portfolio-card, .service-card, .booking-card, .merch-card, .tile, .booking-box, .contact-card, .contact-card-3, .success-card"
  );

  function start() {
    const field = document.createElement("div");
    field.className = "ember-field";
    field.setAttribute("aria-hidden", "true");
    for (let i = 0; i < 30; i++) {
      const spark = document.createElement("i");
      const seconds = 10 + Math.random() * 9;
      spark.style.left = (i * 61.8 + 4) % 100 + "%";
      spark.style.setProperty("--flight", seconds + "s");
      spark.style.setProperty("--start", -Math.random() * seconds + "s");
      spark.style.setProperty("--sway", Math.random() * 150 - 75 + "px");
      field.append(spark);
    }
    main.append(field);

    const svg = "http://www.w3.org/2000/svg";
    cards.forEach(card => {
      const frame = document.createElementNS(svg, "svg");
      frame.setAttribute("class", "edge-trace");
      frame.setAttribute("aria-hidden", "true");
      const line = document.createElementNS(svg, "rect");
      line.setAttribute("width", "100%");
      line.setAttribute("height", "100%");
      line.setAttribute("pathLength", "1");
      frame.append(line);
      card.classList.add("trace-card");
      card.append(frame);
    });

    let pending = 0;
    function moveArch() {
      pending = 0;
      main.style.setProperty("--arch-shift", Math.round(window.scrollY * .18) + "px");
    }
    function onScroll() {
      if (!pending) pending = requestAnimationFrame(moveArch);
    }
    function resize() {
      cards.forEach(card => card.style.setProperty("--corner", getComputedStyle(card).borderTopLeftRadius));
      moveArch();
    }
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });

    // Animate on entry only. Content remains visible if observation is unavailable.
    const running = new Set();
    let observer;
    if ("IntersectionObserver" in window && main.animate) {
      function track(animation) {
        running.add(animation);
        animation.onfinish = () => running.delete(animation);
      }
      observer = new IntersectionObserver(entries => {
        let order = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const node = entry.target;
          observer.unobserve(node);
          const delay = Math.min(order++, 3) * 80;
          const edge = node.querySelector(":scope > .edge-trace");
          if (edge) {
            // Trace on entry so touch users also see the effect without hovering.
            track(edge.animate([
              { strokeDashoffset: "1", opacity: 1 },
              { strokeDashoffset: "0", opacity: 1, offset: .65 },
              { strokeDashoffset: "0", opacity: 1, offset: .74 },
              { strokeDashoffset: "0", opacity: 0 }
            ], { duration: 1700, delay: delay + 150, easing: "ease-in-out" }));
          }
          if (node.matches(".success-card")) continue;
          const animation = node.animate([
            { opacity: 0, translate: "0 32px" },
            { opacity: 1, translate: "0 0" }
          ], {
            duration: 850, delay,
            easing: "cubic-bezier(.2,.75,.3,1)", fill: "backwards"
          });
          track(animation);
        }
      });
      main.querySelectorAll(
        ".trace-card, .hero-content, .section-title, .about-content p, .about-image, .booking-header, .portfolio-header, .merch-header, .social-section"
      ).forEach(node => observer.observe(node));
    }

    return () => {
      observer?.disconnect();
      running.forEach(animation => animation.cancel());
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(pending);
      main.style.removeProperty("--arch-shift");
      field.remove();
      cards.forEach(card => {
        card.querySelector(".edge-trace")?.remove();
        card.classList.remove("trace-card");
        card.style.removeProperty("--corner");
      });
    };
  }

  let stop;
  function sync() {
    stop?.();
    stop = preference.matches ? start() : undefined;
  }
  sync();
  preference.addEventListener("change", sync);
})();
