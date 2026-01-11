const slider = document.querySelector('.slider-cards');
const flick = new Flickity(slider, {
    cellAlign: 'left',
    contain: true,
    prevNextButtons: false,
    pageDots: false,
    wrapAround: true,
    draggable: true,
});


const prevBtn = document.querySelector('.nav-btns button:first-child');
const nextBtn = document.querySelector('.nav-btns button:last-child');

prevBtn.addEventListener('click', () => {
    flick.previous();
});

nextBtn.addEventListener('click', () => {
    flick.next();
});