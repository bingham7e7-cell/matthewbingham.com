/* ============================================================
   Matt Bingham · Seattle Real Estate — script.js
   Vanilla JS only. Used for three small enhancements:
   1. Mobile navigation toggle
   2. Current year in the footer
   3. Contact form notice (static site — no backend yet)
   The site remains fully usable if JavaScript is disabled.
   ============================================================ */

(function () {
  "use strict";

  /* 1. Mobile navigation toggle */
  var header = document.querySelector(".site-header");
  var toggle = document.getElementById("nav-toggle");

  if (header && toggle) {
    toggle.addEventListener("click", function () {
      var isOpen = header.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    // Close the menu after a link is chosen (mobile)
    header.querySelectorAll(".site-nav a").forEach(function (link) {
      link.addEventListener("click", function () {
        header.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* 2. Current year in the footer */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* 3. Contact form — static-site email handoff.
     There is no backend, so submitting opens the visitor's email app
     with a message to Matt pre-filled from the form fields. The site
     itself never claims to have sent anything — delivery happens in
     the visitor's own email app. To upgrade later, point the form's
     `action` at a form service (Formspree, BoldTrail lead capture,
     etc.) and remove this handler. */
  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");

  if (form && status) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var val = function (id) {
        var el = document.getElementById(id);
        return el ? el.value.trim() : "";
      };
      var interestEl = document.getElementById("cf-interest");
      var interest = interestEl
        ? interestEl.options[interestEl.selectedIndex].text
        : "";

      var name = val("cf-name");
      var subject = "Website Inquiry" +
        (interest ? " — " + interest : "") +
        (name ? " — " + name : "");

      var body = [
        "Name: " + (name || "—"),
        "Email: " + (val("cf-email") || "—"),
        "Phone: " + (val("cf-phone") || "—"),
        "Interested in: " + (interest || "—"),
        "",
        "Message:",
        val("cf-message"),
        "",
        "— Composed via the contact form at matthewbingham.com"
      ].join("\n");

      window.location.href =
        "mailto:matthew.bingham@exprealty.com" +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      status.classList.add("is-visible");
      status.focus();
    });
  }
})();
