(function () {
  var productName = "Premium Hardwood Charcoal";
  var description = "Made using selected hardwood for grilling, barbecue, and open-flame cooking.";
  var pageDescription = "Discover LAVA Premium Hardwood Charcoal, made using selected hardwood for grilling, barbecue, and open-flame cooking.";
  var cardImage = "/assets/images/charcoal-product-hardwood-lump.webp";
  var pagePath = /projects_voltara\.html|\/(?:projects|products)\/voltara\/?$/i.test(window.location.pathname);

  var imageDetails = {
    "Green Poes": [cardImage, "Premium hardwood charcoal pieces", 896],
    "Hardwood lump charcoal pieces": [cardImage, "Premium hardwood charcoal pieces", 896],
    "Black WOman": ["/assets/images/charcoal-product-hardwood.webp", "Glowing hardwood charcoal embers", 896],
    "Glowing hardwood charcoal embers": ["/assets/images/charcoal-product-hardwood.webp", "Glowing hardwood charcoal embers", 896],
    Woman: ["/assets/images/unsplash-korean-bbq-visible-charcoal.webp", "Hardwood lump charcoal ready for grilling", 1280],
    "Hardwood lump charcoal ready for grilling": ["/assets/images/unsplash-korean-bbq-visible-charcoal.webp", "Hardwood lump charcoal ready for grilling", 1280],
    "Black Woman": ["/assets/images/unsplash-izakaya-charcoal-grill.webp", "Charcoal bed in a traditional grill", 1280],
    "Charcoal bed in a traditional grill": ["/assets/images/unsplash-izakaya-charcoal-grill.webp", "Charcoal bed in a traditional grill", 1280],
    House: ["/assets/images/charcoal-product-hardwood.webp", "Hardwood charcoal burning in a grill", 896],
    "Hardwood charcoal burning in a grill": ["/assets/images/charcoal-product-hardwood.webp", "Hardwood charcoal burning in a grill", 896],
    "Dark Hair Woman": ["/assets/images/unsplash-charcoal-grill-tongs.webp", "Charcoal grill tools over glowing coals", 1280],
    "Charcoal grill tools over glowing coals": ["/assets/images/unsplash-charcoal-grill-tongs.webp", "Charcoal grill tools over glowing coals", 1280],
    "Smoke Woman": ["/assets/images/unsplash-korean-bbq-visible-charcoal.webp", "Barbecue grill with glowing charcoal", 1280],
    "Barbecue grill with glowing charcoal": ["/assets/images/unsplash-korean-bbq-visible-charcoal.webp", "Barbecue grill with glowing charcoal", 1280],
    "Portrait WOman": [cardImage, "LAVA Premium Hardwood Charcoal", 896],
    "LAVA hardwood lump charcoal": [cardImage, "LAVA Premium Hardwood Charcoal", 896]
  };

  function updateCards() {
    document.querySelectorAll('a[href*="projects_voltara.html"], a[href*="/projects/voltara"], a[href*="/products/voltara"]').forEach(function (link) {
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
    if (document.title !== pageTitle) document.title = pageTitle;

    var descriptionMeta = document.querySelector('meta[name="description"]');
    if (descriptionMeta && descriptionMeta.getAttribute("content") !== pageDescription) {
      descriptionMeta.setAttribute("content", pageDescription);
    }
    [
      ['meta[property="og:title"]', pageTitle],
      ['meta[property="og:description"]', pageDescription],
      ['meta[name="twitter:title"]', pageTitle],
      ['meta[name="twitter:description"]', pageDescription]
    ].forEach(function (entry) {
      var meta = document.querySelector(entry[0]);
      if (meta && meta.getAttribute("content") !== entry[1]) meta.setAttribute("content", entry[1]);
    });

    var sectionText = {
      "Introduction": "About Premium Hardwood Charcoal",
      "Challanges": "For the grill",
      "Final thoughts": "Why Premium Hardwood Charcoal"
    };
    document.querySelectorAll("#main h1, #main h4, #main p").forEach(function (element) {
      var text = element.textContent.trim().replace(/\s+/g, " ");
      var replacement = sectionText[text];
      if (text === "Voltara") replacement = productName;
      else if (text.indexOf("Building an energy ecosystem") === 0) {
        replacement = "Made using selected hardwood, LAVA Premium Hardwood Charcoal is a natural lump charcoal for grilling, barbecue, and open-flame cooking.";
      } else if (text.indexOf("Exploring the possibilities of energy") === 0) {
        replacement = "Selected hardwood makes this natural lump charcoal a versatile choice for grilling and fireside cooking.";
      } else if (text.indexOf("The evolution of energy networks") === 0) {
        replacement = "Made using selected hardwood, LAVA Premium Hardwood Charcoal is a natural lump charcoal for grilling, barbecue, and open-flame cooking. Its irregular pieces suit a range of cooking styles and can be arranged to match your grill and fire setup.";
      } else if (text.indexOf("The impact of adaptive energy systems") === 0) {
        replacement = "A versatile lump charcoal made using selected hardwood for everyday grilling.";
      } else if (text.indexOf("Motion-led energy management") === 0) {
        replacement = "Use LAVA Premium Hardwood Charcoal, made using selected hardwood, for grilling, barbecue, and open-flame cooking. Arrange the irregular pieces to suit your grill setup and manage airflow to control your fire.";
      } else if (text.indexOf("Practical applications of modern energy systems") === 0) {
        replacement = "Made using selected hardwood, this lump charcoal is suited to home grills, foodservice, and outdoor cooking.";
      } else if (text.indexOf("From smart grids to renewable integrations") === 0) {
        replacement = "Made using selected hardwood in an easy-to-arrange lump format, LAVA Premium Hardwood Charcoal suits home grilling, foodservice, and outdoor cooking.";
      }
      if (replacement && element.textContent !== replacement) element.textContent = replacement;
    });

    var metadata = [
      ["Year", "Product", productName],
      ["Industry", "Material", "Selected hardwood"],
      ["Space of Work", "Best for", "Grilling & BBQ"],
      ["Timeline", "Format", "Lump charcoal"]
    ];
    var detailSection = document.querySelector('#main section[data-lava-name="Detail Project"]');
    if (!detailSection) return;
    metadata.forEach(function (row) {
      detailSection.querySelectorAll('[data-lava-name="' + row[0] + '"]').forEach(function (container) {
        var paragraphs = container.querySelectorAll("p");
        if (paragraphs.length < 2) return;
        if (paragraphs[0].textContent.trim() !== row[1]) paragraphs[0].textContent = row[1];
        if (paragraphs[1].textContent.trim() !== row[2]) paragraphs[1].textContent = row[2];
      });
    });

    document.querySelectorAll("#main img").forEach(function (image) {
      if (image.closest('[data-lava-name="More Works"]')) return;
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
