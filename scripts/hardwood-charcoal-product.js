(function () {
  var productName = "Hardwood Lump Charcoal";
  var description = "Natural hardwood lump charcoal for grills, barbecue, and open-flame cooking.";
  var cardImage = "/assets/images/charcoal-product-hardwood-lump.jpg";
  var pagePath = /projects_voltara\.html|\/projects\/voltara\/?$/i.test(window.location.pathname);

  var imageDetails = {
    "Green Poes": [cardImage, "Hardwood lump charcoal pieces", 896],
    "Hardwood lump charcoal pieces": [cardImage, "Hardwood lump charcoal pieces", 896],
    "Black WOman": ["/assets/images/charcoal-product-hardwood.jpg", "Glowing hardwood charcoal embers", 896],
    "Glowing hardwood charcoal embers": ["/assets/images/charcoal-product-hardwood.jpg", "Glowing hardwood charcoal embers", 896],
    Woman: ["/assets/images/unsplash-korean-bbq-visible-charcoal.jpg", "Hardwood lump charcoal ready for grilling", 1280],
    "Hardwood lump charcoal ready for grilling": ["/assets/images/unsplash-korean-bbq-visible-charcoal.jpg", "Hardwood lump charcoal ready for grilling", 1280],
    "Black Woman": ["/assets/images/unsplash-izakaya-charcoal-grill.jpg", "Charcoal bed in a traditional grill", 1280],
    "Charcoal bed in a traditional grill": ["/assets/images/unsplash-izakaya-charcoal-grill.jpg", "Charcoal bed in a traditional grill", 1280],
    House: ["/assets/images/charcoal-product-hardwood.jpg", "Hardwood charcoal burning in a grill", 896],
    "Hardwood charcoal burning in a grill": ["/assets/images/charcoal-product-hardwood.jpg", "Hardwood charcoal burning in a grill", 896],
    "Dark Hair Woman": ["/assets/images/unsplash-charcoal-grill-tongs.jpg", "Charcoal grill tools over glowing coals", 1280],
    "Charcoal grill tools over glowing coals": ["/assets/images/unsplash-charcoal-grill-tongs.jpg", "Charcoal grill tools over glowing coals", 1280],
    "Smoke Woman": ["/assets/images/unsplash-korean-bbq-visible-charcoal.jpg", "Barbecue grill with glowing charcoal", 1280],
    "Barbecue grill with glowing charcoal": ["/assets/images/unsplash-korean-bbq-visible-charcoal.jpg", "Barbecue grill with glowing charcoal", 1280],
    "Portrait WOman": [cardImage, "LAVA hardwood lump charcoal", 896],
    "LAVA hardwood lump charcoal": [cardImage, "LAVA hardwood lump charcoal", 896]
  };

  function updateCards() {
    document.querySelectorAll('a[href*="projects_voltara.html"], a[href*="/projects/voltara"]').forEach(function (link) {
      if (link.getAttribute("swnafbhl9") !== description) link.setAttribute("swnafbhl9", description);

      var walker = document.createTreeWalker(link, NodeFilter.SHOW_TEXT);
      var node;
      while ((node = walker.nextNode())) {
        var raw = node.nodeValue;
        var value = raw.trim();
        var replacement = value === "Voltara" ? productName : value === "Design" ? "Hardwood" : null;
        if (replacement !== null) node.nodeValue = raw.replace(value, replacement);
      }

      link.querySelectorAll("img").forEach(function (image) {
        var details = imageDetails[image.getAttribute("alt")] || imageDetails["Hardwood lump charcoal pieces"];
        if (image.getAttribute("src") !== details[0]) image.setAttribute("src", details[0]);
        if (image.getAttribute("srcset") !== details[0] + " " + details[2] + "w") {
          image.setAttribute("srcset", details[0] + " " + details[2] + "w");
        }
        if (image.getAttribute("alt") !== details[1]) image.setAttribute("alt", details[1]);
        if (image.getAttribute("width") !== "896") image.setAttribute("width", "896");
        if (image.getAttribute("height") !== String(details[2])) image.setAttribute("height", String(details[2]));
      });
    });
  }

  function updateProductPage() {
    if (!pagePath) return;

    var pageTitle = productName + " - LAVA Charcoal";
    var pageDescription = "Discover LAVA Hardwood Lump Charcoal, a natural hardwood fuel for grilling, barbecue, and open-flame cooking.";
    if (document.title !== pageTitle) document.title = pageTitle;

    var descriptionMeta = document.querySelector('meta[name="description"]');
    if (descriptionMeta && descriptionMeta.getAttribute("content") !== pageDescription) {
      descriptionMeta.setAttribute("content", pageDescription);
    }

    var sectionText = {
      "Introduction": "About hardwood lump charcoal",
      "Challanges": "For the grill",
      "Final thoughts": "Why hardwood lump charcoal"
    };
    document.querySelectorAll("#main h1, #main h4, #main p").forEach(function (element) {
      var text = element.textContent.trim().replace(/\s+/g, " ");
      var replacement = sectionText[text];
      if (text === "Voltara") replacement = productName;
      else if (text.indexOf("Building an energy ecosystem") === 0) {
        replacement = "Natural hardwood lump charcoal for grilling, barbecue, and open-flame cooking.";
      } else if (text.indexOf("Exploring the possibilities of energy") === 0) {
        replacement = "Natural hardwood for fireside cooking and grilling.";
      } else if (text.indexOf("The evolution of energy networks") === 0) {
        replacement = "LAVA Hardwood Lump Charcoal is a natural hardwood fuel for grills, barbecue, and open-flame cooking. The irregular lump pieces suit a range of cooking styles and help you build a fire to match your setup.";
      } else if (text.indexOf("The impact of adaptive energy systems") === 0) {
        replacement = "A versatile lump format for everyday grilling.";
      } else if (text.indexOf("Motion-led energy management") === 0) {
        replacement = "Use LAVA hardwood lump charcoal for grilling, barbecue, and open-flame cooking. Arrange the irregular pieces to suit your grill setup and manage airflow to control your fire.";
      } else if (text.indexOf("Practical applications of modern energy systems") === 0) {
        replacement = "A natural hardwood option for home grills and professional kitchens.";
      } else if (text.indexOf("From smart grids to renewable integrations") === 0) {
        replacement = "Made from hardwood in an easy-to-arrange lump format, LAVA Hardwood Lump Charcoal is a straightforward choice for home grilling, foodservice, and outdoor cooking. Add it to your next barbecue for a familiar wood-fired cooking experience.";
      }
      if (replacement && element.textContent !== replacement) element.textContent = replacement;
    });

    var metadata = [
      ["Year", "Product", productName],
      ["Industry", "Material", "Natural hardwood"],
      ["Space of Work", "Best for", "Grilling & BBQ"],
      ["Timeline", "Format", "Lump charcoal"]
    ];
    var detailSection = document.querySelector('#main section[data-framer-name="Detail Project"]');
    if (!detailSection) return;
    metadata.forEach(function (row) {
      detailSection.querySelectorAll('[data-framer-name="' + row[0] + '"]').forEach(function (container) {
        var paragraphs = container.querySelectorAll("p");
        if (paragraphs.length < 2) return;
        if (paragraphs[0].textContent.trim() !== row[1]) paragraphs[0].textContent = row[1];
        if (paragraphs[1].textContent.trim() !== row[2]) paragraphs[1].textContent = row[2];
      });
    });

    document.querySelectorAll("#main img").forEach(function (image) {
      if (image.closest('[data-framer-name="More Works"]')) return;
      var details = imageDetails[image.getAttribute("alt")];
      if (!details) return;
      if (image.getAttribute("src") !== details[0]) image.setAttribute("src", details[0]);
      if (image.getAttribute("srcset") !== details[0] + " " + details[2] + "w") {
        image.setAttribute("srcset", details[0] + " " + details[2] + "w");
      }
      if (image.getAttribute("alt") !== details[1]) image.setAttribute("alt", details[1]);
      if (image.getAttribute("width") !== "896") image.setAttribute("width", "896");
      if (image.getAttribute("height") !== String(details[2])) image.setAttribute("height", String(details[2]));
    });
  }

  function update() {
    updateCards();
    updateProductPage();
  }

  function start() {
    var observer = new MutationObserver(update);
    observer.observe(document.documentElement, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["href", "src", "srcset", "alt", "width", "height"]
    });
    update();
  }

  if (document.readyState === "complete") {
    window.setTimeout(start, 0);
  } else {
    window.addEventListener("load", start, { once: true });
  }
})();
