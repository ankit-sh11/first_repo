document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("signin-form");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const rememberCheckbox = document.getElementById("remember");
  const emailError = document.getElementById("email-error");
  const passwordError = document.getElementById("password-error");
  const togglePasswordBtn = document.getElementById("toggle-password");
  const submitBtn = document.getElementById("submit-btn");
  const spinner = document.querySelector(".spinner");
  const statusNote = document.getElementById("status-note");

  // Restore remembered email
  const rememberedEmail = localStorage.getItem("demo.rememberedEmail");
  if (rememberedEmail) {
    emailInput.value = rememberedEmail;
    rememberCheckbox.checked = true;
  }

  togglePasswordBtn.addEventListener("click", () => {
    const shouldShow = passwordInput.type === "password";
    passwordInput.type = shouldShow ? "text" : "password";
    togglePasswordBtn.textContent = shouldShow ? "Hide" : "Show";
    togglePasswordBtn.setAttribute("aria-label", shouldShow ? "Hide password" : "Show password");
  });

  function validateEmail(value) {
    // Simple RFC 5322-inspired regex for demo purposes
    const re = /^(?:[a-zA-Z0-9_'^&+\-])+(?:\.(?:[a-zA-Z0-9_'^&+\-])+)*@(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/;
    return re.test(String(value).trim());
  }

  function showFieldError(element, message) {
    element.textContent = message || "";
  }

  function setLoading(isLoading) {
    submitBtn.disabled = isLoading;
    spinner.style.display = isLoading ? "inline-block" : "none";
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    statusNote.textContent = "";

    // Clear previous errors
    showFieldError(emailError, "");
    showFieldError(passwordError, "");

    const email = emailInput.value;
    const password = passwordInput.value;

    let hasError = false;

    if (!email || !validateEmail(email)) {
      showFieldError(emailError, "Enter a valid email address.");
      hasError = true;
    }

    if (!password || password.length < 8) {
      showFieldError(passwordError, "Password must be at least 8 characters.");
      hasError = true;
    }

    if (hasError) {
      return;
    }

    // Persist remembered email if checked
    if (rememberCheckbox.checked) {
      localStorage.setItem("demo.rememberedEmail", email.trim());
    } else {
      localStorage.removeItem("demo.rememberedEmail");
    }

    setLoading(true);

    // Simulate network delay
    await new Promise((r) => setTimeout(r, 1200));

    // Demo-only: Always "succeeds"
    setLoading(false);
    statusNote.textContent = "Signed in successfully. Redirecting…";

    // Simulate redirect
    await new Promise((r) => setTimeout(r, 800));
    // On a real app you'd navigate elsewhere. Here we simply reset.
    form.reset();
    togglePasswordBtn.textContent = "Show";
  });
});