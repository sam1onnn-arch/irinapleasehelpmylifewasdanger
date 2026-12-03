const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
const selectedColorNode = document.querySelector('#selected-color');
const basketPreview = document.querySelector('#basket-preview');
const selectionSummary = document.querySelector('#selection-summary');
const basketSalePrice = document.querySelector('#basket-sale-price');
const colorOptions = [...document.querySelectorAll('.color-option')];
const canopyOptions = [...document.querySelectorAll('input[name="canopy"]')];

let selectedColor = 'бежевый';
let selectedCanopy = 'без козырька';
let selectedColorOption = colorOptions[0];

function updateBasketChoice() {
  const hasCanopy = selectedCanopy === 'с козырьком';
  const selectedCanopyLabel = hasCanopy ? 'с\u00a0козырьком' : 'без\u00a0козырька';
  basketPreview.src = hasCanopy
    ? selectedColorOption.dataset.canopyImage
    : selectedColorOption.dataset.image;
  basketPreview.alt = 'Вязаная люлька в\u00a0цвете «' + selectedColor + '», ' + selectedCanopyLabel;
  selectionSummary.textContent = `Вы выбрали: люлька в\u00a0цвете «${selectedColor}», ${selectedCanopyLabel}.`;
  basketSalePrice.textContent = hasCanopy ? '11\u00a0800\u00a0₽' : '9\u00a0900\u00a0₽';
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
    selectedColorOption = button;
    selectedColor = button.dataset.color;
    selectedColorNode.textContent = selectedColor;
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
