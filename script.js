"use strict";

const headerContainer = document.querySelector(".advice-card__header");
const headerSpan = document.querySelector(".advice-card__header span");
const quote = document.querySelector(".advice-card__quote");
const btn = document.querySelector(".advice-card__btn");

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const getAdvice = async function () {
  try {
    // 1. Trigger fade out animation
    headerContainer.classList.add("fade-out");
    quote.classList.add("fade-out");

    // 2. Wait for the 300ms transition to finish
    await wait(300);

    // 3. Fetch fresh data bypassing browser cache
    const res = await fetch(
      `https://api.adviceslip.com/advice?timestamp=${Date.now()}`,
    );
    if (!res.ok) throw new Error(`Bad Network!`);
    const data = await res.json();

    // 4. Update the content while hidden
    headerSpan.textContent = data.slip.id;
    quote.textContent = data.slip.advice;

    // 5. Fade the new content back in
    headerContainer.classList.remove("fade-out");
    quote.classList.remove("fade-out");
  } catch (error) {
    // Handle UI recovery if things break
    headerSpan.textContent = "!";
    quote.textContent =
      "Oops! Something went wrong. Please check your internet connection.";

    // Ensure text becomes visible to show the error message
    headerContainer.classList.remove("fade-out");
    quote.classList.remove("fade-out");

    console.error(error);
  }
};

// Initialize on page load
getAdvice();

// Event listener for subsequent clicks
btn.addEventListener("click", getAdvice);
