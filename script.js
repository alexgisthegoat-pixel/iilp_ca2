const form = document.getElementById("registrationForm");
const successBox = document.getElementById("successBox");
const successDetails = document.getElementById("successDetails");
const resetBtn = document.getElementById("resetBtn");

const fullNameInput = document.getElementById("fullName");
const ageInput = document.getElementById("age");
const emailInput = document.getElementById("email");
const mobileInput = document.getElementById("mobile");
const dobInput = document.getElementById("dob");
const courseSelect = document.getElementById("course");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const agreeCheckInput = document.getElementById("agreeCheck");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  clearErrors();

  const fullName = fullNameInput.value.trim();
  const ageNum = Number(ageInput.value);
  const email = emailInput.value.trim();
  const mobile = mobileInput.value.trim();
  const dob = dobInput.value;
  const course = courseSelect.value;
  const genderSelected = document.querySelector('input[name="gender"]:checked');
  const password = passwordInput.value;
  const confirmPassword = confirmPasswordInput.value;

  const chosenTopics = [];
  const topicBoxes = document.querySelectorAll('input[name="topics"]:checked');
  topicBoxes.forEach(function (item) {
    chosenTopics.push(item.value);
  });

  let validForm = true;

  if (fullName.length < 2) {
    showError("nameError", "Please enter your full name (at least 2 characters).");
    validForm = false;
  }

  if (ageInput.value.trim() === "" || isNaN(ageNum) || ageNum < 16 || ageNum > 60) {
    showError("ageError", "Please enter a valid age between 16 and 60.");
    validForm = false;
  }

  if (email === "" || !emailInput.validity.valid || !email.includes(".")) {
    showError("emailError", "Please enter a valid email address.");
    validForm = false;
  }

  const startDigit = mobile.charAt(0);
  if (
    mobile.length !== 10 ||
    isNaN(Number(mobile)) ||
    !["6", "7", "8", "9"].includes(startDigit)
  ) {
    showError("mobileError", "Please enter a valid 10-digit mobile number.");
    validForm = false;
  }

  if (dob === "") {
    showError("dobError", "Please choose your date of birth.");
    validForm = false;
  }

  if (course === "") {
    showError("courseError", "Please choose a course.");
    validForm = false;
  }

  if (!genderSelected) {
    showError("genderError", "Please select a gender option.");
    validForm = false;
  }

  if (password.length < 6) {
    showError("passwordError", "Password must be at least 6 characters.");
    validForm = false;
  } else if (confirmPassword === "" || confirmPassword !== password) {
    showError("confirmPasswordError", "Passwords do not match.");
    validForm = false;
  }

  if (!agreeCheckInput.checked) {
    showError("agreeError", "Please check the confirmation box before submitting.");
    validForm = false;
  }

  if (!validForm) {
    return;
  }

  const topicsLabel = chosenTopics.length > 0 ? chosenTopics.join(", ") : "None selected";

  const studentRecord = {
    fullName: fullName,
    age: ageNum,
    email: email,
    mobile: mobile,
    dob: dob,
    course: course,
    gender: genderSelected.value,
    topics: topicsLabel
  };

  console.log("Registered student details:", studentRecord);

  renderSummary(studentRecord);
});

resetBtn.addEventListener("click", function () {
  form.reset();
  clearErrors();
  successBox.classList.add("hidden");
  form.classList.remove("hidden");
});

function showError(targetId, msg) {
  const errorBox = document.getElementById(targetId);
  errorBox.textContent = msg;
}

function clearErrors() {
  const allErrors = document.querySelectorAll(".error");
  allErrors.forEach(function (err) {
    err.textContent = "";
  });
}

function renderSummary(record) {
  successDetails.textContent = "";

  appendDetail("Full Name: ", record.fullName);
  appendDetail("Age: ", String(record.age));
  appendDetail("College Email: ", record.email);
  appendDetail("Mobile Number: ", record.mobile);
  appendDetail("Date of Birth: ", record.dob);
  appendDetail("Course: ", record.course);
  appendDetail("Gender: ", record.gender);
  appendDetail("Preferred Topics: ", record.topics);

  form.classList.add("hidden");
  successBox.classList.remove("hidden");
}

function appendDetail(labelText, valueText) {
  const paragraph = document.createElement("p");
  const boldPart = document.createElement("strong");
  boldPart.textContent = labelText;

  paragraph.appendChild(boldPart);
  paragraph.appendChild(document.createTextNode(valueText));
  successDetails.appendChild(paragraph);
}