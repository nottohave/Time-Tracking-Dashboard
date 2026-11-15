# Frontend Mentor - Time tracking dashboard solution

This is a solution to the [Time tracking dashboard challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/time-tracking-dashboard-UIQ7167Jw). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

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
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)
- [Acknowledgments](#acknowledgments)


## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Switch between viewing Daily, Weekly, and Monthly stats

### Screenshot

![](./Screenshot%202026-11-15%20at%2010-46-07%20Frontend%20Mentor%20Time%20tracking%20dashboard.png)


### Links

- Solution URL: [Add solution URL here](https://github.com/nottohave/Time-Tracking-Dashboard)
- Live Site URL: [Add live site URL here](https://nottohave.github.io/Time-Tracking-Dashboard/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- Mobile-first workflow

### What I learned

Use this section to recap over some of your major learnings while working through this project. Writing these out and providing code samples of areas you want to highlight is a great way to reinforce your own knowledge.

To see how you can add code snippets, see below:

Button nested group and styled to fit within the site condition from mobile to desktop view. Syncing call request fetch and return data json for each button Daily, Weekly and Monthly.
```html
  <section class="time">
    <button class="daily">Daily</button>
    <button class="weekly">Weekly</button>
    <button class="monthly">Monthly</button>
  </section>
```
```css
.daily, .weekly, .monthly {
  width: 109px;
  height: 21px;
  font-size: 18px;
  line-height: 21px;
  text-align: center;
  background-color: var(--navy-900-);
  color: var(--purple-500-);
  outline: none;
  border: none;
  padding: 0;
  margin: 0;
}

```
```js
const button_daily = document.querySelector(".daily")

button_daily.addEventListener("click", (event) => {
    // console.log("daily", event.target);
    event.target.style.color = "var(--white-)";
    button_weekly.style.color = "var(--purple-500-";
    button_monthly.style.color = "var(--purple-500-";
    fetch('./data.json').then((response) => {
 if(!response.ok) return console.log('Opps! Something went wrong.')

```


### Continued development

Use this section to outline areas that you want to continue focusing on in future projects. These could be concepts you're still not completely comfortable with or techniques you found useful that you want to refine and perfect.

I could use grid for desktop development.

### Useful resources

- [MDN Web Docs](https://developer.mozilla.org/en-US/) - I read MDN documents to understand about flex box objects and how to orient it on mobile, tablet and desktop.


### AI Collaboration

Describe how you used AI tools (if any) during this project. This helps demonstrate your ability to work effectively with AI assistants.

- What tools did you use (e.g., ChatGPT, Claude, GitHub Copilot)?

I used google search.

- How did you use them (e.g., debugging, generating boilerplate, brainstorming solutions)?

I search for the words or asking questions to help find the solution. For example, I ask how to use event on click on button and google AI give me an example. Then I read and modify it to fit with my website.

- What worked well? What didn't?

It gave me examples and i use it to modify to fit with my solution.

## Author

- Website - [nottohave](https://github.com/nottohave)
- Frontend Mentor - [@nottohave](https://www.frontendmentor.io/profile/nottohave)


## Acknowledgments

This is where you can give a hat tip to anyone who helped you out on this project. Perhaps you worked in a team or got some inspiration from someone else's solution. This is the perfect place to give them some credit.

Thank you Frontend Mentor for the experience.