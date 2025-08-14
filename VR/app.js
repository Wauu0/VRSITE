const toogleSpan1 = document.querySelector('.toogleSpan1');
const toogleSpan2 = document.querySelector('.toogleSpan2');
const toogleSpan3 = document.querySelector('.toogleSpan3');
const spoiler1 = document.querySelector('.spoiler1');
const spoiler2 = document.querySelector('.spoiler2');
const spoiler3 = document.querySelector('.spoiler3');
const btnSlider = document.querySelector(".btnSlider")
const img = document.querySelector(".img")

let questionCard1 = document.querySelector('.questionCard1');
let questionCard2 = document.querySelector('.questionCard2');
let questionCard3 = document.querySelector('.questionCard3');
let questionCard4 = document.querySelector('.questionCard4');
let questionCard5 = document.querySelector('.questionCard5');

let invisible1 = document.querySelector('.invisible1');
let invisible2 = document.querySelector('.invisible2');
let invisible3 = document.querySelector('.invisible3');
let invisible4 = document.querySelector('.invisible4');
let invisible5 = document.querySelector('.invisible5');

toogleSpan1.addEventListener('click', () => {
    const currentDisplay = getComputedStyle(spoiler1).display;
    if (currentDisplay === 'none') {
        spoiler1.style.display = 'block';
    } else {
        spoiler1.style.display = 'none';
    }
});
toogleSpan2.addEventListener('click', () => {
    const currentDisplay = getComputedStyle(spoiler2).display;
    if (currentDisplay === 'none') {
        spoiler2.style.display = 'block';
    } else {
        spoiler2.style.display = 'none';
    }
});

toogleSpan3.addEventListener('click', () => {
    const currentDisplay = getComputedStyle(spoiler3).display;
    if (currentDisplay === 'none') {
        spoiler3.style.display = 'block';
    } else {
        spoiler3.style.display = 'none';
    }
});

questionCard1.addEventListener('click', () => {
  invisible1.classList.toggle('in');
});

questionCard2.addEventListener('click', () => {
  invisible2.classList.toggle('in');
});

questionCard3.addEventListener('click', () => {
  invisible3.classList.toggle('in');
});

questionCard4.addEventListener('click', () => {
  invisible4.classList.toggle('in');
});

questionCard5.addEventListener('click', () => {
  invisible5.classList.toggle('in');
});
