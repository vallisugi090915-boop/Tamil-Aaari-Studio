(() => {
  "use strict";
  const data = window.AARI_DATA || {};
  const $ = selector => document.querySelector(selector);
  // Reveal sections as they enter the viewport when motion is enabled.
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const reveal = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal-visible");
          entry.target.classList.remove("reveal-pending");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll(".section-heading, .work-card, .service-card, .about-art, .business-card").forEach(element => {
      if (element.getBoundingClientRect().top > window.innerHeight) {
        element.classList.add("reveal-pending");
        reveal.observe(element);
      }
    });
  }
  const toggle = $(".menu-toggle");
  const nav = $("#navigation");
  function closeNav() {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
  }
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
  document.addEventListener("click", event => {
    if (!nav.contains(event.target) && !toggle.contains(event.target)) closeNav();
    if (event.target.closest("#navigation a")) closeNav();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      closeNav();
      toggle.focus();
    }
  });
  $("#year").textContent = new Date().getFullYear();
  const catalog = {
    bridal: ["Bridal Bloom", "Floral motifs and warm metallic accents inspired by bridal blouse crafting."],
    botanical: ["Botanical Threads", "A soft palette of botanical motifs with delicate leaf and petal detailing."],
    heritage: ["Heritage Gold", "Gold-toned floral crafting inspired by traditional ornament."],
    detail: ["Rose Stitch", "Layered rose-toned petals with fine thread detailing."],
    "model-bridal": ["Bridal Blouse", "A deep neckline with floral crafting and a detailed hem."],
    "model-festive": ["Festive Blouse", "A jewel-toned blouse concept with gold-inspired borders."],
    "model-modern": ["Contemporary Blouse", "A clean silhouette with a soft palette and scattered floral accents."]
  };
  let selectedWork = "";
  const workDialog = $("#work-dialog");
  document.querySelectorAll("[data-work]").forEach(button => {
    button.addEventListener("click", () => {
      selectedWork = button.dataset.work;
      const [title, description] = catalog[selectedWork];
      $("#dialog-image").src = "assets/" + selectedWork + ".svg";
      $("#dialog-image").alt = title + " crafting illustration";
      $("#dialog-title").textContent = title;
      $("#dialog-description").textContent = description;
      workDialog.showModal();
    });
  });
  function rememberProject(name) {
    try { sessionStorage.setItem("aari-project", name); } catch (_) { /* Storage may be unavailable. */ }
  }
  $("#dialog-enquire").addEventListener("click", () => {
    if (catalog[selectedWork]) rememberProject(catalog[selectedWork][0]);
    workDialog.close();
  });
  document.querySelectorAll("[data-project]").forEach(link => {
    link.addEventListener("click", () => rememberProject(link.dataset.project));
  });
  const message = $("#message");
  if (message) {
    try {
      const project = sessionStorage.getItem("aari-project");
      if (project) {
        message.value = "I would like to enquire about " + project + ".";
        sessionStorage.removeItem("aari-project");
      }
    } catch (_) { /* Storage may be unavailable. */ }
  }
  document.querySelectorAll("[data-filter]").forEach(button => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      document.querySelectorAll("[data-filter]").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
      document.querySelectorAll(".work-card[data-category]").forEach(card => {
        card.hidden = filter !== "All" && card.dataset.category !== filter;
      });
    });
  });
  document.querySelectorAll("dialog").forEach(dialog => {
    dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", event => {
      if (event.target === dialog) {
        const rect = dialog.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
      }
    });
  });
  const reviewList = $("#review-list");
  const reviewForm = $("#review-form");
  const reviewDialog = $("#review-dialog");
  function getReviews() {
    try {
      const stored = JSON.parse(localStorage.getItem("aari-reviews") || "[]");
      return Array.isArray(stored) ? stored : [];
    } catch (_) { return []; }
  }
  function renderReviews(reviews) {
    if (!reviewList) return;
    reviewList.replaceChildren();
    if (!reviews.length) {
      const empty = document.createElement("p");
      empty.className = "note";
      empty.textContent = "No client reviews have been added yet.";
      reviewList.append(empty);
    }
    reviews.forEach(review => {
      const card = document.createElement("article");
      card.className = "review-card";
      const quote = document.createElement("p");
      quote.textContent = "“" + review.text + "”";
      const name = document.createElement("strong");
      name.textContent = review.name;
      card.append(quote, name);
      reviewList.append(card);
    });
  }
  if (reviewList) {
    const published = Array.isArray(data.reviews) ? data.reviews : [];
    renderReviews([...published, ...getReviews()]);
    $("#review-open").addEventListener("click", () => reviewDialog.showModal());
    reviewForm.addEventListener("submit", event => {
      event.preventDefault();
      const review = {name: $("#review-name").value.trim(), text: $("#review-text").value.trim()};
      if (!review.name || !review.text) return;
      const reviews = [review, ...getReviews()];
      try {
        localStorage.setItem("aari-reviews", JSON.stringify(reviews));
        renderReviews([...published, ...reviews]);
        reviewForm.reset();
        reviewDialog.close();
      } catch (_) {
        renderReviews([...published, ...reviews]);
        reviewForm.reset();
        reviewDialog.close();
      }
    });
  }
  const details = $("#contact-details");
  if (details) {
    if (data.email) {
      const link = document.createElement("a");
      link.className = "text-link";
      link.href = "mailto:" + data.email;
      link.textContent = data.email;
      details.append(link);
    }
  }
  const enquiry = $("#enquiry-form");
  const draftDialog = $("#draft-dialog");
  if (enquiry) {
    enquiry.addEventListener("submit", event => {
      event.preventDefault();
      const fields = new FormData(enquiry);
      const draft = "Tamil Aari Designning Studio enquiry\n\nName: " + fields.get("name") + "\nPhone: " + fields.get("phone") +
        "\nProject: " + fields.get("project") + "\n\n" + fields.get("message");
      if (data.whatsapp) {
        const url = "https://wa.me/" + data.whatsapp.replace(/\D/g, "") + "?text=" + encodeURIComponent(draft);
        const status = $("#enquiry-status");
        status.textContent = "Tap Send in WhatsApp to share your enquiry. ";
        const link = document.createElement("a");
        link.href = url;
        link.className = "text-link";
        link.textContent = "Open WhatsApp";
        status.append(link);
        window.location.href = url;
        return;
      }
      $("#draft-text").value = draft;
      $("#copy-status").textContent = "";
      const send = $("#send-draft");
      send.hidden = !(data.whatsapp || data.email);
      if (data.whatsapp) {
        send.href = "https://wa.me/" + data.whatsapp.replace(/\D/g, "") + "?text=" + encodeURIComponent(draft);
        send.textContent = "Send via WhatsApp ↗";
        send.target = "_blank";
        send.rel = "noopener noreferrer";
      } else if (data.email) {
        send.href = "mailto:" + data.email + "?subject=" + encodeURIComponent("Crafting enquiry") + "&body=" + encodeURIComponent(draft);
        send.textContent = "Send by email ↗";
        send.removeAttribute("target");
      }
      draftDialog.showModal();
    });
    $("#copy-draft").addEventListener("click", async () => {
      const field = $("#draft-text");
      try {
        await navigator.clipboard.writeText(field.value);
        $("#copy-status").textContent = "Enquiry copied.";
      } catch (_) {
        field.focus();
        field.select();
        $("#copy-status").textContent = "Text selected. Use your device’s copy command.";
      }
    });
  }
})();
