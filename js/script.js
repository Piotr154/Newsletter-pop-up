document.addEventListener("DOMContentLoaded", () => {
  const popup = document.getElementById("popup");
  const openButton = document.querySelector("body > button");
  const closeButton = document.querySelector(".popup-content-row button");
  const form = document.querySelector("form");
  const firstNameInput = document.getElementById("first-name");
  const lastNameInput = document.getElementById("last-name");
  const emailInput = document.getElementById("email");
  const termsCheckboxInput = document.getElementById("terms-checkbox");
  const errorFirstName = document.getElementById("first-name-error");
  const errorLastName = document.getElementById("last-name-error");
  const errorEmail = document.getElementById("email-error");
  const errorTerms = document.getElementById("terms-error");

  const showPopup = () => {
    popup.classList.add("show-popup");
  };

  const hidePopup = () => {
    console.log("Zamknięcie");
    popup.classList.remove("show-popup");

    setTimeout(() => {
      form.reset();
      document.querySelectorAll(".error-message").forEach((error) => {
        error.classList.remove("show-error");
      });
    }, 400);
  };

  openButton.addEventListener("click", showPopup);
  closeButton.addEventListener("click", hidePopup);

  const validateFirstName = () => {
    const firstName = firstNameInput.value.trim();
    const isValid = firstName !== "";
    errorFirstName.classList.toggle("show-error", !isValid);
    return isValid;
  };
  const validateLastName = () => {
    const lastName = lastNameInput.value.trim();
    const isValid = lastName !== "";
    errorLastName.classList.toggle("show-error", !isValid);
    return isValid;
  };
  const validateEmail = () => {
    const email = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isValid = emailRegex.test(email);
    errorEmail.classList.toggle("show-error", !isValid);
    return isValid;
  };
  const validateTerms = () => {
    const termsChecked = termsCheckboxInput.checked;
    errorTerms.classList.toggle("show-error", !termsChecked);
    return termsChecked;
  };

  firstNameInput.addEventListener("blur", validateFirstName);
  lastNameInput.addEventListener("blur", validateLastName);
  emailInput.addEventListener("blur", validateEmail);
  termsCheckboxInput.addEventListener("change", validateTerms);

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const isFirstNameValid = validateFirstName();
    const isLastNameValid = validateLastName();
    const isEmailValid = validateEmail();
    const termsChecked = validateTerms();

    if (isFirstNameValid && isLastNameValid && isEmailValid && termsChecked) {
      const formData = {
        firstName: firstNameInput.value.trim(),
        lastName: lastNameInput.value.trim(),
        email: emailInput.value.trim(),
        termsAccepted: termsChecked,
      };

      console.log("Form data collected:", formData);
      alert("Form sent successfully!");

      form.reset();
    }
  });
});
