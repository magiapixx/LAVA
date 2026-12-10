import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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
  const elements = [...document.querySelectorAll("[data-lava-appear-id]")].filter(
    (element) => !element.closest('[data-lava-name="Hero"]')
  );
  if (reducedMotion) {
    gsap.set(elements, { autoAlpha: 1, y: 0 });
    return;
  }

  elements.forEach((element) => {
    gsap.fromTo(
      element,
      { autoAlpha: 0, y: 28 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: element,
          start: "top 88%",
          once: true
        }
      }
    );
  });
}

function initHeroAnimation() {
  document.querySelectorAll('#main [data-lava-name="Hero"]').forEach((hero) => {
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
        <a href="/#service">Services <span aria-hidden="true">↗</span></a>
        <a href="/contact">Contact <span aria-hidden="true">↗</span></a>
        <a href="/#faq">FAQ <span aria-hidden="true">↗</span></a>
      </nav>
    </div>
  `;
  document.body.append(overlay);

  const closeButton = overlay.querySelector(".lava-menu-close");
  let activeTrigger = null;
  let isOpen = false;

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
    triggers.forEach((item) => item.setAttribute("aria-expanded", "false"));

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

  rows.forEach((row) => {
    row.addEventListener("pointerenter", () => {
      const source = row.dataset.teamPortrait;
      if (source && portrait.getAttribute("src") !== source) {
        portrait.src = source;
      }
      gsap.to(portrait, { autoAlpha: 1, scale: 1, duration: reducedMotion ? 0 : 0.25, ease: "power2.out" });
    });
    row.addEventListener("pointermove", (event) => {
      const width = portrait.offsetWidth;
      const height = portrait.offsetHeight;
      moveX(Math.max(12, Math.min(event.clientX + 24, window.innerWidth - width - 12)));
      moveY(Math.max(12, Math.min(event.clientY + 24, window.innerHeight - height - 12)));
    });
    row.addEventListener("pointerleave", () => {
      gsap.to(portrait, { autoAlpha: 0, scale: 0.96, duration: reducedMotion ? 0 : 0.2, ease: "power2.in" });
    });
  });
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
  initScrollReveals();
  initMarquees();
  initShowcaseVideos();
  initHeaderLocation();
  initMenu();
  initFaq();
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
