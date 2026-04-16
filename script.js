"use strict";

const titleEl = document.querySelector(".title");
const checkboxEl = document.querySelector(".checkbox");
const pendingEl = document.querySelector(".pending");
const timeRemainingEl = document.querySelector(".time-remaining");
const editBtn = document.querySelector(".test-todo-edit-button");
const delBtn = document.querySelector(".test-todo-delete-button");

checkboxEl.addEventListener("click", function (e) {
  if (e.target.checked === true) {
    titleEl.style.textDecoration = "line-through red";
    titleEl.style.color = "rgb(0, 0, 0, 0.3)";
    pendingEl.textContent = "Done";
  } else {
    titleEl.style.color = "#111827";
    titleEl.style.textDecoration = "";
    pendingEl.textContent = "pending";
  }
});

editBtn.addEventListener("click", () => console.log("edited"));
delBtn.addEventListener("click", () => alert("deleted"));

const dueDate = new Date("thu April 16 2026 23:59:59").getTime();

setInterval(function () {
  const date = new Date().getTime();
  const difference = dueDate - date;

  if (difference <= 0) {
    const overdue = Math.abs(difference);
    const days = Math.floor(overdue / (1000 * 60 * 60 * 24));
    const hours = Math.floor((overdue / (1000 * 60 * 60)) % 24);

    if (days > 0) {
      timeRemainingEl.textContent = `Overdue by ${days} day(s)`;
    } else {
      timeRemainingEl.textContent = `Overdue by ${hours} hour(s)`;
    }
    return;
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference / (1000 * 60 * 60 * 24)) % 24);
  if (days > 0) {
    timeRemainingEl.textContent = `Due in ${days} day(s)`;
  } else if (hours > 0) {
    timeRemainingEl.textContent = `Due in ${hours} hour(s)`;
  } else {
    timeRemainingEl.textContent = `Due now!`;
  }
}, 1000);

// setInterval(() => {
//   const now = new Date().getTime();

//   if (difference <= 0) {
//     const overdue = Math.abs(difference);

//     const days = Math.floor(overdue / (1000 * 60 * 60 * 24));
//     const hours = Math.floor((overdue / (1000 * 60 * 60)) % 24);

//     if (days > 0) {
//       timeRemainingEl.textContent = `Overdue by ${days} day(s)`;
//     } else {
//       timeRemainingEl.textContent = `Overdue by ${hours} hour(s)`;
//     }

//     return;
//   }

//   const days = Math.floor(difference / (1000 * 60 * 60 * 24));
//   const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);

//   if (days > 0) {
//     timeRemainingEl.textContent = `Due in ${days} day(s)`;
//   } else if (hours > 0) {
//     timeRemainingEl.textContent = `Due in ${hours} hour(s)`;
//   } else {
//     timeRemainingEl.textContent = `Due now!`;
//   }
// }); // updates every 60 seconds
