// =========================================================
// Issue #15: Quote of the day (API)  [Hard]
// Card on the page: "Quote of the Day"
// Edit ONLY this file. Do not change index.html or style.css.
// =========================================================
//
// Elements you will use (already in index.html):
//   #quoteBtn                                    the button
//   #quoteText                                   the quote
//   #quoteAuthor                                 the author
//   #quoteStatus                                 the loading or error message
//
// What to build:
//   1. When #quoteBtn is clicked, run an async function.
//   2. Show "Loading..." in #quoteStatus and disable the button.
//   3. Inside try: await fetch("https://dummyjson.com/quotes/random") and await
//      response.json(). The data looks like { quote, author }.
//   4. Show data.quote in #quoteText and data.author in #quoteAuthor. Clear #quoteStatus.
//   5. In catch: show "Could not load a quote. Try again." in #quoteStatus with the class
//      "error".
//   6. In finally: enable the button.
//
// Concepts: async / await, fetch, try / catch / finally, textContent
// Bonus (optional): Add a Copy button that copies the quote with navigator.clipboard.writeText().
// =========================================================

// Write your code below this line


const quoteBtn = document.querySelector("#quoteBtn");
const quoteText = document.querySelector("#quoteText");
const quoteAuthor = document.querySelector("#quoteAuthor");
const quoteStatus = document.querySelector("#quoteStatus");

async function loadQuote() {
    // Loading message
    quoteStatus.textContent = "Loading...";
    quoteStatus.classList.remove("error");

    // Disable button
    quoteBtn.disabled = true;

    try {
        const response = await fetch("https://dummyjson.com/quotes/random");

        if (!response.ok) {
            throw new Error("Failed to fetch quote");
        }

        const data = await response.json();

        // Display quote and author
        quoteText.textContent = data.quote;
        quoteAuthor.textContent = data.author;

        // Clear status
        quoteStatus.textContent = "";

    } catch (error) {
        quoteStatus.textContent =
            "Could not load a quote. Try again.";

        quoteStatus.classList.add("error");

    } finally {
        // Enable button again
        quoteBtn.disabled = false;
    }
}

// Button click event
quoteBtn.addEventListener("click", loadQuote);
