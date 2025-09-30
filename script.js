
const generateId = () => Date.now().toString(36) + Math.random().toString(36).substr(2);

const getTasks = () => {
    const tasksJson = localStorage.getItem('studyGoals');
    return tasksJson ? JSON.parse(tasksJson) : [];
};


const saveTasks = (tasks) => {
    localStorage.setItem('studyGoals', JSON.stringify(tasks));
};


const renderTasks = () => {
    const taskList = document.getElementById('task-list');
    taskList.innerHTML = ''; 
    const tasks = getTasks();

    tasks.forEach(task => {
        const listItem = document.createElement('li');
        listItem.className = `task-item priority-${task.priority} ${task.completed ? 'completed' : ''}`;
        

        const dueDate = new Date(task.dueDate);
        const today = new Date();
        today.setHours(0, 0, 0, 0); 
        const timeDiff = dueDate.getTime() - today.getTime();
        const daysRemaining = Math.ceil(timeDiff / (1000 * 3600 * 24));
        const daysText = daysRemaining < 0 ? 'Overdue!' : (daysRemaining === 0 ? 'Due Today!' : `${daysRemaining} days left`);

        listItem.innerHTML = `
            <div class="task-details">
                <div class="task-name">${task.name}</div>
                <div class="task-meta">
                    Due: ${task.dueDate} | Priority: ${task.priority} | <span style="font-weight: bold;">${daysText}</span>
                </div>
            </div>
            <div class="task-actions">
                <button class="complete-btn" onclick="toggleTaskCompletion('${task.id}')" title="${task.completed ? 'Mark as Incomplete' : 'Mark as Complete'}">
                    ${task.completed ? '✅' : '☑️'}
                </button>
                <button class="delete-btn" onclick="deleteTask('${task.id}')" title="Delete Task">
                    🗑️
                </button>
            </div>
        `;
        taskList.appendChild(listItem);
    });
};

window.addTask = () => {
    const nameInput = document.getElementById('task-name');
    const dateInput = document.getElementById('due-date');
    const prioritySelect = document.getElementById('priority');

    const name = nameInput.value.trim();
    const dueDate = dateInput.value;
    const priority = prioritySelect.value;

    if (name === '' || dueDate === '') {
        alert('Please enter both a task name and a due date.');
        return;
    }

    const newTask = {
        id: generateId(),
        name,
        dueDate,
        priority,
        completed: false
    };

    const tasks = getTasks();
    tasks.push(newTask);
    saveTasks(tasks);

    nameInput.value = '';
    dateInput.value = '';
    prioritySelect.value = 'Medium';
    renderTasks();
};


window.toggleTaskCompletion = (id) => {
    const tasks = getTasks();
    const taskIndex = tasks.findIndex(t => t.id === id);
    
    if (taskIndex !== -1) {
        tasks[taskIndex].completed = !tasks[taskIndex].completed;
        saveTasks(tasks);
        renderTasks();
    }
};

window.deleteTask = (id) => {
    if (confirm('Are you sure you want to delete this goal?')) {
        let tasks = getTasks();
        tasks = tasks.filter(t => t.id !== id);
        saveTasks(tasks);
        renderTasks();
    }
};

document.addEventListener('DOMContentLoaded', renderTasks);