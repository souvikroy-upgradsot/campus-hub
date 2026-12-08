// =========================================================
// Issue #12: Coding Club signup validation  [Medium]
// Card on the page: "Join the Coding Club"
// Edit ONLY this file. Do not change index.html or style.css.
// =========================================================
//
// Elements you will use (already in index.html):
//   #signupForm                                  the form
//   #signupName, #signupEmail, #signupPassword   the inputs
//   #nameError, #emailError, #passwordError      the error messages
//   #signupSuccess                               the success message
//
// What to build:
//   1. Listen for "submit" on #signupForm and call event.preventDefault().
//   2. Name must not be empty. Error: "Name is required".
//   3. Email must contain "@" and ".". Error: "Enter a valid email".
//   4. Password must be at least 8 characters. Error: "Password must be at least 8
//      characters".
//   5. For every wrong field, show its error and add the class "input-error" to the input.
//      For every correct field, clear its error and remove the class.
//   6. If everything is correct, show "Welcome to the Coding Club, <name>!" in
//      #signupSuccess and clear the form with form.reset(). Otherwise clear
//      #signupSuccess.
//
// Concepts: submit event, preventDefault, input.value, string methods (trim, includes, length), classList
// Bonus (optional): Check the email while the user types (the input event) instead of only on submit.
// =========================================================

// Write your code below this line


const signupForm = document.querySelector("#signupForm");

const signupName = document.querySelector("#signupName");
const signupEmail = document.querySelector("#signupEmail");
const signupPassword = document.querySelector("#signupPassword");

const nameError = document.querySelector("#nameError");
const emailError = document.querySelector("#emailError");
const passwordError = document.querySelector("#passwordError");

const signupSuccess = document.querySelector("#signupSuccess");

signupForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Get input values
    const name = signupName.value.trim();
    const email = signupEmail.value.trim();
    const password = signupPassword.value;

    let isValid = true;

    // Name validation
    if (name === "") {
        nameError.textContent = "Name is required";
        signupName.classList.add("input-error");
        isValid = false;
    } else {
        nameError.textContent = "";
        signupName.classList.remove("input-error");
    }

    // Email validation
    if (!email.includes("@") || !email.includes(".")) {
        emailError.textContent = "Enter a valid email";
        signupEmail.classList.add("input-error");
        isValid = false;
    } else {
        emailError.textContent = "";
        signupEmail.classList.remove("input-error");
    }

    // Password validation
    if (password.length < 8) {
        passwordError.textContent =
            "Password must be at least 8 characters";

        signupPassword.classList.add("input-error");
        isValid = false;
    } else {
        passwordError.textContent = "";
        signupPassword.classList.remove("input-error");
    }

    // Success message
    if (isValid) {
        signupSuccess.textContent =
            `Welcome to the Coding Club, ${name}!`;

        signupForm.reset();
    } else {
        signupSuccess.textContent = "";
    }
});
