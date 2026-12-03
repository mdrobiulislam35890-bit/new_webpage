const recoveryForm = document.querySelector("#forgotPasswordForm");

recoveryForm.addEventListener("submit", function (event) {
  event.preventDefault();

  alert("Password recovery preview only. No email was sent.");
});