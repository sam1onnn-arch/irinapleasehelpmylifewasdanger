const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
const selectedColorNode = document.querySelector('#selected-color');
const basketPreview = document.querySelector('#basket-preview');
const selectionSummary = document.querySelector('#selection-summary');
const colorOptions = [...document.querySelectorAll('.color-option')];
const canopyOptions = [...document.querySelectorAll('input[name="canopy"]')];

let selectedColor = 'бежевый';
let selectedCanopy = 'без козырька';

function updateBasketChoice() {
  selectionSummary.textContent = `Вы выбрали: люлька в цвете «${selectedColor}», ${selectedCanopy}.`;
}

menuToggle.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

siteNav.addEventListener('click', (event) => {
  if (event.target.matches('a')) {
    siteNav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
});

colorOptions.forEach((button) => {
  button.addEventListener('click', () => {
    selectedColor = button.dataset.color;
    selectedColorNode.textContent = selectedColor;
    basketPreview.src = button.dataset.image;
    basketPreview.alt = `Вязаная люлька в цвете «${selectedColor}»`;
    colorOptions.forEach((option) => {
      const isActive = option === button;
      option.classList.toggle('is-active', isActive);
      option.setAttribute('aria-pressed', String(isActive));
    });
    updateBasketChoice();
  });
});

canopyOptions.forEach((option) => {
  option.addEventListener('change', () => {
    selectedCanopy = option.value;
    updateBasketChoice();
  });
});
