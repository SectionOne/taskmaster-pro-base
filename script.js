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
let editingTaskId = null;

// BUG #1: Funció de comptador mal implementada
function updatePendingCount() {
    const pendingCount = tasks.filter(task => !task.completed).length;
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
        
        // Comprovar si està vençuda (al final del dia de venciment)
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const isOverdue = task.dueDate && !task.completed && new Date(task.dueDate + "T00:00:00") < today;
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
        
        const isEditing = task.id === editingTaskId;
        let editInput;
        
        if (isEditing) {
            editInput = document.createElement('input');
            editInput.type = 'text';
            editInput.className = 'edit-input';
            editInput.value = task.text;
            textContainer.appendChild(editInput);
            
            // Focus input immediately after it renders
            setTimeout(() => editInput.focus(), 0);
        } else {
            const span = document.createElement('span');
            span.className = 'task-text';
            if (task.completed) span.classList.add('completed');
            span.textContent = task.text;
            textContainer.appendChild(span);
        }
        
        if (task.dueDate) {
            const dateSpan = document.createElement('div');
            dateSpan.className = 'task-due-date';
            if (isOverdue) dateSpan.classList.add('overdue');
            const formattedDate = new Date(task.dueDate).toLocaleDateString('ca-ES');
            dateSpan.textContent = `📅 ${formattedDate}`;
            if (isOverdue) dateSpan.textContent += ' Vençuda';
            textContainer.appendChild(dateSpan);
        }
        
        // Botons d'acció
        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'task-actions';
        
        if (isEditing) {
            const saveBtn = document.createElement('button');
            saveBtn.textContent = '✓';
            saveBtn.className = 'save-btn';
            saveBtn.addEventListener('click', () => {
                const newText = editInput.value.trim();
                if (newText !== '') {
                    task.text = newText;
                    saveTasks();
                }
                editingTaskId = null;
                renderTasks();
            });
            
            const cancelBtn = document.createElement('button');
            cancelBtn.textContent = '✗';
            cancelBtn.className = 'cancel-btn';
            cancelBtn.addEventListener('click', () => {
                editingTaskId = null;
                renderTasks();
            });
            
            actionsDiv.appendChild(saveBtn);
            actionsDiv.appendChild(cancelBtn);
            
            // Save on Enter key
            editInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    saveBtn.click();
                }
            });
            
            // Cancel on Escape key
            editInput.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    cancelBtn.click();
                }
            });
        } else {
            const editBtn = document.createElement('button');
            editBtn.textContent = '✏️';
            editBtn.className = 'edit-btn';
            editBtn.addEventListener('click', () => {
                editingTaskId = task.id;
                renderTasks();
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
        }
        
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
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
        try {
            tasks = JSON.parse(savedTasks);
        } catch (e) {
            console.error("Error parsing tasks from localStorage:", e);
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