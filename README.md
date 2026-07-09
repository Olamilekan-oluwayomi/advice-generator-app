# Frontend Mentor - Advice generator app solution

This is a solution to the [Advice generator app challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/advice-generator-app-QdUG-13db). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the app depending on their device's screen size
- See hover states for all interactive elements on the page
- Generate a new piece of advice by clicking the dice icon
- Experience smooth fade-in and fade-out animations when a new piece of advice is generated

### Screenshot

![](./design/desktop-design.jpg)

### Links

- Solution URL: [Add solution URL here](https://your-solution-url.com)
- Live Site URL: [Add live site URL here](https://your-live-site-url.com)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- CSS Flexbox
- Mobile-first workflow
- Vanilla JavaScript (ES6+)
- [Advice Slip API](https://api.adviceslip.com) - third party API for fetching advice

### What I learned

In this project, I strengthened my ability to fetch data from third-party APIs using asynchronous JavaScript (`async/await`) and the `fetch` API. I also tackled a common caching issue when using the Advice Slip API. To ensure fresh advice was fetched every time, I added a timestamp query parameter to bypass the browser cache.

```js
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
    
    // ... update UI ...
  } catch(err) {
    // Error handling
  }
}
```

I also improved the user experience by adding a custom `wait` function returning a Promise. This allowed me to synchronize the API fetching with a fade-out and fade-in CSS transition effect, giving a smooth UI update instead of an abrupt text change.

```css
.advice-card__quote,
.advice-card__header {
  transition: opacity 0.3s ease-in-out;
}

.fade-out {
  opacity: 0;
}
```

### Continued development

In future projects, I would like to continue focusing on integrating robust error handling in asynchronous operations, implementing more complex UI animations, and further exploring modern CSS techniques like CSS Grid and container queries to enhance responsiveness.

### Useful resources

- [MDN Web Docs: Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API) - Comprehensive documentation on fetching resources across the network.
- [Advice Slip API](https://api.adviceslip.com/) - The API used to generate random pieces of advice for this challenge.
- [CSS Transitions](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_transitions/Using_CSS_transitions) - Helpful for building the fade-in/fade-out animations.

## Author

- Frontend Mentor - [@yourusername](https://www.frontendmentor.io/profile/yourusername)
