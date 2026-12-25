// Elements
const addForm = document.querySelector('#todo-form');
const addInput = document.querySelector('#todo-add-input');
const addBtn = document.querySelector('#add-btn');
const all = document.querySelector('#all');
const pending = document.querySelector('#pending');
const finished = document.querySelector('#finished');
const addList = document.querySelector('#todo-list');
const text = document.querySelector('.text');
const btnMode = document.querySelector('#btn-mode')
const lightMode = document.querySelector('#lightMode');
const darkMode = document.querySelector('#darkMode');
const body = document.querySelector('body');
const filterButtons = document.querySelectorAll('.filter-btn');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(otherButton => {
            otherButton.classList.remove('active');
            otherButton.setAttribute('aria-pressed', 'false');
        });

        button.classList.add('active');
        button.setAttribute('aria-pressed', 'true');

        applyFilter(button.id)
    });
});

// Functions
function add() {
    if (addInput.value) {
        const todo = document.createElement('div');
        todo.setAttribute('class', 'todo');
        const text = document.createElement('div');
        text.setAttribute('class', 'text');
        const toolbar = document.createElement('div.toolbar');
        toolbar.setAttribute('class', 'toolbar');
        const check = document.createElement('button');
        check.setAttribute('class', 'control-btn check');
        const spanCheck = document.createElement('span');
        spanCheck.setAttribute('class', 'material-symbols-outlined');
        spanCheck.textContent = 'check';
        const del = document.createElement('buttton');
        del.setAttribute('class', 'control-btn delete');
        const spanDelete = document.createElement('span');
        spanDelete.setAttribute('class', 'material-symbols-outlined');
        spanDelete.textContent = 'delete';

        text.textContent = addInput.value;
        todo.appendChild(text);
        todo.appendChild(toolbar);
        check.appendChild(spanCheck);
        del.appendChild(spanDelete);
        toolbar.appendChild(check);
        toolbar.appendChild(del);
        addList.appendChild(todo);
        saveTodo()

        addInput.focus();
        addInput.value = '';
    }
}

function finish(buttonCheck) {
    const todo = buttonCheck.closest('.todo');
    const text = todo.querySelector('.text');
    text.classList.toggle('completed');
    saveTodo();
}

function del(buttonDel) {
    const todo = buttonDel.closest('.todo');
    todo.remove();
    saveTodo();
}

function setMode(isDark) {
    body.classList.toggle('light', !isDark);
    body.classList.toggle('dark', isDark);

    lightMode.style.display = isDark ? 'block' : 'none';
    darkMode.style.display = isDark ? 'none' : 'block';

}

function changeMode() {
    const isDark = !body.classList.contains('dark');
    setMode(isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    const isDark = savedTheme === null ? body.classList.contains('dark') : savedTheme === 'dark';

    setMode(isDark);
}

function saveTodo() {
    localStorage.setItem('todo', addList.innerHTML);
}

function loadTodo() {
    const savedTodos = localStorage.getItem('todo')
    if (savedTodos) {
        addList.innerHTML = savedTodos
    };
};

function applyFilter(filter) {
    addList.querySelectorAll('.todo').forEach(todo => {
        const isCompleted = todo.querySelector('.text').classList.contains('completed');
        const show = 
        filter === 'all' ||
        (filter === 'pending' && !isCompleted) ||
        (filter === 'finished' && isCompleted)
        todo.style.display = show ? '' : 'none';
    })
}

// Events
addForm.addEventListener('submit', e => {
    e.preventDefault()
});

addBtn.addEventListener('click', add);

addList.addEventListener('click', e => {
    const buttonCheck = e.target.closest('.check');

    if (!buttonCheck) return

    finish(buttonCheck);
});

addList.addEventListener('click', e => {
    const buttonDel = e.target.closest('.delete');

    if (!buttonDel) return

    del(buttonDel);
});

btnMode.addEventListener('click', changeMode);
loadTheme();
loadTodo();
