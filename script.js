/*

1. **"Слідкуй за мною" (Координати миші).**

-   **Тема:** `mousemove`, `clientX/Y`.

-   **HTML:** Порожній екран і маленький круглий `div` (м'ячик).

-   **Завдання:** Зробити так, щоб м'ячик завжди рухався за курсором миші.

-   **Ускладнення:** Додати невелику затримку (плавність), використовуючи CSS 
    `transition` або JS-логіку, щоб м'ячик "доганяв" курсор.

*/
//1
const ball = document.getElementById('ball');

document.addEventListener('mousemove', function(event) {
    let x = event.clientX;
    let y = event.clientY;
    ball.style.left = (x - ball.offsetWidth / 2) + 'px';
    ball.style.top = (y - ball.offsetHeight / 2) + 'px';
});

/*

2. **Заборонені символи (Валідація клавіатури).**

-   **Тема:** `keydown`, `event.key`, `preventDefault`.

-   **HTML:** `input type="text"`.

-   **Завдання:** Дозволити вводити в поле лише букви. Якщо користувач натискає цифру або спецсимвол — 
    ігнорувати натискання (`event.preventDefault()`) і на секунду підсвічувати інпут червоним.

-   **Що тренуємо:** Фільтрацію введення до того, як значення з'явиться в полі.

*/
//2
const textInput = document.getElementById('textInput');
textInput.addEventListener('keydown', function(event) {
    const char = event.key;
    if (!/^[a-zA-Zа-яА-ЯёЁ]$/.test(char)) 
    {
        event.preventDefault();
        textInput.style.backgroundColor = 'red';
        setTimeout(() => {
            textInput.style.backgroundColor = '';
        }, 1000);
    }
});
/*

3. **RPG-герой (Керування клавішами).**

-   **Тема:** `keydown`, `style.top/left`.

-   **HTML:** Квадрат (Герой) на ігровому полі (обмежений `div`).

-   **Завдання:** Рухати квадрат стрілками клавіатури.

-   **Важливо:**
-   Герой не повинен виходити за межі поля (перевірка координат).
-   Рух має бути плавним (наприклад, змінювати координати на 10px).
-   Комбінація клавіш: Якщо затиснути `Shift` + стрілку, герой рухається удвічі швидше (біжить).

*/
//3
const arena = document.getElementById('arena');
const player = document.getElementById('player');
let playerPos = { top: 0, left: 0 };
document.addEventListener('keydown', function(event) 
{
    //step size depends on whether shift key is pressed or not
    const step = event.shiftKey ? 20 : 10;
    switch(event.key) 
    {
        case 'ArrowUp':
            if (playerPos.top - step >= 0) 
            {
                playerPos.top -= step;
            }
            break;
        case 'ArrowDown':
            if (playerPos.top + step <= arena.clientHeight - player.clientHeight) 
            {
                playerPos.top += step;
            }
            break;
        case 'ArrowLeft':
            if (playerPos.left - step >= 0) 
            {
                playerPos.left -= step;
            }
            break;
        case 'ArrowRight':
            if (playerPos.left + step <= arena.clientWidth - player.clientWidth) 
            {
                playerPos.left += step;
            }
            break;
    }
    player.style.top = playerPos.top + 'px';
    player.style.left = playerPos.left + 'px';
});

/*
4. **Виділення області (Desktop selection).**

-   **Тема:** Складна геометрія миші (`mousedown` + `mousemove`).

-   **HTML:** Кілька іконок ("файлів") на екрані.

-   **Завдання:** Реалізувати виділення як на робочому столі Windows/macOS.

    1. Клікаємо на порожнє місце і тягнемо — малюється напівпрозорий прямокутник (selection box).
    2. Коли прямокутник зачіпає іконку — вона підсвічується (клас `selected`).
    3. Відпускаємо мишу — прямокутник зникає, виділення залишається.

-   **Що тренуємо:** Математику перетину двох прямокутників (Intersection).
*/
//4
let isSelecting = false;
let startX = 0;
let startY = 0;
let selectionBox = null;

const icons = document.querySelectorAll('.icon-image');

document.addEventListener('mousedown', (e) => 
{
    if (e.target.classList.contains('icon-image')) return;

    isSelecting = true;
    startX = e.clientX;
    startY = e.clientY;

    selectionBox = document.createElement('div');
    selectionBox.className = 'selection-box';
    selectionBox.style.left = startX + 'px';
    selectionBox.style.top = startY + 'px';

    document.body.appendChild(selectionBox);

    icons.forEach(icon => icon.classList.remove('selected'));
});

document.addEventListener('mousemove', (e) => {
    if (!isSelecting) return;

    const currentX = e.clientX;
    const currentY = e.clientY;

    const x = Math.min(startX, currentX);
    const y = Math.min(startY, currentY);
    const width = Math.abs(startX - currentX);
    const height = Math.abs(startY - currentY);

    selectionBox.style.left = x + 'px';
    selectionBox.style.top = y + 'px';
    selectionBox.style.width = width + 'px';
    selectionBox.style.height = height + 'px';

    const selectionRect = selectionBox.getBoundingClientRect();

    icons.forEach(icon => {
        const iconRect = icon.getBoundingClientRect();

        const intersect =
            selectionRect.left < iconRect.right &&
            selectionRect.right > iconRect.left &&
            selectionRect.top < iconRect.bottom &&
            selectionRect.bottom > iconRect.top;

        icon.classList.toggle('selected', intersect);
    });
});

document.addEventListener('mouseup', () => 
{
    if (!isSelecting) return;
    isSelecting = false;
    selectionBox.remove();
    selectionBox = null;
});



