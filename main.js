document.addEventListener('DOMContentLoaded', () => {

    // --- CÓDIGO EXISTENTE DE LA CALCULADORA Y TEMA ---
    const display = document.getElementById('result');
    const keys = document.querySelector('.keys');
    const darkModeToggle = document.getElementById('darkModeToggle');
    const body = document.body;

    if (keys) {
        keys.addEventListener('click', event => {
            if (!event.target.matches('button')) return;
            const button = event.target;
            const action = button.dataset.action;
            const value = button.dataset.value;
            const currentDisplay = display.value;

            if (value) {
                display.value === '0' || display.value === 'Error' ? display.value = value : display.value += value;
            }
            if (action) {
                if (action === 'clear') { display.value = '0'; }
                if (action === 'delete') { display.value = currentDisplay.slice(0, -1) || '0'; }
                if (action === 'calculate') {
                    try {
                        let expression = currentDisplay.replace(/×/g, '*').replace(/÷/g, '/');
                        display.value = eval(expression);
                    } catch { display.value = 'Error'; }
                }
            }
        });
    }

    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', () => {
            body.classList.toggle('dark-mode');
        });
    }

    // --- NUEVO CÓDIGO PARA LA LISTA DE TAREAS ---
    const todoInput = document.getElementById('todoInput');
    const addTodoBtn = document.getElementById('addTodoBtn');
    const todoList = document.getElementById('todoList');

    // Función para añadir una tarea
    const addTask = () => {
        const taskText = todoInput.value.trim();
        if (taskText === '') return; // No añadir tareas vacías

        const li = document.createElement('li');
        
        const taskSpan = document.createElement('span');
        taskSpan.textContent = taskText;
        
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = '×';
        deleteBtn.className = 'delete-btn';
        
        li.appendChild(taskSpan);
        li.appendChild(deleteBtn);
        todoList.appendChild(li);
        
        todoInput.value = ''; // Limpiar el input
    };

    // Añadir tarea al hacer clic en el botón
    addTodoBtn.addEventListener('click', addTask);
    
    // Añadir tarea al presionar "Enter"
    todoInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            addTask();
        }
    });
    
    // Marcar como completada o eliminar tarea
    todoList.addEventListener('click', (event) => {
        // Si se hace clic en el botón de eliminar
        if (event.target.classList.contains('delete-btn')) {
            const li = event.target.parentElement;
            li.remove();
        } 
        // Si se hace clic en el área de la tarea (LI o SPAN)
        else if (event.target.tagName === 'LI' || event.target.tagName === 'SPAN') {
            const li = event.target.closest('li');
            li.classList.toggle('completed');
        }
    });
});