import { createStore } from '../src/index.js';

const neutronStore = createStore();


const button = document.getElementById('increment-btn');
const button2 = document.getElementById('decrease-btn');
const counter = document.getElementById('contador');

const updateCounter = (state) => {
    counter.textContent = state.count;
}

button.addEventListener('click', () => {
    neutronStore.update('count', neutron.state.count + 1);
});

button2.addEventListener('click', () => {
    neutronStore.update('count', neutron.state.count - 1);
});

neutronStore.create('count', 0);
neutronStore.suscribe(updateCounter);
neutronStore.register('tasks', []);

const form = document.getElementById('task-form');
const list = document.getElementById('task-list');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const task = new FormData(form).get('task');
    neutronStore.update('tasks', [...neutron.state.tasks, task])
})

const renderTasks = (state) => {
    list.innerHTML = '';
    state.tasks.forEach((element, id) => {
        list.innerHTML += `<li>${element} <button id="${id}">delete</button></li>`;
    });
}

list.addEventListener('click', (e) => {
    e.preventDefault();
    const task_id = e.target.id;
    if (task_id) {
        const tasks = neutronStore.state.tasks;
        tasks.splice(task_id, 1);
        update('tasks', [...tasks]);
    }

});

neutronStore.suscribe(renderTasks);


const resetBtn = document.getElementById('reset-btn');

resetBtn.addEventListener('click', () => {
    reset();
})