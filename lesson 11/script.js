const btn = document.getElementById('btn');
const textInput = document.getElementById('text');
const square = document.getElementById('square');
const e_btn = document.getElementById('e_btn');

const range = document.getElementById('range');
const span = document.getElementById('range-span');

const circle = document.getElementById('circle');

const logger = (event) => {
    const currentRange = event.target.value

    span.textContent = currentRange
    circle.style.width = currentRange + '%'
    circle.style.height = currentRange + '%'

}

btn.addEventListener('click', () => {
    const color = textInput.value.trim();
    textInput.value = ''

    if (color) {
        square.style.backgroundColor = color;
    } else {
        square.style.backgroundColor = 'red';
    }
});

e_btn.style.display = 'none'

range.addEventListener('input', logger)