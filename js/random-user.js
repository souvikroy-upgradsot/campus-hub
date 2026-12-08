// =========================================================
// Issue #14: Random student card (API)  [Hard]
// Card on the page: "Meet a New Student"
// Edit ONLY this file. Do not change index.html or style.css.
// =========================================================
//
// Elements you will use (already in index.html):
//   #userBtn                                     the button
//   #userImg                                     the photo
//   #userName, #userEmail, #userLocation         the text fields
//   #userStatus                                  the loading or error message
//
// What to build:
//   1. When #userBtn is clicked, run an async function.
//   2. Before the request: show "Loading..." in #userStatus (remove the class "error") and
//      disable the button.
//   3. Inside try: await fetch("https://randomuser.me/api/"), then await response.json().
//      The person is data.results[0].
//   4. Show: photo from picture.large, name as first + " " + last, the email, and location
//      as city + ", " + country. Clear #userStatus.
//   5. In catch: show "Could not load a student. Try again." in #userStatus and add the
//      class "error".
//   6. In finally: enable the button again.
//
// Concepts: async / await, fetch, response.json(), nested objects, try / catch / finally, disabled
// Bonus (optional): Load one student automatically when the page opens.
// =========================================================

// Write your code below this line


const userBtn = document.querySelector("#userBtn");
const userImg = document.querySelector("#userImg");

const userName = document.querySelector("#userName");
const userEmail = document.querySelector("#userEmail");
const userLocation = document.querySelector("#userLocation");

const userStatus = document.querySelector("#userStatus");

async function loadRandomUser() {
    // Show loading message
    userStatus.textContent = "Loading...";
    userStatus.classList.remove("error");

    // Disable button
    userBtn.disabled = true;

    try {
        const response = await fetch("https://randomuser.me/api/");

        if (!response.ok) {
            throw new Error("Failed to fetch user");
        }

        const data = await response.json();

        const person = data.results[0];

        // Display user information
        userImg.src = person.picture.large;

        userName.textContent =
            person.name.first + " " + person.name.last;

        userEmail.textContent = person.email;

        userLocation.textContent =
            person.location.city + ", " + person.location.country;

        // Clear loading message
        userStatus.textContent = "";

    } catch (error) {
        userStatus.textContent =
            "Could not load a student. Try again.";

        userStatus.classList.add("error");

    } finally {
        // Enable button again
        userBtn.disabled = false;
    }
}

// Button click event
userBtn.addEventListener("click", loadRandomUser);

