const registerForm = document.querySelector("#registerForm");
function setupPasswordToggle(inputId, buttonId) {
  const passwordInput = document.querySelector("#" + inputId);
  const toggleButton = document.querySelector("#" + buttonId);

  toggleButton.addEventListener("click", function () {
    if (passwordInput.type === "password") {
      passwordInput.type = "text";
      toggleButton.textContent = "Hide password";
    } else {
      passwordInput.type = "password";
      toggleButton.textContent = "Show password";
    }
  });
}

setupPasswordToggle("newPassword", "toggleNewPassword");
setupPasswordToggle("confirmPassword", "toggleConfirmPassword");


const roleSelect = document.querySelector("#registerRole");
const idLabel = document.querySelector('label[for="studentId"]');
const idInput = document.querySelector("#studentId");

roleSelect.addEventListener("change", function () {
  let idType = "Student ID";

  if (roleSelect.value === "Teacher") {
    idType = "Teacher ID";
  } else if (roleSelect.value === "Campus Admin") {
    idType = "Admin ID";
  }

  idLabel.textContent = idType;
  idInput.placeholder = "Enter " + idType.toLowerCase();
});

registerForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const selectedRole =
    document.querySelector("#registerRole").value;

  const password =
    document.querySelector("#newPassword").value;

  const confirmPassword =
    document.querySelector("#confirmPassword").value;

  if (password !== confirmPassword) {
    alert("The passwords do not match. Please try again.");
    return;
  }

  alert(
    selectedRole +
    " registration preview complete. The information was not saved."
  );
});