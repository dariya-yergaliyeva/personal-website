/* Contact form: client-side validation, error summary, mailto handoff.
   The form itself keeps action="mailto:..." method="post" so it degrades
   without JavaScript; novalidate is added here only. */
(function () {
  "use strict";

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function t(key, params) {
    var lang = document.documentElement.lang || "en";
    var dict = (window.I18N && window.I18N[lang]) || (window.I18N && window.I18N.en) || {};
    var text = dict[key] || key;
    if (params) {
      Object.keys(params).forEach(function (name) {
        text = text.split("{" + name + "}").join(params[name]);
      });
    }
    return text;
  }

  function validateName(value) {
    if (!value) return t("err.name.required");
    if (value.length > 100) return t("err.name.long");
    return "";
  }

  function validateEmail(value) {
    if (!value) return t("err.email.required");
    if (!EMAIL_RE.test(value)) return t("err.email.invalid");
    return "";
  }

  function validateMessage(value) {
    if (!value) return t("err.message.required");
    if (value.length < 10) return t("err.message.short");
    if (value.length > 1000) return t("err.message.long");
    return "";
  }

  var VALIDATORS = {
    name: validateName,
    email: validateEmail,
    message: validateMessage
  };

  function initForm(form) {
    form.setAttribute("novalidate", "novalidate");

    var status = form.querySelector(".form__status");
    var fields = [
      { name: "name", input: form.elements.name, error: form.querySelector("#name-error"), validate: validateName },
      { name: "email", input: form.elements.email, error: form.querySelector("#email-error"), validate: validateEmail },
      { name: "message", input: form.elements.message, error: form.querySelector("#message-error"), validate: validateMessage }
    ];

    function showError(field, message) {
      field.input.setAttribute("aria-invalid", "true");
      field.error.querySelector(".form__error-text").textContent = message;
      field.error.classList.add("is-visible");
    }

    function clearError(field) {
      field.input.removeAttribute("aria-invalid");
      field.error.querySelector(".form__error-text").textContent = "";
      field.error.classList.remove("is-visible");
    }

    function validateField(field) {
      var message = field.validate(field.input.value.trim());
      if (message) {
        showError(field, message);
      } else {
        clearError(field);
      }
      return message;
    }

    fields.forEach(function (field) {
      field.input.addEventListener("blur", function () {
        validateField(field);
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var firstInvalid = null;
      fields.forEach(function (field) {
        var message = validateField(field);
        if (message && !firstInvalid) firstInvalid = field;
      });

      if (firstInvalid) {
        if (status) {
          status.textContent = "";
          status.className = "form__status form__status--error";
          window.setTimeout(function () { status.textContent = t("err.summary"); }, 50);
        }
        firstInvalid.input.focus();
        return;
      }

      var name = fields[0].input.value.trim();
      var email = fields[1].input.value.trim();
      var message = fields[2].input.value.trim();

      var subject = t("mail.subject", { name: name });
      var body = t("mail.body", { message: message, name: name, email: email });

      var mailto = "mailto:dariya.yergaliyeva.site@gmail.com" +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      if (status) {
        status.textContent = t("msg.opening", { email: "dariya.yergaliyeva.site@gmail.com" });
        status.className = "form__status form__status--success";
      }

      window.location.href = mailto;
    });
  }

  function initCopyButton() {
    var button = document.querySelector("[data-copy-email]");
    if (!button) return;
    if (!(navigator.clipboard && navigator.clipboard.writeText)) return;
    button.hidden = false;

    button.addEventListener("click", function () {
      var email = button.getAttribute("data-copy-email");
      function done() {
        var status = document.querySelector(".form__status");
        if (status) {
          status.textContent = t("msg.copied");
          status.className = "form__status form__status--success";
        }
      }
      navigator.clipboard.writeText(email).then(done, function () {
        /* Permission refused: the address stays visible as text above the form */
      });
    });
  }

  function init() {
    var form = document.querySelector(".form");
    if (form) initForm(form);
    initCopyButton();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
