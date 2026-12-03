window.dataLayer = window.dataLayer || [];

const signupForm = document.querySelector("#signup");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const successMessage = document.querySelector("#form-success");

function setFieldError(input, errorElement, message) {
  errorElement.textContent = message;
  input.setAttribute("aria-invalid", message ? "true" : "false");
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

signupForm.addEventListener("submit", (event) => {
  event.preventDefault();
  successMessage.textContent = "";

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const hasName = name.length > 0;
  const hasValidEmail = isValidEmail(email);

  setFieldError(nameInput, nameError, hasName ? "" : "Please enter your name.");
  setFieldError(emailInput, emailError, hasValidEmail ? "" : "Please enter a valid email address.");

  if (!hasName || !hasValidEmail) {
    const firstInvalidField = !hasName ? nameInput : emailInput;
    firstInvalidField.focus();
    return;
  }

  successMessage.textContent = `Thanks, ${name}! Your Starter signup is confirmed.`;
  signupForm.querySelector('button[type="submit"]').disabled = true;

  window.dataLayer.push({
      event: "generate_lead",
      plan: "starter"
  });
});

nameInput.addEventListener("input", () => {
  if (nameInput.value.trim()) {
    setFieldError(nameInput, nameError, "");
  }
});

emailInput.addEventListener("input", () => {
  if (isValidEmail(emailInput.value.trim())) {
    setFieldError(emailInput, emailError, "");
  }
});
