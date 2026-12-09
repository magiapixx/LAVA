(function () {
  function hideProductCardPopup() {
    if (document.getElementById("lava-product-card-popup-style")) return;

    const style = document.createElement("style");
    style.id = "lava-product-card-popup-style";
    style.textContent = ".framer-EwcDY .framer-12i5nxz { display: none !important; }";
    document.head.appendChild(style);
  }

  function updateFaqHeading() {
    const faq = document.querySelector('#main section[data-framer-name="FAQ"]');
    if (!faq) return;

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

      const replacements = new Map([
        ["Contact Us", "Export & product enquiries"],
        ["Have a project in mind?", "Need charcoal for your market?"],
        ["Send a Message", "Send an Enquiry"],
        ["Messaage", "Message"],
        ["Lets Talk", "LAVA IND Enquiries"],
        ["Navigation", "Explore LAVA IND"],
        ["Projects", "Products"],
        ["Priority", "Policies"],
        ["© 2025 LAVA® . All rights reserved.", "© 2025 LAVA IND. All rights reserved."]
      ]);

      replaceParagraphText(footer, replacements);
      const headingReplacements = new Map([
        ["LAVA® STUDIO", "LAVA IND"],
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

      const productsUrl = new URL("/#works", window.location.href).href;
      footer.querySelectorAll('a[href*="projects"]').forEach((link) => {
        link.setAttribute("href", productsUrl);
      });

      const socialNav = footer.querySelector('nav[data-framer-name="Social"]');
      if (socialNav) {
        const socialGroup = socialNav.parentElement;
        if (socialGroup && socialGroup.children.length === 1) socialGroup.remove();
        else socialNav.remove();
      }
    });
  }

  function updatePage() {
    hideProductCardPopup();
    updateFaqHeading();
    updateFooter();
  }

  const observer = new MutationObserver(updatePage);
  observer.observe(document.documentElement, { childList: true, subtree: true });
  updatePage();
})();
