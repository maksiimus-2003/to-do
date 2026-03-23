const todoList = document.querySelector('.todo-list');
const todoForm = document.querySelector('#todo-form');
const todoInput = document.querySelector('#todo-input');

// 1. Данные — это массив ОБЪЕКТОВ
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function renderTasks() {
    todoList.innerHTML = ''; 
    tasks.forEach((task, index) => {
        const newTask = document.createElement('li');
        newTask.style.display = 'flex';
        newTask.style.alignItems = 'flex-start';
        newTask.style.marginBottom = '8px';

        // Создаем чекбокс (ГАЛОЧКА СЛЕВА)
        const complete = document.createElement('input');
        complete.type = 'checkbox';
        complete.checked = task.completed;
        complete.style.marginRight = '8px';
        complete.onchange = () => {
            tasks[index].completed = complete.checked;
            saveAndRender();
        };

        // Текст задачи
        const taskSpan = document.createElement('span');
        taskSpan.textContent = task.text;
        taskSpan.style.flexGrow = '1';
        if (task.completed) {
            taskSpan.style.textDecoration = 'line-through';
            taskSpan.style.color = 'gray';
        }

        // Кнопка удаления
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Удалить';
        deleteBtn.style.marginLeft = '15px';
        deleteBtn.onclick = () => {
            tasks.splice(index, 1);
            saveAndRender();
        };

        // ПОРЯДОК: Чекбокс -> Текст -> Кнопка
        newTask.append(complete);
        newTask.append(taskSpan);
        newTask.append(deleteBtn);
        todoList.append(newTask);
    });
}

function saveAndRender() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks();
}

todoForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const taskText = todoInput.value.trim();
    if (!taskText) return;

    // Пушим ТОЛЬКО объект
    tasks.push({ text: taskText, completed: false }); 
    saveAndRender();

    todoInput.value = '';
    todoInput.focus();
});

renderTasks();