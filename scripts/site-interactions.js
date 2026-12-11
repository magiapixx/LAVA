import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const appearDuration = 1.2;
const lenis = reducedMotion
  ? null
  : new Lenis({
      anchors: true,
      duration: 1.1,
      smoothWheel: true
    });

if (lenis) {
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

function initScrollReveals() {
  const springReveal = (y, delay = 0, fromOpacity = 1, toOpacity = 1) => ({
    from: { y, opacity: fromOpacity },
    to: { y: 0, opacity: toOpacity },
    delay,
    duration: appearDuration,
    ease: "power3.out"
  });
  const appearAnimations = {
    "2uznpr": springReveal(-160, 0.4),
    "19rsntd": springReveal(-160, 0.4),
    "1orzczn": springReveal(160, 2.5),
    "1w7fi1t": springReveal(160, 2.7),
    "12i5vpn": springReveal(160, 2.9),
    "1w6mh46": springReveal(160, 3.1),
    "1tfygq8": springReveal(160, 3.2),
    "jggmdm": springReveal(160, 2.5),
    "15saqbs": springReveal(48, 2.7, 0.001, 0.7),
    "1pxampu": springReveal(48, 0.3, 0.001),
    "1shtx21": springReveal(160, 0.4, 0.001),
    "1ggshxd": {
      ...springReveal(18, 0, 0.001),
      duration: appearDuration
    },
    "xuf8wz": springReveal(160, 0.4, 0.001),
    "1vkm8vg": springReveal(160, 0.4, 0.001),
    "12dqr2p": springReveal(160, 0.4, 0.001),
    "letyxj": springReveal(160, 0.5)
  };

  document.querySelectorAll("[data-lava-appear-id]").forEach((element) => {
    if (
      !element.getClientRects().length ||
      element.closest('[data-lava-name="Hero"]')
    ) return;

    const animation = appearAnimations[element.getAttribute("data-lava-appear-id")];
    if (!animation) return;

    if (reducedMotion) {
      gsap.set(element, animation.to);
      return;
    }

    element.classList.add("lava-appear-element");
    gsap.set(element, animation.from);

    ScrollTrigger.create({
      trigger: element,
      start: "top bottom",
      once: true,
      onEnter: () => gsap.to(element, {
        ...animation.to,
        delay: animation.delay,
        duration: animation.duration,
        ease: animation.ease,
        overwrite: "auto"
      })
    });
  });
}

function animateOnScroll(elements, trigger, {
  start = "top 78%",
  y = 30,
  duration = appearDuration,
  delay = 0,
  stagger = 0
} = {}) {
  const targets = elements.filter((element) => element?.getClientRects().length > 0);
  if (!targets.length) return;

  if (reducedMotion) {
    gsap.set(targets, { opacity: 1, y: 0 });
    return;
  }

  targets.forEach((element) => element.classList.add("lava-appear-element"));
  gsap.fromTo(
    targets,
    { opacity: 0, y },
    {
      opacity: 1,
      y: 0,
      duration,
      delay,
      stagger,
      ease: "power3.out",
      scrollTrigger: {
        trigger,
        start,
        once: true
      }
    }
  );
}

function initCommitmentReveal() {
  const section = document.querySelector("#numbers");
  if (!section) return;

  const label = [...section.querySelectorAll('[data-lava-name="Dark"]')].find(
    (element) => element.getClientRects().length > 0
  );
  const heading = [...section.querySelectorAll("h2")].find(
    (element) => element.getClientRects().length > 0
  );
  const description = [...section.querySelectorAll("p")].find(
    (element) =>
      element.getClientRects().length > 0 &&
      element.textContent.trim().startsWith("Our commitment is")
  );

  animateOnScroll([label, heading, description], section, { stagger: 0.12 });
}

function initWorksReveal() {
  const section = document.querySelector("#works");
  if (!section) return;

  const label = [...section.querySelectorAll('[data-lava-name="Dark"]')].find(
    (element) => element.getClientRects().length > 0
  );
  const heading = [...section.querySelectorAll("h2")].find(
    (element) => element.getClientRects().length > 0
  );
  const details = [...section.querySelectorAll('[data-lava-name="Right"]')].find(
    (element) => element.getClientRects().length > 0
  );

  animateOnScroll([label, heading, details], section, { stagger: 0.12 });

  const cards = [...section.querySelectorAll(
    'a[data-lava-name="Desktop"], a[data-lava-name="Mobile"]'
  )].filter((card) => card.getClientRects().length > 0);
  cards.forEach((card, index) => {
    animateOnScroll([card], card, {
      start: "top 88%",
      y: 36,
      delay: (index % 2) * 0.1
    });
  });
}

function initWhyChooseReveal() {
  const section = document.querySelector("#why-choose");
  if (!section) return;

  const label = section.querySelector('[data-lava-name="Dark"]');
  const heading = [...section.querySelectorAll("h2")].find(
    (element) => element.getClientRects().length > 0
  );
  const details = section.querySelector('[data-lava-name="Right"]');
  animateOnScroll([label, heading, details], section, { stagger: 0.12 });

  const cards = [...section.querySelectorAll('[data-lava-name="Why Choose"]')].filter(
    (card) => card.getClientRects().length > 0
  );
  cards.forEach((card, index) => {
    animateOnScroll([card], card, {
      start: "top 88%",
      y: 36,
      delay: (index % 2) * 0.1
    });
  });
}

function initServiceReveal() {
  const section = document.querySelector("#service");
  if (!section) return;

  const heading = section.querySelector(
    ':scope > [data-lava-name="Container"] > [data-lava-name="Title"]'
  );
  animateOnScroll([heading], section, { y: 32 });

  const cards = [...section.querySelectorAll('[data-lava-name="Content"]')].filter(
    (card) => card.getClientRects().length > 0
  );
  cards.forEach((card, index) => {
    animateOnScroll([card], card, {
      start: "top 88%",
      y: 36,
      delay: (index % 2) * 0.1
    });
  });
}

function initFaqReveal() {
  const section = document.querySelector("#faq");
  if (!section) return;

  const heading = section.querySelector(
    ':scope > [data-lava-name="Container"] > [data-lava-name="Content"]'
  );
  animateOnScroll([heading], section, { y: 32 });

  const rows = [...section.querySelectorAll('[tabindex="0"]')]
    .filter((item) => item.getClientRects().length > 0)
    .map((item) => item.parentElement)
    .filter(Boolean);
  rows.forEach((row, index) => {
    animateOnScroll([row], row, {
      start: "top 88%",
      y: 24,
      delay: (index % 2) * 0.08,
      duration: appearDuration
    });
  });
}

function initHeroAnimation() {
  const activeHeroes = [...document.querySelectorAll('#main [data-lava-name="Hero"]')].filter(
    (hero) => hero.getClientRects().length > 0
  );

  activeHeroes.forEach((hero) => {
    const layers = ["1", "2", "3"].map((name) =>
      hero.querySelector(`[data-lava-name="${name}"]`)
    );
    if (layers.some((layer) => !layer)) return;

    const [first, second, main] = layers;
    const mobileVariant = hero.querySelector('[data-lava-name^="Mobile/"]');
    const finalScales = mobileVariant ? [0.3, 0.4, 1] : [0.5, 0.5, 1];

    if (reducedMotion) {
      gsap.set(first, { autoAlpha: 1, y: 0, scale: finalScales[0] });
      gsap.set(second, { autoAlpha: 1, y: 0, scale: finalScales[1] });
      gsap.set(main, { autoAlpha: 1, y: 0, scale: finalScales[2] });
      return;
    }

    gsap.set(first, { autoAlpha: 1, y: 660, scale: 0.3 });
    gsap.set(second, { autoAlpha: 1, y: 660, scale: 0.4 });
    gsap.set(main, { autoAlpha: 1, y: 1020, scale: 0.5 });

    gsap.timeline()
      .to(first, { y: 0, duration: 1, ease: "power3.out" }, 0)
      .to(second, { y: 0, duration: 2, ease: "power3.out" }, 0.4)
      .to(main, { y: 0, scale: 0.6, duration: 1.6, ease: "power3.out" }, 0.8)
      .to(
        first,
        { scale: finalScales[0], duration: 1, ease: "power3.out", overwrite: "auto" },
        1.5
      )
      .to(
        second,
        { scale: finalScales[1], duration: 1, ease: "power3.out", overwrite: "auto" },
        1.5
      )
      .to(
        main,
        { scale: finalScales[2], duration: 1, ease: "power3.out", overwrite: "auto" },
        1.5
      );
  });
}

function initIntroductionScrollMotion() {
  const section = document.querySelector("#introduction");
  if (!section) return;

  const leftHeading = section.querySelector('[data-lava-name="Line 1"] h1');
  const rightHeading = section.querySelector('[data-lava-name="Line2"] h2');
  if (!leftHeading || !rightHeading) return;

  if (reducedMotion) {
    gsap.set([leftHeading, rightHeading], { x: 0 });
    return;
  }

  gsap.fromTo(
    leftHeading,
    { x: 0 },
    {
      x: -800,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom top",
        scrub: 0.8
      }
    }
  );
  gsap.fromTo(
    rightHeading,
    { x: 0 },
    {
      x: 800,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom top",
        scrub: 0.8
      }
    }
  );
}

function initIntroductionTitleReveal() {
  const section = document.querySelector("#introduction");
  if (!section) return;

  const headings = [
    section.querySelector('[data-lava-name="Line 1"] h1'),
    section.querySelector('[data-lava-name="Line2"] h2')
  ].filter(Boolean);
  const letters = headings.flatMap((heading) =>
    [...heading.querySelectorAll("span")].filter(
      (span) => !span.querySelector("span") && span.textContent.trim()
    )
  );
  if (!letters.length) return;

  if (reducedMotion) {
    gsap.set(letters, { clearProps: "opacity,transform" });
    return;
  }

  gsap.fromTo(
    letters,
    { opacity: 0.001, y: 30 },
    {
      opacity: 1,
      y: 0,
      duration: 0.7,
      delay: 0.1,
      stagger: 0.08,
      ease: "power3.out",
      clearProps: "opacity,transform"
    }
  );
}

function initCounters() {
  const section = document.querySelector('#main [data-lava-name="Counter"]');
  if (!section) return;

  const targets = [
    { label: /Client\s+Revenue/i, value: 190 },
    { label: /Client\s+Retention/i, value: 92 },
    { label: /individuals\s+Rate/i, value: 32 }
  ];

  section.querySelectorAll('[data-lava-name="Default"]').forEach((counter) => {
    const target = targets.find(({ label }) => label.test(counter.textContent));
    const headings = [...counter.querySelectorAll("h3")];
    if (!target || !headings.length) return;

    const suffix = headings.some((heading) => heading.textContent.includes("%")) ? "%" : "";
    const renderValue = (value) => `${Math.round(value)}${suffix}`;
    const setValue = (value) => headings.forEach((heading) => (heading.textContent = renderValue(value)));

    if (reducedMotion) {
      gsap.set(counter, { autoAlpha: 1, y: 0 });
      setValue(target.value);
      return;
    }

    gsap.fromTo(
      counter,
      { autoAlpha: 0, y: 30 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 3,
        delay: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: counter,
          start: "top 85%",
          once: true
        }
      }
    );

    const progress = { value: 0 };
    gsap.to(progress, {
      value: target.value,
      duration: 1,
      ease: "power1.out",
      roundProps: "value",
      scrollTrigger: {
        trigger: counter,
        start: "top 85%",
        once: true
      },
      onUpdate: () => setValue(progress.value)
    });
  });
}

function initProductCardHovers() {
  const cards = document.querySelectorAll(
    '#main a[data-lava-name="Desktop"], #main a[data-lava-name="Mobile"]'
  );
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  cards.forEach((card) => {
    const image = card.querySelector("img");
    const detail = card.querySelector('[data-lava-name^="Detail"]');
    if (!image) return;
    let pointerInside = false;
    let focused = false;
    let pressed = false;

    function setActive() {
      const hovering = (canHover && pointerInside) || focused;
      const active = hovering || pressed;
      card.classList.toggle("hover", hovering);
      card.classList.toggle("pressed", pressed);
      gsap.killTweensOf(image);
      gsap.to(image, {
        scale: active && !reducedMotion ? 1.1 : 1,
        duration: reducedMotion ? 0 : 0.6,
        ease: "power2.out",
        overwrite: true
      });

      if (!detail) return;
      gsap.killTweensOf(detail);
      gsap.to(detail, {
        bottom: active ? 0 : -40,
        duration: reducedMotion ? 0 : 0.4,
        ease: "power3.out",
        overwrite: true
      });
    }

    card.addEventListener("pointerenter", () => {
      pointerInside = true;
      setActive();
    });
    card.addEventListener("pointerleave", () => {
      pointerInside = false;
      pressed = false;
      setActive();
    });
    card.addEventListener("pointerdown", () => {
      if (card.dataset.lavaName !== "Mobile") return;
      pressed = true;
      setActive();
    });
    card.addEventListener("pointerup", () => {
      pressed = false;
      setActive();
    });
    card.addEventListener("pointercancel", () => {
      pressed = false;
      setActive();
    });
    card.addEventListener("focusin", () => {
      focused = card.matches(":focus-visible");
      setActive();
    });
    card.addEventListener("focusout", (event) => {
      focused = card.contains(event.relatedTarget) && card.matches(":focus-visible");
      setActive();
    });
  });
}

function initProjectDetailAnimations() {
  const project = document.querySelector('#main [data-lava-name="Detail Project"]');
  if (!project) return;

  const detail = project.querySelector('[data-lava-name="Detail"]');
  const images = [...document.querySelectorAll(
    '#main [data-lava-name="Image 2"], #main [data-lava-name="Image 7"], #main [data-lava-name="Image 8"]'
  )].filter((image) => window.getComputedStyle(image).transform !== "none");

  if (reducedMotion) {
    if (detail) gsap.set(detail, { y: 0 });
    gsap.set(images, { scale: 1 });
    return;
  }

  if (detail) {
    gsap.fromTo(
      detail,
      { y: 50 },
      {
        y: 0,
        duration: appearDuration,
        ease: "power2.out",
        scrollTrigger: {
          trigger: detail,
          start: "top 85%",
          once: true
        }
      }
    );
  }

  images.forEach((image) => {
    gsap.fromTo(
      image,
      { scale: 1.25 },
      {
        scale: 1,
        duration: appearDuration,
        ease: "power2.out",
        scrollTrigger: {
          trigger: image,
          start: "top 85%",
          once: true
        }
      }
    );
  });
}

function initFooterReveal() {
  document.querySelectorAll("#main footer").forEach((footer) => {
    const container = footer.querySelector(':scope > [data-lava-name="Container"]');
    if (!container) return;

    [...container.children]
      .filter((group) => group.getClientRects().length > 0)
      .forEach((group, index) => {
        animateOnScroll([group], group, {
          start: "top bottom",
          y: 30,
          delay: (index % 2) * 0.08
        });
      });
  });
}

function initFramerButtonEffects() {
  const buttons = document.querySelectorAll(
    '#main a.lava-j01zZ.lava-v-4583v4[data-lava-name="Light"]'
  );

  buttons.forEach((button) => {
    let pointerInside = false;
    let focused = false;
    let pressed = false;

    function setState() {
      button.classList.toggle("hover", pointerInside || focused || pressed);
      button.classList.toggle("pressed", pressed);
    }

    button.addEventListener("pointerenter", () => {
      pointerInside = true;
      setState();
    });
    button.addEventListener("pointerleave", () => {
      pointerInside = false;
      pressed = false;
      setState();
    });
    button.addEventListener("pointerdown", () => {
      pressed = true;
      setState();
    });
    button.addEventListener("pointerup", () => {
      pressed = false;
      setState();
    });
    button.addEventListener("pointercancel", () => {
      pressed = false;
      setState();
    });
    button.addEventListener("focusin", () => {
      focused = button.matches(":focus-visible");
      setState();
    });
    button.addEventListener("focusout", (event) => {
      focused = button.contains(event.relatedTarget);
      setState();
    });
    button.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      pressed = true;
      setState();
    });
    button.addEventListener("keyup", () => {
      pressed = false;
      setState();
    });
    button.addEventListener("blur", () => {
      focused = false;
      pressed = false;
      setState();
    });
  });
}

function initFramerHoverVariants() {
  const targets = document.querySelectorAll(
    '.lava-KLlI8.lava-v-1ozfny5, .lava-2hs7u.lava-v-wh6drm'
  );

  targets.forEach((target) => {
    let pointerInside = false;
    let focused = false;

    function setHoverState() {
      target.classList.toggle("hover", pointerInside || focused);
    }

    target.addEventListener("pointerenter", () => {
      pointerInside = true;
      setHoverState();
    });
    target.addEventListener("pointerleave", () => {
      pointerInside = false;
      setHoverState();
    });
    target.addEventListener("focusin", () => {
      focused = target.matches(":focus-visible");
      setHoverState();
    });
    target.addEventListener("focusout", (event) => {
      focused = target.contains(event.relatedTarget) && target.matches(":focus-visible");
      setHoverState();
    });
  });
}

function initCommitmentSlideshow() {
  const firstImage = document.querySelector(
    '#main [data-lava-name="Image"] img[alt="Yakitori cook behind the restaurant counter"]'
  );
  const frame = firstImage?.closest('[data-lava-name="Image 2"]');
  if (!firstImage || !frame) return;

  const slides = [
    { image: firstImage, alt: firstImage.alt },
    {
      src: "/assets/images/unsplash-charcoal-grill-tongs.webp",
      alt: "Grilling over glowing charcoal"
    },
    {
      src: "/assets/images/unsplash-korean-bbq-visible-charcoal.webp",
      alt: "Meat grilling over charcoal at a Korean barbecue"
    }
  ];

  frame.classList.add("lava-commitment-slideshow");
  frame.setAttribute("role", "group");
  frame.setAttribute("aria-roledescription", "carousel");
  frame.setAttribute("aria-label", "Charcoal cooking slideshow");
  frame.tabIndex = 0;

  slides.forEach((slide, index) => {
    const image = slide.image || document.createElement("img");
    if (!slide.image) {
      image.src = slide.src;
      image.alt = slide.alt;
      image.decoding = "async";
      frame.append(image);
    }
    image.classList.add("lava-commitment-slide");
    image.setAttribute("aria-hidden", index === 0 ? "false" : "true");
    if (index === 0) image.classList.add("is-active");
    slide.image = image;
  });

  let activeIndex = 0;
  let interacting = false;
  let timer;
  let inView = false;

  function showSlide(index) {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      const active = slideIndex === activeIndex;
      slide.image.classList.toggle("is-active", active);
      slide.image.setAttribute("aria-hidden", String(!active));
    });
  }

  function syncTimer() {
    window.clearInterval(timer);
    timer = undefined;
    if (interacting || !inView || document.hidden || reducedMotion) return;
    timer = window.setInterval(() => showSlide(activeIndex + 1), 1500);
  }

  function setInteracting(value) {
    interacting = value;
    syncTimer();
  }

  frame.addEventListener("pointerenter", () => setInteracting(true));
  frame.addEventListener("pointerleave", () => setInteracting(false));
  frame.addEventListener("focusin", () => setInteracting(true));
  frame.addEventListener("focusout", () => setInteracting(false));

  document.addEventListener("visibilitychange", syncTimer);
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncTimer();
    });
    observer.observe(frame);
  } else {
    inView = true;
    syncTimer();
  }
}

function initWhyChooseIcons() {
  const icons = {
    ConsistentQuality: `
      <svg class="lava-why-icon" viewBox="0 0 54 54" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <path d="M27 5.5 43 12v11.2c0 11.6-6.3 19.3-16 25.3-9.7-6-16-13.7-16-25.3V12l16-6.5Z"/>
        <path d="m19.5 26.5 5.1 5.1 10.4-11"/>
      </svg>`,
    DependableHeat: `
      <svg class="lava-why-icon" viewBox="0 0 54 54" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <path d="M29.5 7.5c2.4 6.7-3.1 9.2-1.6 14.2 1.1 3.8 5.5 3.9 6.5-.3 5.3 5.1 7.7 10.1 5.3 15.1-2.2 4.7-6.8 7.5-12.5 7.5-7.9 0-13.9-5.3-13.9-13.1 0-4.9 2.7-9.1 8.5-13.9-.5 4.7 1.2 6.8 3.5 6.8 4.1 0 5.7-6.1 4.2-16.3Z"/>
        <path d="M26.5 29c3.4 4.2 4.8 6.2 4.8 9.1a5 5 0 0 1-10 0c0-2.8 1.9-5.7 5.2-9.1Z"/>
      </svg>`,
    ContinuousImprovement: `
      <svg class="lava-why-icon" viewBox="0 0 54 54" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <path d="M10 42h34M13.5 37v-9h8v9M24 37V19h8v18M34.5 37V11h8v26"/>
        <path d="m14 19 9-7 8 4 9-8M35.5 8h4.8v4.8"/>
      </svg>`,
    ProductRange: `
      <svg class="lava-why-icon" viewBox="0 0 54 54" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <path d="m11 17 10-5 10 5v12l-10 5-10-5V17ZM23 24l10-5 10 5v12l-10 5-10-5"/>
        <path d="m11 17 10 5 10-5M21 22v12m2-10 10 5 10-5m-10 5v12"/>
      </svg>`
  };

  document.querySelectorAll(
    '#main section[data-lava-name="Why Choose"] [data-lava-name="ICON"]'
  ).forEach((container) => {
    if (container.querySelector("svg")) return;
    const card = container.closest('[data-lava-name="Why Choose"]');
    const title = card
      ?.querySelector('[data-lava-name="Title"] p')
      ?.textContent.replace(/\s+/g, "");
    const icon = icons[title];
    if (icon) container.innerHTML = icon;
  });
}

function initNotFoundAnimations() {
  const gallery = document.querySelector("#lava-404-gallery-track");
  if (gallery && !reducedMotion) {
    gsap.to(gallery, {
      rotationY: 360,
      duration: 360 / 22,
      ease: "none",
      repeat: -1
    });
  }

  const content = document.querySelectorAll(".lava-404-entrance");
  if (!content.length) return;

  if (reducedMotion) {
    gsap.set(content, { autoAlpha: 1, y: 0 });
    return;
  }

  gsap.fromTo(
    content,
    { autoAlpha: 0, y: 48 },
    {
      autoAlpha: 1,
      y: 0,
      duration: appearDuration,
      delay: 0.1,
      stagger: 0.08,
      ease: "power3.out"
    }
  );
}

function initMarquees() {
  document.querySelectorAll('section[data-lava-name="Brands"] ul, footer ul').forEach((track) => {
    const firstGroup = track?.querySelector(":scope > li");
    if (!track || !firstGroup || reducedMotion) return;

    const duplicate = firstGroup.cloneNode(true);
    duplicate.setAttribute("aria-hidden", "true");
    firstGroup.style.flexShrink = "0";
    duplicate.style.flexShrink = "0";
    track.style.width = "max-content";
    track.style.maxWidth = "none";
    track.style.flexWrap = "nowrap";
    track.append(duplicate);

    let marquee;
    const animate = () => {
      const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
      const distance = firstGroup.getBoundingClientRect().width + gap;
      if (distance <= gap) return;

      marquee?.kill();
      gsap.set(track, { x: 0 });
      marquee = gsap.to(track, {
        x: -distance,
        duration: distance / 45,
        ease: "none",
        repeat: -1
      });
    };

    animate();
    window.addEventListener("resize", animate, { passive: true });
  });
}

function initShowcaseVideos() {
  const videos = [...document.querySelectorAll('#why-choose video[muted][loop][playsinline]')];
  if (!videos.length) return;

  if (reducedMotion) {
    videos.forEach((video) => {
      video.controls = true;
    });
    return;
  }

  const setPlayback = (video, shouldPlay) => {
    if (!shouldPlay) {
      video.pause();
      return;
    }

    video.play()?.catch((error) => {
      if (error.name === "NotAllowedError") {
        video.controls = true;
      } else if (error.name !== "AbortError") {
        console.error("Unable to play the LAVA showcase video.", error);
      }
    });
  };

  if (!("IntersectionObserver" in window)) {
    videos.forEach((video) => setPlayback(video, true));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => setPlayback(entry.target, entry.isIntersecting));
    },
    { rootMargin: "160px" }
  );
  videos.forEach((video) => observer.observe(video));
}

function initHeaderLocation() {
  const mapsHref = "https://maps.app.goo.gl/RGSqYLhZfqcJhfTH9";
  const indonesiaMapsHref = "https://www.google.com/maps/search/?api=1&query=Indonesia";

  document.querySelectorAll(`header a[href="${mapsHref}"]`).forEach((link) => {
    link.href = indonesiaMapsHref;
    link.querySelectorAll("p").forEach((paragraph) => {
      if (paragraph.textContent.trim() === "Based in London") {
        paragraph.textContent = "Based in Indonesia";
      }
    });
  });
}

function initMenu() {
  const triggers = [...document.querySelectorAll('[data-lava-name="Menu"][tabindex="0"]')];
  if (!triggers.length) return;

  const overlay = document.createElement("div");
  overlay.id = "lava-menu-overlay";
  overlay.className = "lava-menu-overlay";
  overlay.hidden = true;
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", "Main navigation");
  overlay.setAttribute("aria-hidden", "true");
  overlay.innerHTML = `
    <div class="lava-menu-top">
      <a class="lava-menu-logo" href="/" aria-label="LAVA ID home">LAVA<sup>®</sup></a>
      <div class="lava-menu-contact" aria-label="Contact details">
        <a href="mailto:hello@brog.com"><span>Email</span><strong>hello@brog.com</strong></a>
        <a href="tel:+15108956500"><span>Phone</span><strong>(510) 895-6500</strong></a>
        <a href="https://www.google.com/maps/search/?api=1&query=Indonesia" target="_blank" rel="noreferrer"><span>Location</span><strong>Based in Indonesia</strong></a>
      </div>
      <button class="lava-menu-close" type="button" aria-label="Close menu">×</button>
    </div>
    <div class="lava-menu-main">
      <div class="lava-menu-identity">
        <p class="lava-menu-wordmark">LAVA<br>ID<sup>®</sup></p>
        <div class="lava-menu-time">
          <span data-menu-date></span>
          <span data-menu-clock></span>
        </div>
        <div class="lava-menu-socials" aria-label="Social links">
          <a href="https://x.com" target="_blank" rel="noreferrer">X.com ↗</a>
          <a href="https://dribbble.com" target="_blank" rel="noreferrer">Dribbble ↗</a>
          <a href="https://instagram.com/" target="_blank" rel="noreferrer">Instagram ↗</a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn ↗</a>
        </div>
      </div>
      <nav class="lava-menu-links" aria-label="Main navigation">
        <a href="/">Home <span aria-hidden="true">↗</span></a>
        <a href="/products">Products <span aria-hidden="true">↗</span></a>
        <a href="/contact#service">Services <span aria-hidden="true">↗</span></a>
        <a href="/contact">Contact <span aria-hidden="true">↗</span></a>
        <a href="/#faq">FAQ <span aria-hidden="true">↗</span></a>
      </nav>
    </div>
  `;
  document.body.append(overlay);

  const closeButton = overlay.querySelector(".lava-menu-close");
  let activeTrigger = null;
  let isOpen = false;
  const triggerStates = new Map(
    triggers.map((trigger) => [
      trigger,
      {
        pointerInside: false,
        focused: false,
        open: false
      }
    ])
  );

  function updateTriggerState(trigger) {
    const state = triggerStates.get(trigger);
    if (!state) return;

    const hovering = state.pointerInside || state.focused;
    trigger.classList.toggle("hover", hovering);
    trigger.classList.toggle("lava-v-1n963yy", !state.open);
    trigger.classList.toggle("lava-v-ctr1nv", state.open);
  }

  function updateClock() {
    const now = new Date();
    overlay.querySelector("[data-menu-date]").textContent = new Intl.DateTimeFormat("en-US", {
      month: "long",
      day: "numeric"
    }).format(now);
    overlay.querySelector("[data-menu-clock]").textContent = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    }).format(now);
  }

  updateClock();
  window.setInterval(updateClock, 1000);

  function openMenu(trigger) {
    if (isOpen) return;
    isOpen = true;
    activeTrigger = trigger;
    overlay.hidden = false;
    overlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("lava-menu-open");
    triggerStates.get(trigger).open = true;
    updateTriggerState(trigger);
    if (lenis) lenis.stop();
    triggers.forEach((item) => item.setAttribute("aria-expanded", "true"));

    if (reducedMotion) {
      gsap.set(overlay, { autoAlpha: 1, y: 0 });
      gsap.set(overlay.querySelectorAll(".lava-menu-links a"), { autoAlpha: 1, y: 0 });
    } else {
      gsap.set(overlay, { autoAlpha: 1 });
      gsap.fromTo(
        overlay.querySelectorAll(".lava-menu-links a"),
        { autoAlpha: 0, y: 18 },
        { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.055, ease: "power3.out" }
      );
    }

    closeButton.focus({ preventScroll: true });
  }

  function closeMenu(restoreFocus = true) {
    if (!isOpen) return;
    isOpen = false;
    triggers.forEach((item) => {
      item.setAttribute("aria-expanded", "false");
      const state = triggerStates.get(item);
      state.open = false;
      updateTriggerState(item);
    });

    const finish = () => {
      overlay.hidden = true;
      overlay.setAttribute("aria-hidden", "true");
      document.body.classList.remove("lava-menu-open");
      if (lenis) lenis.start();
      gsap.set(overlay, { clearProps: "opacity,visibility,transform" });
      if (restoreFocus && activeTrigger?.isConnected) activeTrigger.focus({ preventScroll: true });
    };

    if (reducedMotion) {
      finish();
      return;
    }

    gsap.to(overlay, { autoAlpha: 0, duration: 0.22, ease: "power2.in", onComplete: finish });
  }

  triggers.forEach((trigger) => {
    trigger.setAttribute("role", "button");
    trigger.setAttribute("aria-label", "Open menu");
    trigger.setAttribute("aria-haspopup", "dialog");
    trigger.setAttribute("aria-controls", overlay.id);
    trigger.setAttribute("aria-expanded", "false");
    trigger.addEventListener("pointerenter", () => {
      triggerStates.get(trigger).pointerInside = true;
      updateTriggerState(trigger);
    });
    trigger.addEventListener("pointerleave", () => {
      triggerStates.get(trigger).pointerInside = false;
      updateTriggerState(trigger);
    });
    trigger.addEventListener("focusin", () => {
      triggerStates.get(trigger).focused = trigger.matches(":focus-visible");
      updateTriggerState(trigger);
    });
    trigger.addEventListener("focusout", (event) => {
      triggerStates.get(trigger).focused =
        trigger.contains(event.relatedTarget) && trigger.matches(":focus-visible");
      updateTriggerState(trigger);
    });
    trigger.addEventListener("click", () => (isOpen ? closeMenu() : openMenu(trigger)));
    trigger.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      isOpen ? closeMenu() : openMenu(trigger);
    });
  });

  closeButton.addEventListener("click", () => closeMenu());
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) closeMenu();
    if (event.target.closest(".lava-menu-links a")) closeMenu(false);
  });
  overlay.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;

    const focusable = [...overlay.querySelectorAll('a[href], button:not([disabled])')];
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (isOpen && event.key === "Escape") {
      event.preventDefault();
      closeMenu();
    }
  });
}

function initFaq() {
  const section = document.querySelector('#faq, [data-lava-name="FAQ"]');
  if (!section) return;

  const answers = new Map([
    [
      "Can LAVA ID ship Binchotan overseas?",
      "We can discuss international orders for eligible destinations. Shipping availability, freight costs, and delivery times depend on destination, order size, and import rules. Contact us with your destination for a quote."
    ],
    [
      "What import rules apply to Binchotan charcoal?",
      "Import rules vary by country and may include customs, product classification, labelling, and safety requirements. The importer should confirm local requirements with the relevant authorities before ordering."
    ],
    [
      "What export documents can you provide?",
      "Document requirements depend on the destination and shipping terms. Share the buyer's requirements with us before ordering so we can confirm which product and shipping documents are available."
    ],
    [
      "Which freight options are available for overseas orders?",
      "Suitable freight options, including sea or air where available, depend on the order volume, destination, and carrier rules. We confirm costs and timelines in a shipment-specific quote."
    ],
    [
      "Can I request samples before a bulk export order?",
      "Ask us about sample availability for your destination. Dispatch depends on local import and carrier rules; any sample and freight costs are confirmed in advance."
    ]
  ]);

  section.querySelectorAll('[tabindex="0"]').forEach((item) => {
    const question = item.querySelector('[data-lava-name="Question"] p');
    const qa = item.querySelector('[data-lava-name="Q/A"]');
    if (!question || !qa) return;

    const questionText = question.textContent.trim().replace("Can LAVA IND", "Can LAVA ID");
    let answer = item.querySelector('[data-lava-name="Answer"]');
    if (!answer) {
      const answerText = answers.get(questionText);
      if (!answerText) return;

      answer = document.createElement("div");
      answer.className = "lava-1vlehxm";
      answer.dataset.lavaName = "Answer";
      const text = document.createElement("div");
      text.className = "lava-1o7i71q";
      text.dataset.lavaName = "Text";
      const paragraph = document.createElement("p");
      paragraph.className = "lava-text lava-styles-preset-kz4is";
      paragraph.textContent = answerText;
      text.append(paragraph);
      answer.append(text);
      qa.append(answer);
    }

    const wrapper = item.parentElement;
    if (!wrapper) return;

    answer.hidden = true;
    item.setAttribute("role", "button");
    item.setAttribute("aria-expanded", "false");
    if (!answer.id) answer.id = `lava-faq-answer-${Math.random().toString(36).slice(2)}`;
    item.setAttribute("aria-controls", answer.id);

    function setOpen(open) {
      if (open === (item.getAttribute("aria-expanded") === "true")) return;
      gsap.killTweensOf(wrapper);
      gsap.killTweensOf(answer);
      item.setAttribute("aria-expanded", String(open));
      item.classList.toggle("lava-faq-open", open);

      if (reducedMotion) {
        answer.hidden = !open;
        wrapper.style.removeProperty("height");
        wrapper.style.removeProperty("overflow");
        gsap.set(answer, { clearProps: "opacity,transform,visibility" });
        return;
      }

      if (open) {
        const height = wrapper.getBoundingClientRect().height;
        answer.hidden = false;
        wrapper.style.height = `${height}px`;
        wrapper.style.overflow = "hidden";
        const expandedHeight = wrapper.scrollHeight;
        gsap.to(wrapper, {
          height: expandedHeight,
          duration: 0.45,
          ease: "power2.out",
          onComplete: () => {
            if (item.getAttribute("aria-expanded") !== "true") return;
            wrapper.style.removeProperty("height");
            wrapper.style.removeProperty("overflow");
          }
        });
        gsap.fromTo(
          answer,
          { autoAlpha: 0, y: -5 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.3,
            ease: "power2.out",
            onComplete: () => {
              if (item.getAttribute("aria-expanded") === "true") {
                gsap.set(answer, { clearProps: "opacity,transform,visibility" });
              }
            }
          }
        );
        return;
      }

      const height = wrapper.getBoundingClientRect().height;
      wrapper.style.height = `${height}px`;
      answer.hidden = true;
      wrapper.style.removeProperty("height");
      const collapsedHeight = wrapper.getBoundingClientRect().height;
      wrapper.style.height = `${height}px`;
      wrapper.style.overflow = "hidden";
      answer.hidden = false;

      gsap.to(answer, { autoAlpha: 0, y: -5, duration: 0.2, ease: "power2.in" });
      gsap.to(wrapper, {
        height: collapsedHeight,
        duration: 0.35,
        ease: "power2.inOut",
        onComplete: () => {
          if (item.getAttribute("aria-expanded") === "true") return;
          answer.hidden = true;
          wrapper.style.removeProperty("height");
          wrapper.style.removeProperty("overflow");
          gsap.set(answer, { clearProps: "opacity,transform,visibility" });
        }
      });
    }

    item.addEventListener("click", () => setOpen(item.getAttribute("aria-expanded") !== "true"));
    item.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      setOpen(item.getAttribute("aria-expanded") !== "true");
    });
  });
}

function initContrastCursor() {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  const cursor = document.createElement("div");
  cursor.className = "lava-contrast-cursor";
  cursor.setAttribute("aria-hidden", "true");
  cursor.dataset.visible = "false";
  document.body.append(cursor);

  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  let pointerX = 0;
  let pointerY = 0;
  let frame = 0;

  function parseColor(value) {
    const match = value.match(/^rgba?\((.+)\)$/i);
    if (!match) return null;

    const [channels, alphaChannel] = match[1].split("/");
    const values = channels.trim().split(/[\s,]+/);
    if (values.length < 3) return null;

    const toByte = (channel) => {
      const value = Number.parseFloat(channel);
      return channel.endsWith("%") ? value * 2.55 : value;
    };
    const alphaValue = alphaChannel?.trim() ?? values[3] ?? "1";
    const alpha = alphaValue.endsWith("%")
      ? Number.parseFloat(alphaValue) / 100
      : Number.parseFloat(alphaValue);
    const [red, green, blue] = values.slice(0, 3).map(toByte);

    if (![red, green, blue, alpha].every(Number.isFinite)) return null;
    return { red, green, blue, alpha };
  }

  function luminance({ red, green, blue }) {
    const linearize = (value) => {
      const normalized = value / 255;
      return normalized <= 0.04045
        ? normalized / 12.92
        : ((normalized + 0.055) / 1.055) ** 2.4;
    };
    return (
      0.2126 * linearize(red) +
      0.7152 * linearize(green) +
      0.0722 * linearize(blue)
    );
  }

  function contrastingColor(color) {
    return luminance(color) > 0.179 ? "#000" : "#fff";
  }

  function positionFraction(value) {
    if (value.endsWith("%")) return Number.parseFloat(value) / 100;
    if (value === "left" || value === "top") return 0;
    if (value === "right" || value === "bottom") return 1;
    return 0.5;
  }

  function sampleImageColor(image) {
    if (!context || !image.complete || !image.naturalWidth || !image.naturalHeight) {
      return null;
    }

    const source = new URL(image.currentSrc || image.src, window.location.href);
    if (source.origin !== window.location.origin) return null;

    const bounds = image.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return null;

    const style = window.getComputedStyle(image);
    const fit = style.objectFit;
    const position = style.objectPosition.trim().split(/\s+/);
    const horizontalPosition = position[0] || "50%";
    const verticalPosition = position[1] || "50%";
    const horizontalFraction = positionFraction(horizontalPosition);
    const verticalFraction = positionFraction(verticalPosition);
    let scaleX;
    let scaleY;
    let renderedWidth;
    let renderedHeight;

    if (fit === "fill") {
      scaleX = bounds.width / image.naturalWidth;
      scaleY = bounds.height / image.naturalHeight;
      renderedWidth = bounds.width;
      renderedHeight = bounds.height;
    } else {
      const widthScale = bounds.width / image.naturalWidth;
      const heightScale = bounds.height / image.naturalHeight;
      const scale = fit === "cover"
        ? Math.max(widthScale, heightScale)
        : fit === "none"
          ? 1
          : fit === "scale-down"
            ? Math.min(1, widthScale, heightScale)
            : Math.min(widthScale, heightScale);
      scaleX = scale;
      scaleY = scale;
      renderedWidth = image.naturalWidth * scale;
      renderedHeight = image.naturalHeight * scale;
    }

    const imageLeft = (bounds.width - renderedWidth) * horizontalFraction;
    const imageTop = (bounds.height - renderedHeight) * verticalFraction;
    const sourceX = Math.floor((pointerX - bounds.left - imageLeft) / scaleX);
    const sourceY = Math.floor((pointerY - bounds.top - imageTop) / scaleY);
    if (
      sourceX < 0 ||
      sourceY < 0 ||
      sourceX >= image.naturalWidth ||
      sourceY >= image.naturalHeight
    ) return null;

    try {
      context.drawImage(image, sourceX, sourceY, 1, 1, 0, 0, 1, 1);
      const [red, green, blue, alpha] = context.getImageData(0, 0, 1, 1).data;
      return alpha > 245 ? { red, green, blue, alpha: alpha / 255 } : null;
    } catch (error) {
      if (error instanceof DOMException && error.name === "SecurityError") return null;
      throw error;
    }
  }

  function isPointerOnText(textNode, offset) {
    const textLength = textNode.textContent.length;
    if (!textLength) return false;

    const currentOffset = Math.min(Math.max(offset ?? 0, 0), textLength - 1);
    for (const start of new Set([currentOffset, Math.max(currentOffset - 1, 0)])) {
      const range = document.createRange();
      range.setStart(textNode, start);
      range.setEnd(textNode, start + 1);
      for (const bounds of range.getClientRects()) {
        if (
          pointerX >= bounds.left - 1 &&
          pointerX <= bounds.right + 1 &&
          pointerY >= bounds.top - 1 &&
          pointerY <= bounds.bottom + 1
        ) return true;
      }
    }

    return false;
  }

  function colorAtPointer() {
    const target = document.elementFromPoint(pointerX, pointerY);
    if (!target) return "#fff";

    const textRange = document.caretRangeFromPoint?.(pointerX, pointerY);
    const textPosition = document.caretPositionFromPoint?.(pointerX, pointerY);
    const textNode = textRange?.startContainer ?? textPosition?.offsetNode;
    if (
      textNode?.nodeType === Node.TEXT_NODE &&
      textNode.textContent.trim() &&
      isPointerOnText(textNode, textRange?.startOffset ?? textPosition?.offset)
    ) {
      const textColor = parseColor(window.getComputedStyle(textNode.parentElement).color);
      if (textColor?.alpha > 0.95) return contrastingColor(textColor);
    }

    if (target instanceof HTMLImageElement) {
      const imageColor = sampleImageColor(target);
      if (imageColor) return contrastingColor(imageColor);
    }

    if (target instanceof SVGElement) {
      const svgStyle = window.getComputedStyle(target);
      const shapeColor = parseColor(svgStyle.fill) ?? parseColor(svgStyle.stroke);
      if (shapeColor?.alpha > 0.95) return contrastingColor(shapeColor);
    }

    for (let element = target; element; element = element.parentElement) {
      const background = parseColor(window.getComputedStyle(element).backgroundColor);
      if (background?.alpha > 0.95) return contrastingColor(background);
    }

    return "#fff";
  }

  function updateCursor() {
    if (frame) return;
    frame = window.requestAnimationFrame(() => {
      frame = 0;
      cursor.style.transform =
        `translate3d(${pointerX}px, ${pointerY}px, 0) translate(-50%, -50%)`;
      cursor.style.backgroundColor = colorAtPointer();
    });
  }

  function hideCursor() {
    cursor.dataset.visible = "false";
    document.body.classList.remove("lava-contrast-cursor-active");
  }

  document.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;
    pointerX = event.clientX;
    pointerY = event.clientY;
    cursor.dataset.visible = "true";
    document.body.classList.add("lava-contrast-cursor-active");
    updateCursor();
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", hideCursor);
  window.addEventListener("blur", hideCursor);
  window.addEventListener("scroll", updateCursor, { passive: true });
  window.addEventListener("resize", updateCursor, { passive: true });
}

function initServicePortrait() {
  if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;
  const section = document.querySelector('#main section[data-lava-name="Service"]');
  if (!section) return;

  const rows = [...section.querySelectorAll('[data-lava-name="Content"]')].filter((row) =>
    row.querySelector('[data-lava-name="Description"]')
  );
  if (!rows.length) return;

  const portrait = document.createElement("img");
  portrait.className = "lava-service-portrait";
  portrait.alt = "";
  portrait.setAttribute("aria-hidden", "true");
  document.body.append(portrait);

  const moveX = gsap.quickTo(portrait, "x", { duration: 0.24, ease: "power3.out" });
  const moveY = gsap.quickTo(portrait, "y", { duration: 0.24, ease: "power3.out" });
  let portraitVisible = false;

  function showPortrait() {
    portraitVisible = true;
    gsap.killTweensOf(portrait, "autoAlpha,scale");
    gsap.to(portrait, { autoAlpha: 1, scale: 1, duration: reducedMotion ? 0 : 0.25, ease: "power2.out" });
  }

  function hidePortrait() {
    if (!portraitVisible) return;
    portraitVisible = false;
    gsap.killTweensOf(portrait, "autoAlpha,scale");
    gsap.to(portrait, { autoAlpha: 0, scale: 0.96, duration: reducedMotion ? 0 : 0.2, ease: "power2.in" });
  }

  rows.forEach((row) => {
    row.addEventListener("pointerenter", () => {
      const source = row.dataset.teamPortrait;
      if (source && portrait.getAttribute("src") !== source) {
        portrait.src = source;
      }
      showPortrait();
    });
    row.addEventListener("pointermove", (event) => {
      const width = portrait.offsetWidth;
      const height = portrait.offsetHeight;
      moveX(Math.max(12, Math.min(event.clientX + 24, window.innerWidth - width - 12)));
      moveY(Math.max(12, Math.min(event.clientY + 24, window.innerHeight - height - 12)));
    });
    row.addEventListener("pointerleave", hidePortrait);
  });

  section.addEventListener("pointerleave", hidePortrait);
}

function initForms() {
  document.querySelectorAll("form").forEach((form) => {
    const status = document.createElement("p");
    status.className = "lava-form-status";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    status.hidden = true;
    form.append(status);

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const fields = [...form.querySelectorAll("input, textarea, select")].filter((field) => {
        const style = window.getComputedStyle(field);
        return field.name && field.type !== "hidden" && !field.disabled && style.display !== "none" && style.visibility !== "hidden";
      });
      const body = fields.map((field) => {
        const label =
          field.closest("label")?.innerText.split("\n")[0].trim() ||
          field.getAttribute("placeholder")?.replace(/\*$/, "").trim() ||
          field.name;
        return `${label}: ${field.value.trim()}`;
      });
      const subjectField = fields.find((field) => /subject/i.test(field.name));
      const subject = subjectField?.value.trim() || "LAVA ID enquiry";
      const mailto = `mailto:hello@brog.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.join("\n"))}`;

      status.replaceChildren(document.createTextNode("Your email app should open with this enquiry ready to send. "));
      const fallbackLink = document.createElement("a");
      fallbackLink.href = mailto;
      fallbackLink.textContent = "Open email";
      status.append(fallbackLink);
      status.hidden = false;
      window.location.assign(mailto);
    });
  });
}

function init() {
  initHeroAnimation();
  initIntroductionTitleReveal();
  initIntroductionScrollMotion();
  initScrollReveals();
  initCommitmentReveal();
  initWorksReveal();
  initWhyChooseReveal();
  initCounters();
  initProductCardHovers();
  initServiceReveal();
  initProjectDetailAnimations();
  initFooterReveal();
  initFramerButtonEffects();
  initFramerHoverVariants();
  initCommitmentSlideshow();
  initWhyChooseIcons();
  initNotFoundAnimations();
  initMarquees();
  initShowcaseVideos();
  initHeaderLocation();
  initMenu();
  initFaq();
  initFaqReveal();
  initContrastCursor();
  initServicePortrait();
  initForms();

  if (lenis) {
    window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
    window.addEventListener("resize", () => ScrollTrigger.refresh());
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init, { once: true });
} else {
  init();
}
