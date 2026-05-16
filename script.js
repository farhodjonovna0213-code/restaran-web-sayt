const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const form = document.querySelector("#bookingForm");
const successMessage = document.querySelector("#successMessage");
const dateInput = document.querySelector("#date");

const today = new Date();
const yyyy = today.getFullYear();
const mm = String(today.getMonth() + 1).padStart(2, "0");
const dd = String(today.getDate()).padStart(2, "0");
dateInput.min = `${yyyy}-${mm}-${dd}`;

function handleHeaderState() {
  header.classList.toggle("scrolled", window.scrollY > 24);
}

function setError(input, message) {
  const row = input.parentElement;
  const error = row.querySelector(".error-message");
  row.classList.add("error");
  error.textContent = message;
}

function clearError(input) {
  const row = input.parentElement;
  const error = row.querySelector(".error-message");
  row.classList.remove("error");
  error.textContent = "";
}

function validateName(nameInput) {
  const value = nameInput.value.trim();

  if (value.length < 2) {
    setError(nameInput, "Ism kamida 2 ta belgidan iborat bo‘lsin.");
    return false;
  }

  clearError(nameInput);
  return true;
}

function validatePhone(phoneInput) {
  const value = phoneInput.value.trim();
  const uzPhonePattern = /^(\+998|998)?\s?\d{2}\s?\d{3}\s?\d{2}\s?\d{2}$/;

  if (!uzPhonePattern.test(value)) {
    setError(phoneInput, "Telefon raqamni +998 90 123 45 67 formatida kiriting.");
    return false;
  }

  clearError(phoneInput);
  return true;
}

function validateDate(dateField) {
  const value = dateField.value;

  if (!value) {
    setError(dateField, "Bandlov sanasini tanlang.");
    return false;
  }

  if (value < dateInput.min) {
    setError(dateField, "O‘tib ketgan sanani tanlab bo‘lmaydi.");
    return false;
  }

  clearError(dateField);
  return true;
}

function validateTime(timeInput) {
  if (!timeInput.value) {
    setError(timeInput, "Kelish vaqtini tanlang.");
    return false;
  }

  clearError(timeInput);
  return true;
}

function validateGuests(guestsInput) {
  const guests = Number(guestsInput.value);

  if (!Number.isInteger(guests) || guests < 1 || guests > 12) {
    setError(guestsInput, "Mehmonlar soni 1 dan 12 gacha bo‘lishi kerak.");
    return false;
  }

  clearError(guestsInput);
  return true;
}

function validateForm() {
  const nameIsValid = validateName(form.elements.name);
  const phoneIsValid = validatePhone(form.elements.phone);
  const dateIsValid = validateDate(form.elements.date);
  const timeIsValid = validateTime(form.elements.time);
  const guestsAreValid = validateGuests(form.elements.guests);

  return nameIsValid && phoneIsValid && dateIsValid && timeIsValid && guestsAreValid;
}

window.addEventListener("scroll", handleHeaderState);
handleHeaderState();

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

form.addEventListener("input", (event) => {
  successMessage.textContent = "";

  if (event.target.matches("#name")) validateName(event.target);
  if (event.target.matches("#phone")) validatePhone(event.target);
  if (event.target.matches("#date")) validateDate(event.target);
  if (event.target.matches("#time")) validateTime(event.target);
  if (event.target.matches("#guests")) validateGuests(event.target);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!validateForm()) {
    successMessage.textContent = "";
    return;
  }

  successMessage.textContent = "Rahmat! Bandlov so‘rovingiz qabul qilindi.";
  form.reset();
});
