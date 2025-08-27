# Neutron

Neutron is a tiny state management library for JavaScript applications.

## Features

- Lightweight and simple to use.
- Allows state registration, updates, and subscriptions.
- Provides a reset mechanism to restore the initial state.

## Installation

Since this is a private library, you can include it in your project manually or publish it to a private npm registry.

## Usage

### Registering State

```javascript
import { neutron } from 'neutron';

neutron.register('count', 0);
```

### Updating State

```javascript
neutron.update('count', 1);
```

### Subscribing to State Changes

```javascript
neutron.suscribe((state) => {
    console.log('State updated:', state);
});
```

### Resetting State

```javascript
neutron.reset();
```

# Examples

The `examples/` folder contains a demonstration of how to use the Neutron library. You can run these examples to see the library in action.

## Running the Examples

1. Start the development server:

   ```bash
   npm run dev
   ```

2. Open your browser and navigate to the development server's URL (usually `http://localhost:3000`).

## Example Features

The example demonstrates the following:

- **Counter**: A simple counter that increments and decrements using Neutron's state management.
- **Task List**: A task list where you can add and delete tasks dynamically.
- **Reset State**: A reset button to restore the initial state.

### Code Overview

#### Counter

```javascript
const button = document.getElementById('increment-btn');
const button2 = document.getElementById('decrease-btn');
const counter = document.getElementById('contador');

const updateCounter = (state) => {
    counter.textContent = state.count;
}

button.addEventListener('click', () => {
    neutron.update('count', neutron.state.count + 1);
});

button2.addEventListener('click', () => {
    neutron.update('count', neutron.state.count - 1);
});

neutron.register('count', 0);
neutron.suscribe(updateCounter);
```

#### Task List

```javascript
const form = document.getElementById('task-form');
const list = document.getElementById('task-list');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const task = new FormData(form).get('task');
    neutron.update('tasks', [...neutron.state.tasks, task])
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
    if(task_id){
        const tasks = neutron.state.tasks;
        tasks.splice(task_id, 1);
        neutron.update('tasks', [...tasks]);
    }
});

neutron.suscribe(renderTasks);
```

#### Reset State

```javascript
const resetBtn = document.getElementById('reset-btn');

resetBtn.addEventListener('click', () => {
    neutron.reset();
})
```

## Development

### Scripts

- `npm run dev`: Start the development server.
- `npm run build`: Build the library for production.
- `npm run preview`: Preview the production build.

# TypeScript and Vite Configuration

This project uses Vite for building the library and TypeScript for type safety. Below is an explanation of how the setup works:

## Vite Configuration

The `vite.config.js` file is configured to:

- Use `vite-plugin-dts` to generate TypeScript declaration files (`.d.ts`).
- Set the library entry point to `src/index.ts`.
- Mark peer dependencies (like `react` or `vue`) as external to avoid bundling them.
- Output the library in the `dist` folder.

### Key Features

- **TypeScript Support**: Ensures type declarations are generated and included in the package.
- **Examples as Root**: The `examples` folder is used as the root for the development server.
- **Automatic Browser Open**: The development server automatically opens in the browser.

## How to Build

To build the library, run:

```bash
npm run build
```

This will:

1. Compile TypeScript files and generate `.d.ts` files.
2. Bundle the library using Vite.

The output will be in the `dist` folder, including both JavaScript and type declaration files.

## How to Use

After building, you can import the library in your project:

```javascript
import { store, createStore } from 'neutron';
```

Enjoy type safety and a seamless development experience!

## License

MIT
