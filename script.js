const form = document.getElementById("form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const cpasswordInput = document.getElementById("cpassword");
const toast = document.getElementById("toast");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  validateForm();
});

function validateForm() {
  const nameValue = nameInput.value.trim();
  const emailValue = emailInput.value.trim();
  const passValue = passwordInput.value.trim();
  const cpassValue = cpasswordInput.value.trim();

  let isValid = true;

  // Name
  if (nameValue === "") {
    setError(nameInput, "Name is required");
    isValid = false;
  } else if (nameValue.length < 3) {
    setError(nameInput, "Name must be at least 3 characters");
    isValid = false;
  } else {
    setSuccess(nameInput);
  }

  // Email
  if (emailValue === "") {
    setError(emailInput, "Email is required");
    isValid = false;
  } else if (!isValidEmail(emailValue)) {
    setError(emailInput, "Enter a valid email");
    isValid = false;
  } else {
    setSuccess(emailInput);
  }

  // Password
  if (passValue === "") {
    setError(passwordInput, "Password is required");
    isValid = false;
  } else if (passValue.length < 6) {
    setError(passwordInput, "At least 6 characters");
    isValid = false;
  } else {
    setSuccess(passwordInput);
  }

  // Confirm Password
  if (cpassValue === "") {
    setError(cpasswordInput, "Confirm password");
    isValid = false;
  } else if (cpassValue !== passValue) {
    setError(cpasswordInput, "Password does not match");
    isValid = false;
  } else {
    setSuccess(cpasswordInput);
  }

  //  All validation passed → show toast
  if (isValid) {
    showToast();
    form.reset();
  }
}

function setError(input, message) {
  const parent = input.parentElement.parentElement.classList
    ? input.parentElement
    : input.parentElement;
  const small = parent.querySelector("small");

  small.innerText = message;
  parent.classList.add("error");
  parent.classList.remove("success");
}

function setSuccess(input) {
  const parent = input.parentElement.parentElement.classList
    ? input.parentElement
    : input.parentElement;
  const small = parent.querySelector("small");

  small.innerText = "";
  parent.classList.add("success");
  parent.classList.remove("error");
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/*  SHOW/HIDE PASSWORD FUNCTION */
function togglePass(id, icon) {
  const input = document.getElementById(id);

  if (input.type === "password") {
    input.type = "text";
    icon.textContent = "🙈";
  } else {
    input.type = "password";
    icon.textContent = "👁️";
  }
}

/* TOAST FUNCTION */
function showToast() {
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}
