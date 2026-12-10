(function () {
  const serviceProfiles = [
    {
      heading: "Akira Mori as a Brand Strategist",
      description: "Shapes a distinct voice and direction that connects our charcoal heritage with the people who use it.",
      portrait: "/assets/images/team-akira-mori.webp",
      skills: ["Brand Strategy", "Positioning", "Storytelling", "Market Research", "Art Direction", "Naming"]
    },
    {
      heading: "Naomi Kato as a Packaging Designer",
      description: "Builds clear, tactile product identities across packaging, typography, and materials.",
      portrait: "/assets/images/team-naomi-kato.webp",
      skills: ["Packaging", "Typography", "Material Research", "Layout", "Print Production", "Sustainability"]
    },
    {
      heading: "Ren Sato as a Visual Storyteller",
      description: "Turns our craft, heat, and texture into visual stories that move across every channel.",
      portrait: "/assets/images/team-ren-sato.webp",
      skills: ["Photography", "Motion", "Editing", "Lighting", "Art Direction", "Visual Narratives"]
    },
    {
      heading: "Yuki Tanaka as a Digital Designer",
      description: "Creates accessible digital experiences that make LAVA products and enquiries easy to explore.",
      portrait: "/assets/images/team-yuki-tanaka.webp",
      skills: ["Web Design", "Prototyping", "Accessibility", "Interaction", "Responsive Design", "Digital Design"]
    }
  ];
  const heroImageSources = new Map([
    ["1", "/assets/images/hero-charcoal-zhijian-dai.webp"],
    ["2", "/assets/images/hero-charcoal-zhenzhong-liu.webp"],
    ["3", "/assets/images/hero-charcoal-matheus-protzen.webp"]
  ]);

  function hideProductCardPopup() {
    if (document.getElementById("lava-product-card-popup-style")) return;

    const style = document.createElement("style");
    style.id = "lava-product-card-popup-style";
    style.textContent = ".lava-EwcDY .lava-12i5nxz { display: none !important; }";
    document.head.appendChild(style);
  }

  function updateHeroBrand() {
    document.querySelectorAll("#main h1, #main h2").forEach((heading) => {
      const letters = [...heading.querySelectorAll("span span")];
      if (letters.length !== 3 || letters.map((letter) => letter.textContent).join("").toLowerCase() !== "ind") return;

      letters[1].remove();
      letters[2].textContent = "D";
    });
  }

  function updateHeroImages() {
    document.querySelectorAll('#main [data-lava-name="Hero"]').forEach((hero) => {
      heroImageSources.forEach((source, layer) => {
        const image = hero.querySelector(`[data-lava-name="${layer}"] img`);
        if (!image || image.getAttribute("src") === source) return;

        image.removeAttribute("srcset");
        image.removeAttribute("sizes");
        image.setAttribute("src", source);
      });
    });
  }

  function updateFaqHeading() {
    const faq = document.querySelector('#main section[data-lava-name="FAQ"]');
    if (!faq) return;

    faq.querySelectorAll("p").forEach((item) => {
      if (item.textContent.trim() === "Can LAVA IND ship Binchotan overseas?") {
        item.textContent = "Can LAVA ID ship Binchotan overseas?";
      }
    });

    const label = [...faq.querySelectorAll("p")].find(
      (item) => item.textContent.trim() === "FAQ" || item.textContent.trim() === "BINCHOTAN EXPORT"
    );
    if (label && label.textContent !== "BINCHOTAN EXPORT") {
      label.textContent = "BINCHOTAN EXPORT";
    }

    const heading = faq.querySelector("h2");
    if (heading && heading.textContent !== "Binchotan Export FAQ") {
      heading.textContent = "Binchotan Export FAQ";
    }
  }

  function replaceParagraphText(container, replacements) {
    container.querySelectorAll("p").forEach((paragraph) => {
      const replacement = replacements.get(paragraph.textContent.trim());
      if (replacement) paragraph.textContent = replacement;
    });
  }

  function updateFooter() {
    document.querySelectorAll("footer").forEach((footer) => {
      footer.dataset.lavaBranding = "true";

      footer.querySelector('[data-lava-name="Designer"]')?.remove();

      const replacements = new Map([
        ["Contact Us", "Export & product enquiries"],
        ["Have a project in mind?", "Need charcoal for your market?"],
        ["Send a Message", "Send an Enquiry"],
        ["Messaage", "Message"],
        ["Lets Talk", "LAVA ID Enquiries"],
        ["Navigation", "Explore LAVA ID"],
        ["Priority", "Policies"],
        ["© 2025 LAVA® . All rights reserved.", "© 2025 LAVA ID. All rights reserved."]
      ]);

      replaceParagraphText(footer, replacements);
      const headingReplacements = new Map([
        ["LAVA® STUDIO", "LAVA ID"],
        ["Design", "Binchotan"],
        ["Development", "Charcoal"]
      ]);
      footer.querySelectorAll("h1, h2, h3, h4").forEach((heading) => {
        const replacement = headingReplacements.get(heading.textContent.trim());
        if (replacement) heading.textContent = replacement;
      });

      const contactLink = footer.querySelector('a[href*="contact"]');
      if (contactLink) {
        const contactHref = contactLink.getAttribute("href");
        for (const [selector, label] of [
          ['a[href^="tel:"]', "Export enquiries"],
          ['a[href^="mailto:"]', "Product questions"]
        ]) {
          footer.querySelectorAll(selector).forEach((link) => {
            link.setAttribute("href", contactHref);
            link.querySelectorAll("p").forEach((paragraph) => {
              paragraph.textContent = label;
            });
          });
        }
      }

      const productsUrl = "/#works";
      footer.querySelectorAll('a[href*="projects"]').forEach((link) => {
        link.setAttribute("href", productsUrl);
      });

      const socialNav = footer.querySelector('nav[data-lava-name="Social"]');
      if (socialNav) {
        const socialGroup = socialNav.parentElement;
        if (socialGroup && socialGroup.children.length === 1) socialGroup.remove();
        else socialNav.remove();
      }
    });
  }

  function updateServiceTeam() {
    const section = document.querySelector('#main section[data-lava-name="Service"]');
    if (!section) return;

    const eyebrow = [...section.querySelectorAll("p")].find((item) => item.textContent.trim() === "Our Services");
    if (eyebrow) eyebrow.textContent = "Our Team";

    const heading = section.querySelector("h2");
    if (heading && heading.textContent.trim() === "Services") {
      heading.textContent = "Our Team";
    }

    section.querySelectorAll('[data-lava-name="Roll No"]').forEach((number) => {
      const row = number.closest('[data-lava-name="Content"]');
      const index = Number.parseInt(number.textContent.trim(), 10) - 1;
      const profile = serviceProfiles[index];
      if (!row || !profile) return;
      row.dataset.teamPortrait = profile.portrait;

      const title = [...row.querySelectorAll('[data-lava-name="Left"] [data-lava-name="Text"] p')]
        .find((paragraph) => paragraph.textContent.trim() !== number.textContent.trim());
      const description = row.querySelector('[data-lava-name="Description"] p');
      const skills = [...row.querySelectorAll('[data-lava-name="Body Text"] p')];
      if (!title || !description || skills.length !== profile.skills.length) {
        console.error("Unable to update service profile row " + (index + 1));
        return;
      }

      if (title.textContent !== profile.heading) title.textContent = profile.heading;
      if (description.textContent !== profile.description) description.textContent = profile.description;
      skills.forEach((skill, skillIndex) => {
        if (skill.textContent !== profile.skills[skillIndex]) {
          skill.textContent = profile.skills[skillIndex];
        }
      });
    });
  }

  function updatePage() {
    hideProductCardPopup();
    updateHeroBrand();
    updateHeroImages();
    updateFaqHeading();
    updateServiceTeam();
    updateFooter();
  }

  const observer = new MutationObserver(updatePage);
  observer.observe(document.documentElement, { childList: true, subtree: true });
  updatePage();
})();
