// TaskMaster Pro - Versió amb bugs

// Array de tasques
let tasks = [
    { 
        id: 1, 
        text: 'Comprar pa', 
        completed: false,
        createdAt: new Date().toISOString(),
        dueDate: null
    },
    { 
        id: 2, 
        text: 'Estudiar Vibe Coding', 
        completed: false,
        createdAt: new Date().toISOString(),
        dueDate: null
    },
    { 
        id: 3, 
        text: 'Fer el projecte final', 
        completed: false,
        createdAt: new Date().toISOString(),
        dueDate: null
    }
];

let searchTerm = '';

// BUG #1: Funció de comptador mal implementada
function updatePendingCount() {
    const pendingCount = tasks.filter(task => task.completed === false).length;
    document.getElementById('pendingCount').textContent = pendingCount;
}

function getFilteredTasks() {
    let filteredTasks = [...tasks];
    
    if (searchTerm) {
        filteredTasks = filteredTasks.filter(task => 
            task.text.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }
    
    return filteredTasks;
}

function renderTasks() {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';
    
    const filteredTasks = getFilteredTasks();
    
    if (filteredTasks.length === 0) {
        if (tasks.length === 0) {
            taskList.innerHTML = '<li class="empty-message">No hi ha tasques. Afegeix-ne una!</li>';
        } else {
            taskList.innerHTML = '<li class="empty-message">No s\'han trobat tasques</li>';
        }
        updatePendingCount();
        return;
    }
    
    filteredTasks.forEach(task => {
        const li = document.createElement('li');
        li.className = 'task-item';
        
        // Nova lògica per tractar les dates com a locals i comparar correctament
        let isOverdue = false;
        let dueDateObj = null;

        if (task.dueDate) {
            // Parseja "YYYY-MM-DD" manualment a components locals
            const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(task.dueDate);
            if (match) {
                const year = parseInt(match[1], 10);
                const month = parseInt(match[2], 10) - 1; // JS months are 0-indexed
                const day = parseInt(match[3], 10);
                // Crea la data sense hora (a mitjanit local)
                dueDateObj = new Date(year, month, day);
                
                // Data actual també a mitjanit local
                const now = new Date();
                const todayLocal = new Date(now.getFullYear(), now.getMonth(), now.getDate());

                // Una tasca pendent es considera vençuda si la data límit és avui o anterior
                if (!task.completed && dueDateObj <= todayLocal) {
                    isOverdue = true;
                }
            }
        }

        if (isOverdue) li.classList.add('overdue');
        
        // Checkbox
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;
        // BUG #2: No guarda a localStorage
        checkbox.addEventListener('change', () => {
            task.completed = checkbox.checked;
            saveTasks();
            renderTasks();
        });

        // Contenidor text i data
        const textContainer = document.createElement('div');
        textContainer.style.flex = '1';

        const span = document.createElement('span');
        span.className = 'task-text';
        if (task.completed) span.classList.add('completed');
        span.textContent = task.text;

        textContainer.appendChild(span);

        if (task.dueDate && dueDateObj instanceof Date && !isNaN(dueDateObj)) {
            const dateSpan = document.createElement('div');
            dateSpan.className = 'task-due-date';
            if (isOverdue) dateSpan.classList.add('overdue');
            const formattedDate = dueDateObj.toLocaleDateString('ca-ES');
            dateSpan.textContent = `📅 ${formattedDate}`;
            if (isOverdue) dateSpan.textContent += ' Vençuda';
            textContainer.appendChild(dateSpan);
        }
        
        // Botons d'acció
        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'task-actions';
        
        const editBtn = document.createElement('button');
        editBtn.textContent = '✏️';
        editBtn.className = 'edit-btn';
        editBtn.addEventListener('click', () => {
            const editInput = document.createElement('input');
            editInput.type = 'text';
            editInput.className = 'edit-input';
            editInput.value = task.text;

            textContainer.replaceChild(editInput, span);

            actionsDiv.innerHTML = '';

            const saveBtn = document.createElement('button');
            saveBtn.textContent = '✓';
            saveBtn.className = 'save-btn';
            saveBtn.addEventListener('click', () => {
                const newText = editInput.value.trim();
                if (newText === '') return;
                task.text = newText;
                saveTasks();
                renderTasks();
            });

            const cancelBtn = document.createElement('button');
            cancelBtn.textContent = '✗';
            cancelBtn.className = 'cancel-btn';
            cancelBtn.addEventListener('click', () => {
                renderTasks();
            });

            actionsDiv.appendChild(saveBtn);
            actionsDiv.appendChild(cancelBtn);
            editInput.focus();
        });
        
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = '🗑️';
        deleteBtn.className = 'delete-btn';
        deleteBtn.addEventListener('click', () => {
            tasks = tasks.filter(t => t.id !== task.id);
            saveTasks();
            renderTasks();
        });
        
        actionsDiv.appendChild(editBtn);
        actionsDiv.appendChild(deleteBtn);
        
        li.appendChild(checkbox);
        li.appendChild(textContainer);
        li.appendChild(actionsDiv);
        taskList.appendChild(li);
    });
    
    updatePendingCount();
}

function addTask() {
    const input = document.getElementById('taskInput');
    const dueDateInput = document.getElementById('dueDateInput');
    const text = input.value.trim();
    const dueDate = dueDateInput.value || null;
    
    if (text === '') return;
    
    const newId = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1;
    
    const newTask = {
        id: newId,
        text: text,
        completed: false,
        createdAt: new Date().toISOString(),
        dueDate: dueDate
    };
    
    tasks.push(newTask);
    input.value = '';
    dueDateInput.value = '';
    saveTasks();
    renderTasks();
}

// BUG #2: No guarda ni carrega de localStorage correctament
function loadTasks() {
    const data = localStorage.getItem('tasks');
    if (data) {
        try {
            const parsed = JSON.parse(data);
            if (Array.isArray(parsed)) {
                tasks = parsed;
            } else {
                console.warn('Les dades de localStorage "tasks" no són un array. Es conserven les tasques inicials.');
            }
        } catch (e) {
            console.warn('Error al parsejar les dades de localStorage per "tasks":', e);
            // Es conserven les tasques inicials
        }
    }
    renderTasks();
}

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Event listeners
document.getElementById('addBtn').addEventListener('click', addTask);
document.getElementById('taskInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});

document.getElementById('searchInput').addEventListener('input', (e) => {
    searchTerm = e.target.value.toLowerCase().trim();
    renderTasks();
});

// Inicialitzar
loadTasks();