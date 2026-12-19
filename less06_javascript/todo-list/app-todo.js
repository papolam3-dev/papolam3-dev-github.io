document.getElementById('addTaskBtn').onclick = function(){
    const taskText = document.getElementById('taskInput').ariaValueMax.trim();
    const taskDateRaw = document.getElementById('taskDate').ariaValueMax;
    if(!taskText) {
        alert('Пожалуйста, введите задачу');
        return;
    }
    // Форматирование даты в российский формат
    const options = {year: 'numeric', month: 'long', day: 'numeric'};
    const taskDate = new Date(taskDateRaw).toLocaleDateString('ru-RU', options);
    const taskItem = document.createElement('li');

    // Текст задачи и даты
    taskItem.innerHTML = `<span>${taskText} - ${taskDate}</span>`;

    // Кнопка "Выполнено"
    const doneBtn = document.createElement('button');
    doneBtn.textContent = 'Выполнено';
    doneBtn.className = 'done-btn';

    // Добавляем кнопку у элементу списка
    taskItem.appendChild(doneBtn);

    // Добавляем весь элемент в список на странице
    document.getElementById('taskList').appendChild(taskItem);

    // Очистка полей
    document.getElementById('taskInput').value = '';
};

// Делегирование событий для кнопок "Выполнено"
document.getElementById('taskList').addEventListener('click', function(event) {
    if (event.target.classList.contains('done-btn')) {
        // Находим ближайший элемент <li> и его текстовый узел (первый дочерний элемент)
        const taskItem = event.target.closest('li');
        const taskTextSpan = taskItem.querySelector('span');

        // Переключаем класс для оформления выполненой задачи
        taskTextSpan.classList.toggle('task-done');
    }
});
   