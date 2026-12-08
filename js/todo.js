// =========================================================
// Issue #9: Hostel grocery list  [Medium]
// Card on the page: "Hostel Grocery List"
// Edit ONLY this file. Do not change index.html or style.css.
// =========================================================
//
// Elements you will use (already in index.html):
//   #todoForm                                    the form
//   #todoInput                                   the text box
//   #todoList                                    the empty list (ul)
//   #todoError                                   the error message
//   #todoCount                                   the number of items left
//
// What to build:
//   1. Listen for the "submit" event on #todoForm and call event.preventDefault() so the
//      page does not reload.
//   2. Read the text with #todoInput.value.trim(). If it is empty, show "Please type an
//      item" in #todoError and stop.
//   3. Otherwise clear the error and create an <li>. Inside it, create a <span> with the
//      item text and a <button> with the text "Delete". Append them to the li, and the li
//      to #todoList.
//   4. Clicking the span toggles the class "done" on the li. Clicking Delete removes the
//      li.
//   5. Clear the input after adding.
//   6. After every add, toggle or delete, update #todoCount with the number of items that
//      are NOT done.
//
// Concepts: submit event, preventDefault, createElement, appendChild, remove(), classList.toggle, querySelectorAll
// Bonus (optional): Save the list in localStorage so it survives a refresh.
// =========================================================

// Write your code below this line


const todoForm = document.querySelector("#todoForm");
const todoInput = document.querySelector("#todoInput");
const todoList = document.querySelector("#todoList");
const todoError = document.querySelector("#todoError");
const todoCount = document.querySelector("#todoCount");

// Update remaining items count
function updateCount() {
    const items = todoList.querySelectorAll("li");

    let count = 0;

    items.forEach(function (item) {
        if (!item.classList.contains("done")) {
            count++;
        }
    });

    todoCount.textContent = count;
}

// Form submit event
todoForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const itemText = todoInput.value.trim();

    // Check empty input
    if (itemText === "") {
        todoError.textContent = "Please type an item";
        return;
    }

    todoError.textContent = "";

    // Create elements
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = itemText;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    // Append elements
    li.appendChild(span);
    li.appendChild(deleteBtn);

    todoList.appendChild(li);

    // Toggle done class
    span.addEventListener("click", function () {
        li.classList.toggle("done");
        updateCount();
    });

    // Delete item
    deleteBtn.addEventListener("click", function () {
        li.remove();
        updateCount();
    });

    // Clear input
    todoInput.value = "";

    // Update count
    updateCount();
});

