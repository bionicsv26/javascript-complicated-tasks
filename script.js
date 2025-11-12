function DomElement(selector, height, width, bg, fontSize) {
    this.selector = selector;
    this.height = height;
    this.width = width;
    this.bg = bg;
    this.fontSize = fontSize;

    this.createElement = function () {
        let element;

        if (this.selector.startsWith('.')) {
            element = document.createElement('div');
            const className = this.selector.slice(1);
            element.className = className;
        } else if (this.selector.startsWith('#')) {
            element = document.createElement('p');
            const idName = this.selector.slice(1);
            element.id = idName;
        } else {
            console.error('Селектор должен начинаться с "." или "#"');
            return null;
        }

        element.style.height = this.height;
        element.style.width = this.width;
        element.style.backgroundColor = this.bg;
        element.style.fontSize = this.fontSize;

        document.body.appendChild(element);

        return element;
    }
}

const divElement = new DomElement('.box', '200px', '300px', 'lightblue', '18px');
const createdDiv = divElement.createElement();
createdDiv.textContent = 'Это div с классом "box"';

const paragraphElement = new DomElement('#text', '100px', '400px', 'lightcoral', '16px');
const createdParagraph = paragraphElement.createElement();
createdParagraph.textContent = 'Это параграф с id "text"';

document.addEventListener('DOMContentLoaded', function () {
    const square = new DomElement('.square', '100px', '100px', '#3498db', '16px');
    const squareElement = square.createElement();

    squareElement.style.position = 'absolute';
    const centerLeft = window.innerWidth / 2 - 50;
    const centerTop = window.innerHeight / 2 - 50;

    squareElement.style.left = centerLeft + 'px';
    squareElement.style.top = centerTop + 'px';

    // Переменные для хранения текущей позиции
    let positionTop = centerTop;
    let positionLeft = centerLeft;

    // Обработчик события keydown
    document.addEventListener('keydown', function (event) {
        // Отлавливаем нажатие стрелок
        switch (event.key) {
            case 'ArrowUp':
                positionTop -= 10;
                squareElement.style.top = positionTop + 'px';
                event.preventDefault(); // Предотвращаем прокрутку страницы
                break;

            case 'ArrowDown':
                positionTop += 10;
                squareElement.style.top = positionTop + 'px';
                event.preventDefault();
                break;

            case 'ArrowLeft':
                positionLeft -= 10;
                squareElement.style.left = positionLeft + 'px';
                event.preventDefault();
                break;

            case 'ArrowRight':
                positionLeft += 10;
                squareElement.style.left = positionLeft + 'px';
                event.preventDefault();
                break;
        }
    });

    // Добавляем подсказку на экран
    const hint = document.createElement('div');
    hint.textContent = 'Используйте стрелки на клавиатуре для перемещения квадрата';
    hint.style.position = 'fixed';
    hint.style.top = '20px';
    hint.style.left = '50%';
    hint.style.transform = 'translateX(-50%)';
    hint.style.padding = '10px 20px';
    hint.style.backgroundColor = '#2c3e50';
    hint.style.color = 'white';
    hint.style.borderRadius = '5px';
    hint.style.fontFamily = 'Arial, sans-serif';
    hint.style.fontSize = '14px';
    hint.style.zIndex = '-10'
    document.body.appendChild(hint);
});