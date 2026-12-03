const loginForm = document.querySelector("#loginForm");
const passwordInput = document.querySelector("#password");
const togglePassword = document.querySelector("#togglePassword");

togglePassword.addEventListener("click", function () {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    togglePassword.textContent = "Hide password";
  } else {
    passwordInput.type = "password";
    togglePassword.textContent = "Show password";
  }
});

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const selectedRole = document.querySelector("#role").value;

  // নির্বাচিত role-সহ Dashboard-এ ফেরত যাও
  window.location.href =
    "../index.html?role=" + encodeURIComponent(selectedRole);
});