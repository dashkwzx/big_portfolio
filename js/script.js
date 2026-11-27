const images = document.querySelectorAll("article img"); // создаём постоянную переменную images, в которую сохраняем все изображения внутри article, найденные методом querySelectorAll() объекта document по CSS-селектору "article img"
const viewer = document.querySelector("#viewer"); // создаём постоянную переменную viewer, в которую сохраняем диалоговое окно с id="viewer", найденное на HTML-странице методом querySelector()
const bigImage = document.querySelector("#big-image"); // создаём постоянную переменную bigImage, в которую сохраняем элемент img с id="big-image", предназначенный для отображения увеличенной картинки
const closeButton = document.querySelector("#close-button"); // создаём постоянную переменную closeButton, в которую сохраняем кнопку с id="close-button", предназначенную для закрытия окна
if (viewer && bigImage && closeButton) { // проверяем, что все три элемента существуют на странице, это позволяет использовать один JS-файл даже на странице «Обо мне», где окна просмотра нет
    images.forEach(function(image) { // вызываем метод forEach() коллекции images, который последовательно перебирает найденные изображения и передаёт каждое из них в параметр image
        image.addEventListener("click", function() { // вызываем метод addEventListener() текущего изображения, который регистрирует обработчик событий и назначаем обработчик события click, который выполнится при нажатии пользователя на картинку. В функцию передаем то, какое событие произошло, и что нужно сделать в ответ на него.
            bigImage.src = image.src; // присваиваем свойству src увеличенного изображения значение src картинки, на которую нажал пользователь, чтобы показать именно её
            bigImage.alt = image.alt; // копируем текстовое описание alt исходного изображения в увеличенное изображение
            viewer.showModal(); // вызываем метод showModal() диалогового окна viewer, открывая его поверх остального содержимого страницы
        }); 
    });
    closeButton.addEventListener("click", function() { // назначаем кнопке closeButton обработчик события click, который выполняется при нажатии на крестик
        viewer.close(); // вызываем метод close() диалогового окна viewer, закрывая увеличенное изображение
    }); 
}
