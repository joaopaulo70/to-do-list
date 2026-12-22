// Elements
const addForm = document.querySelector('#todo-form');
const addInput = document.querySelector('#todo-add-input');
const addBtn = document.querySelector('#add-btn');
const all = document.querySelector('#all');
const pending = document.querySelector('#pending');
const finished = document.querySelector('#finished');
const checkBtn = document.querySelector('#check');
const deleteBtn = document.querySelector('#delete');
const addList = document.querySelector('#todo-list');
const text = document.querySelector('.text');
const btnMode = document.querySelector('#btn-mode')
const lightMode = document.querySelector('#lightMode');
const darkMode = document.querySelector('#darkMode');
const body = document.querySelector('body');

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

        addInput.focus();
        addInput.value = '';
    }
}

function finish(buttonCheck) {
    const todo = buttonCheck.closest('.todo');
    const text = todo.querySelector('.text');
    text.classList.toggle('completed');
}

function del(buttonDel) {
    const todo = buttonDel.closest('.todo');
    todo.remove()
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
