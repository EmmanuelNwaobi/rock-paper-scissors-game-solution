# Frontend Mentor - Rock, Paper, Scissors solution

This is a solution to the [Rock, Paper, Scissors challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/rock-paper-scissors-game-pTgwgvgH). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
- [Author](#author)

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page

### Screenshot

![](images/rock-paper-scissors-challenge.png)

### Links

- Solution URL: [Solution URL here](https://rock-paper-scissors-game-solution-e.vercel.app/)
- Live Site URL: [Live site URL here](https://rock-paper-scissors-game-solution-e.vercel.app/)

## My process

### Built with

- Flexbox
- CSS Grid
- Desktop-first workflow
- JavaScript

### What I learned

I learned how to plan a project using flowcharts and pseudocode and apply game logic with event handling. I also practiced DOM manipulation and styling to make the game interactive and user-friendly.

```html
<h1>
  Some js code I'm proud of, it took me a while to think about the logic but i'm glad i was able to
  achieve something
</h1>
```

```js
//Generate computer choice
const choices = [
  { name: 'paper', img: 'images/icon-paper.svg' },
  { name: 'scissors', img: 'images/icon-scissors.svg' },
  { name: 'rock', img: 'images/icon-rock.svg' },
];
const randomIndex = Math.floor(Math.random() * choices.length); // 0 -2
const computerChoice = choices[randomIndex].name;
const computerImg = choices[randomIndex].img;
```

## Author

- Website - [Nwaobi Emmanuel](https://github.com/EmmanuelNwaobi)
- Frontend Mentor - [@yourusername](https://www.frontendmentor.io/profile/EmmanuelNwaobi)
