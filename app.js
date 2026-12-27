(function () {
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".menu-toggle");
  var mobileNav = document.querySelector(".mobile-nav");
  var form = document.querySelector("#estimate-form");
  var success = document.querySelector("#estimate-success");

  function setMenu(open) {
    if (!header || !toggle) return;
    header.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
  }

  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      setMenu(!header.classList.contains("is-open"));
    });
  }

  if (mobileNav) {
    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
      });
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (!form || !success) return;

  var services = [
    "Structure & Interior Demolition",
    "Concrete, Asphalt & Specialty Removal",
    "Junk Removal & Construction Cleanup",
    "Landscaping & Property Prep",
    "More than one of these",
  ];

  function value(name) {
    var field = form.elements.namedItem(name);
    return field && "value" in field ? String(field.value).trim() : "";
  }

  function setError(name, message) {
    var wrap = form.querySelector('[data-field="' + name + '"]');
    var error = wrap ? wrap.querySelector(".error-text") : null;
    if (!wrap) return;
    wrap.classList.toggle("field-error", Boolean(message));
    if (error) error.textContent = message || "";
  }

  function validate() {
    var errors = {};
    if (value("fullName").length < 2) errors.fullName = "Enter your full name.";
    if (value("phone").replace(/\D/g, "").length < 10) errors.phone = "Enter a phone number we can call back.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value("email"))) errors.email = "Enter a valid email.";
    if (value("city").length < 2) errors.city = "Enter your city or town.";
    if (services.indexOf(value("service")) === -1) errors.service = "Choose the service you need.";
    if (value("details").length < 10) errors.details = "Tell us a little about the project.";
    ["fullName", "phone", "email", "city", "service", "details"].forEach(function (name) {
      setError(name, errors[name] || "");
    });
    return errors;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var message = form.querySelector(".form-message");
    if (value("companyWebsite") !== "") {
      form.hidden = true;
      success.hidden = false;
      return;
    }
    var errors = validate();
    if (Object.keys(errors).length > 0) {
      if (message) {
        message.hidden = false;
        message.textContent = "Please fix the highlighted fields.";
        message.classList.add("is-error");
      }
      return;
    }
    form.reset();
    form.hidden = true;
    success.hidden = false;
    success.focus();
  });
})();
