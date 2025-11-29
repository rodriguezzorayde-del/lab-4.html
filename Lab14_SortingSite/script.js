// Функция для сортировки строки методом вставок (тема курсовой работы)
function insertionSortString(str) {
    let arr = str.split(''); // Преобразовать в массив символов
    for (let i = 1; i < arr.length; i++) {
        let key = arr[i];
        let j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
    return arr.join(''); // Вернуть как отсортированную строку
}

// Функция для обработки отправки формы и открытия нового окна (использует window.open, document.write)
function submitForm() {
    let userName = document.getElementById('name').value;
    let userString = document.getElementById('string').value;
    let sortedString = insertionSortString(userString);
    
    // Открыть новое окно (window.open)
    let newWin = window.open('', 'resultWindow', 'width=600,height=400');
    
    // Генерировать содержимое в новом окне с помощью document.write
    newWin.document.write('<html><head><title>Результаты</title>');
    newWin.document.write('<link rel="stylesheet" type="text/css" href="styles.css">');
    newWin.document.write('</head><body>');
    newWin.document.write('<h1>Результаты опроса</h1>');
    newWin.document.write('<p>Имя: ' + userName + '</p>');
    newWin.document.write('<p>Исходная строка: ' + userString + '</p>');
    newWin.document.write('<p>Строка, отсортированная методом вставок: ' + sortedString + '</p>');
    newWin.document.write('<p><button onclick="window.close()">Закрыть окно</button></p>'); // window.close
    newWin.document.write('</body></html>');
    
    // Изменить статус главного окна (window.status)
    window.status = 'Новое окно открыто с результатами';
}

// Функции для навигации (используют history.back, history.forward, location.href)
function goBack() {
    history.back(); // Перейти к предыдущей странице
}

function goForward() {
    history.forward(); // Перейти к следующей странице
}

function goToPage(page) {
    location.href = page; // Перенаправить с помощью location.href
}