// Contact form validation.
// Rules: no field may be empty, email must match a valid format,
// and phone must contain digits only.

(function () {
  "use strict";

  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");

  var fields = {
    name: {
      input: document.getElementById("name"),
      error: document.getElementById("error-name"),
      wrapper: document.getElementById("field-name"),
      validate: function (value) {
        return value.trim() !== "" ? "" : "Name is required.";
      },
    },
    email: {
      input: document.getElementById("email"),
      error: document.getElementById("error-email"),
      wrapper: document.getElementById("field-email"),
      validate: function (value) {
        if (value.trim() === "") return "Email address is required.";
        var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return pattern.test(value.trim()) ? "" : "Enter a valid email address.";
      },
    },
    phone: {
      input: document.getElementById("phone"),
      error: document.getElementById("error-phone"),
      wrapper: document.getElementById("field-phone"),
      validate: function (value) {
        if (value.trim() === "") return "Phone number is required.";
        var digitsOnly = /^[0-9]+$/;
        return digitsOnly.test(value.trim())
          ? ""
          : "Phone number must contain digits only.";
      },
    },
    message: {
      input: document.getElementById("message"),
      error: document.getElementById("error-message"),
      wrapper: document.getElementById("field-message"),
      validate: function (value) {
        return value.trim() !== "" ? "" : "Message cannot be empty.";
      },
    },
  };

  function validateField(key) {
    var field = fields[key];
    var errorMessage = field.validate(field.input.value);
    field.error.textContent = errorMessage;
    field.wrapper.classList.toggle("has-error", Boolean(errorMessage));
    return errorMessage === "";
  }

  // Validate as the user leaves each field
  Object.keys(fields).forEach(function (key) {
    fields[key].input.addEventListener("blur", function () {
      validateField(key);
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var allValid = Object.keys(fields)
      .map(validateField)
      .every(Boolean);

    if (!allValid) {
      status.textContent = "Please fix the highlighted fields before sending.";
      status.className = "form-status visible error";
      return;
    }

    status.textContent =
      "Message sent — thanks for reaching out, " + fields.name.input.value.trim() + ".";
    status.className = "form-status visible success";
    form.reset();
  });
})();
