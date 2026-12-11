(() => {
  const { gsap, ScrollTrigger } = window;
  const documentRoot = document.documentElement;
  if (!gsap || !ScrollTrigger) {
    documentRoot.classList.remove("opening-pending");
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", context => {
    const collapse = "inset(100% 0% 0% 0%)";
    const open = "inset(0% 0% 0% 0%)";
    const hero = document.querySelector(".hero");
    const overlay = hero.querySelector(".hero-opening");
    const heroImage = hero.querySelector(".hero-portrait img");
    const playOpening = documentRoot.classList.contains("opening-pending") && scrollY < 40;
    const directTarget = location.hash && location.hash !== "#top"
      ? document.getElementById(location.hash.slice(1))
      : null;
    const directViewportEnd = directTarget
      ? directTarget.getBoundingClientRect().top + scrollY + innerHeight
      : null;
    documentRoot.classList.remove("opening-pending");

    let opening;
    if (playOpening) {
      opening = gsap.timeline({ defaults: { ease: "power3.out" } });
      if (matchMedia("(max-width: 700px)").matches) opening.timeScale(1.45);
      opening
        .set(overlay, { display: "block" })
        .fromTo(".hero-opening-field", { clipPath: open },
          { clipPath: "inset(0% 0% 0% 100%)", duration: 1.28, ease: "power3.inOut" }, 0.08)
        .fromTo(".hero-opening-line", { xPercent: 0, autoAlpha: 1 },
          { xPercent: 100, duration: 1.28, ease: "power3.inOut" }, 0.08)
        .fromTo("#hero-title", { yPercent: 108, scaleX: 0.86, scaleY: 0.66 },
          { yPercent: 0, scale: 1, duration: 1.26, clearProps: "transform" }, 0.25)
        .fromTo(".hero-copy .eyebrow", { clipPath: "inset(0% 100% 0% 0%)", x: -19 },
          { clipPath: open, x: 0, duration: 0.88, clearProps: "clipPath,transform" }, 0.48)
        .fromTo(".hero-role", { yPercent: 106, scaleY: 0.8 },
          { yPercent: 0, scaleY: 1, duration: 0.93, clearProps: "transform" }, 0.67)
        .fromTo(".hero-portrait", { clipPath: collapse, y: 38 },
          { clipPath: open, y: 0, duration: 1.3, clearProps: "clipPath,transform" }, 0.63)
        .fromTo(heroImage, { scale: 1.115 },
          { scale: 1, duration: 1.52 }, 0.63)
        .fromTo([".hero-description", ".hero-actions"], { clipPath: collapse, y: 25 },
          { clipPath: open, y: 0, duration: 0.82, stagger: 0.13, clearProps: "clipPath,transform" }, 1.04)
        .set(overlay, { display: "none" }, 1.37);
    }

    if (matchMedia("(min-width: 900px)").matches) {
      gsap.fromTo(heroImage, { y: 0 }, {
        y: -17,
        ease: "none",
        immediateRender: false,
        scrollTrigger: { trigger: hero, start: "top -80px", end: "bottom top", scrub: 0.7 },
      });
    }

    const activeReveals = new WeakMap();
    const alreadyAvailable = node =>
      directViewportEnd !== null && node.getBoundingClientRect().top + scrollY < directViewportEnd;

    function timelineAt(trigger, start = "top 88%") {
      return gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: { trigger, start, once: true, fastScrollEnd: true },
      });
    }

    for (const title of document.querySelectorAll(".motion-kicker")) {
      const mask = title.parentElement;
      const subtitle = mask.nextElementSibling;
      if (alreadyAvailable(mask) || mask.getBoundingClientRect().bottom < 64) continue;
      timelineAt(mask, title.closest(".about") ? "top 78%" : "top 92%")
        .fromTo(title, { yPercent: 113, x: -44, scaleY: 0.72 },
          { yPercent: 0, x: 0, scaleY: 1, duration: 1.14, clearProps: "transform" }, 0)
        .fromTo(subtitle, { y: 25, clipPath: collapse },
          { y: 0, clipPath: open, duration: 0.72, clearProps: "clipPath,transform" }, 0.36);
    }

    function revealGroup(items, images = [], firstRender = true) {
      if (!items.length || items[0].getBoundingClientRect().bottom < 64 ||
          (firstRender && alreadyAvailable(items[0])) ||
          items.some(item => item.contains(document.activeElement))) return;
      const timeline = timelineAt(items[0]);
      for (const item of items) activeReveals.set(item, timeline);
      timeline.fromTo(items, { y: 49, clipPath: collapse },
        { y: 0, clipPath: open, duration: 1.03, stagger: 0.13, clearProps: "clipPath,transform" }, 0.16);
      if (images.length) {
        timeline.fromTo(images, { clipPath: "inset(0% 0% 100% 0%)" },
          { clipPath: open, duration: 1.05, stagger: 0.13, clearProps: "clipPath" }, 0.26);
      }
      return timeline;
    }

    revealGroup([...document.querySelectorAll(".about-metrics > div")]);
    for (const entry of document.querySelectorAll(".journey-card, .resume-section")) revealGroup([entry]);
    revealGroup([...document.querySelectorAll(".strength-list > article")]);

    const grid = document.querySelector("#project-grid");
    let galleryTimelines = [];
    let refreshFrame = 0;

    context.add("refreshGalleryMotion", firstRender => {
      for (const timeline of galleryTimelines) {
        timeline.scrollTrigger?.kill();
        timeline.kill();
      }
      galleryTimelines = [];
      const cards = [...grid.children];
      for (let index = 0; index < cards.length;) {
        const size = index === 0 && grid.classList.contains("project-grid--featured") ? 2 : 4;
        const batch = cards.slice(index, index + size);
        const animation = revealGroup(batch, batch.map(card => card.querySelector(".project-cover img")), firstRender);
        if (animation) galleryTimelines.push(animation);
        index += size;
      }
      ScrollTrigger.refresh(true);
    });

    context.refreshGalleryMotion(true);
    const observer = new MutationObserver(() => {
      cancelAnimationFrame(refreshFrame);
      refreshFrame = requestAnimationFrame(() => context.refreshGalleryMotion(false));
    });
    observer.observe(grid, { childList: true });

    const revealFocused = event => {
      if (hero.contains(event.target) && opening?.progress() < 1) opening.progress(1);
      const card = event.target.closest(".project, .journey-card, .resume-section, .strength-list > article");
      const timeline = activeReveals.get(card);
      if (timeline && timeline.progress() < 1) timeline.progress(1);
    };

    document.addEventListener("focusin", revealFocused);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(refreshFrame);
      document.removeEventListener("focusin", revealFocused);
    };
  });
})();
