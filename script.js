class TaskManager {
    constructor() {
        this.tasks = [];
        this.taskIdCounter = 1;
        this.draggedElement = null;
        this.init();
        this.loadSampleTasks();
    }

    init() {
        // Event listeners para o modal
        const addBtn = document.getElementById('addTaskBtn');
        const modal = document.getElementById('taskModal');
        const closeBtn = document.querySelector('.close');
        const taskForm = document.getElementById('taskForm');

        addBtn.addEventListener('click', () => this.openModal());
        closeBtn.addEventListener('click', () => this.closeModal());
        window.addEventListener('click', (e) => {
            if (e.target === modal) this.closeModal();
        });
        taskForm.addEventListener('submit', (e) => this.handleFormSubmit(e));

        // Event listeners para drag and drop
        this.setupDragAndDrop();
    }

    openModal() {
        document.getElementById('taskModal').style.display = 'block';
        document.getElementById('taskTitle').focus();
    }

    closeModal() {
        document.getElementById('taskModal').style.display = 'none';
        document.getElementById('taskForm').reset();
    }

    handleFormSubmit(e) {
        e.preventDefault();
        
        const title = document.getElementById('taskTitle').value.trim();
        const description = document.getElementById('taskDescription').value.trim();
        const priority = document.getElementById('taskPriority').value;
        const dueDate = document.getElementById('taskDueDate').value;

        if (title && dueDate) {
            this.createTask(title, description, priority, 'pendente', dueDate);
            this.closeModal();
        }
    }

    createTask(title, description = '', priority = 'media', status = 'pendente', dueDate = null) {
        const task = {
            id: this.taskIdCounter++,
            title,
            description,
            priority,
            status,
            dueDate,
            createdAt: new Date().toLocaleDateString('pt-BR')
        };

        this.tasks.push(task);
        this.renderTask(task);
        this.updateTaskCounts();
        
        // Salvar no localStorage
        this.saveTasks();
    }

    renderTask(task) {
        const taskElement = document.createElement('div');
        taskElement.className = `task priority-${task.priority}`;
        taskElement.draggable = true;
        taskElement.dataset.taskId = task.id;
        
        taskElement.innerHTML = `
            <div class="task-title">${task.title}</div>
            ${task.description ? `<div class="task-description">${task.description}</div>` : ''}
            <div class="task-dates">
                ${task.dueDate ? `<div class="task-due-date ${this.getDueDateClass(task.dueDate)}">📅 ${this.formatDate(task.dueDate)}</div>` : ''}
                <div class="task-created">Criado: ${task.createdAt}</div>
            </div>
            <div class="task-meta">
                <span class="task-priority priority-${task.priority}">${this.getPriorityText(task.priority)}</span>
                <button class="delete-btn" onclick="taskManager.deleteTask(${task.id})">🗑️</button>
            </div>
        `;

        // Adicionar event listeners para drag
        taskElement.addEventListener('dragstart', (e) => this.handleDragStart(e));
        taskElement.addEventListener('dragend', (e) => this.handleDragEnd(e));

        // Adicionar à coluna apropriada
        const container = document.querySelector(`[data-status="${task.status}"]`);
        container.appendChild(taskElement);
    }

    getPriorityText(priority) {
        const priorities = {
            'alta': 'Alta',
            'media': 'Média',
            'baixa': 'Baixa'
        };
        return priorities[priority] || 'Média';
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('pt-BR');
    }

    getDueDateClass(dueDateString) {
        const today = new Date();
        const dueDate = new Date(dueDateString);
        const diffTime = dueDate - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays < 0) {
            return 'overdue'; // Atrasado
        } else if (diffDays <= 2) {
            return 'urgent'; // Urgente (2 dias ou menos)
        } else if (diffDays <= 7) {
            return 'soon'; // Em breve (até 7 dias)
        } else {
            return 'normal'; // Normal
        }
    }

    setupDragAndDrop() {
        const containers = document.querySelectorAll('.tasks-container');
        
        containers.forEach(container => {
            container.addEventListener('dragover', (e) => this.handleDragOver(e));
            container.addEventListener('drop', (e) => this.handleDrop(e));
            container.addEventListener('dragenter', (e) => this.handleDragEnter(e));
            container.addEventListener('dragleave', (e) => this.handleDragLeave(e));
        });
    }

    handleDragStart(e) {
        this.draggedElement = e.target;
        e.target.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/html', e.target.outerHTML);
    }

    handleDragEnd(e) {
        e.target.classList.remove('dragging');
        this.draggedElement = null;
    }

    handleDragOver(e) {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
    }

    handleDragEnter(e) {
        e.preventDefault();
        if (e.target.classList.contains('tasks-container')) {
            e.target.classList.add('drag-over');
        }
    }

    handleDragLeave(e) {
        if (e.target.classList.contains('tasks-container')) {
            e.target.classList.remove('drag-over');
        }
    }

    handleDrop(e) {
        e.preventDefault();
        
        if (e.target.classList.contains('tasks-container')) {
            e.target.classList.remove('drag-over');
            
            const newStatus = e.target.dataset.status;
            const taskId = parseInt(this.draggedElement.dataset.taskId);
            
            // Atualizar o status da tarefa
            const task = this.tasks.find(t => t.id === taskId);
            if (task && task.status !== newStatus) {
                task.status = newStatus;
                
                // Mover o elemento para a nova coluna
                e.target.appendChild(this.draggedElement);
                
                // Atualizar contadores
                this.updateTaskCounts();
                
                // Salvar alterações
                this.saveTasks();
                
                // Animação de sucesso
                this.showSuccessAnimation(this.draggedElement);
            }
        }
    }

    showSuccessAnimation(element) {
        element.style.transform = 'scale(1.05)';
        element.style.transition = 'transform 0.2s ease';
        
        setTimeout(() => {
            element.style.transform = 'scale(1)';
            setTimeout(() => {
                element.style.transition = '';
            }, 200);
        }, 200);
    }

    deleteTask(taskId) {
        if (confirm('Tem certeza que deseja excluir esta atividade?')) {
            // Remover da array
            this.tasks = this.tasks.filter(task => task.id !== taskId);
            
            // Remover do DOM
            const taskElement = document.querySelector(`[data-task-id="${taskId}"]`);
            if (taskElement) {
                taskElement.style.animation = 'fadeOut 0.3s ease';
                setTimeout(() => {
                    taskElement.remove();
                    this.updateTaskCounts();
                }, 300);
            }
            
            // Salvar alterações
            this.saveTasks();
        }
    }

    updateTaskCounts() {
        const statuses = ['pendente', 'executando', 'concluido'];
        
        statuses.forEach(status => {
            const count = this.tasks.filter(task => task.status === status).length;
            const countElement = document.querySelector(`#${status} .task-count`);
            if (countElement) {
                countElement.textContent = count;
            }
        });
    }

    saveTasks() {
        localStorage.setItem('kanban-tasks', JSON.stringify(this.tasks));
    }

    loadTasks() {
        const savedTasks = localStorage.getItem('kanban-tasks');
        if (savedTasks) {
            this.tasks = JSON.parse(savedTasks);
            this.taskIdCounter = Math.max(...this.tasks.map(t => t.id), 0) + 1;
            
            // Renderizar todas as tarefas
            this.tasks.forEach(task => this.renderTask(task));
            this.updateTaskCounts();
        }
    }

    loadSampleTasks() {
        // Verificar se já existem tarefas salvas
        const savedTasks = localStorage.getItem('kanban-tasks');
        if (!savedTasks) {
            // Criar algumas tarefas de exemplo
            const today = new Date();
            const sampleTasks = [
                {
                    title: 'Revisar documentação do projeto',
                    description: 'Verificar se toda a documentação está atualizada e completa',
                    priority: 'media',
                    status: 'pendente',
                    dueDate: new Date(today.getTime() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] // 5 dias
                },
                {
                    title: 'Implementar autenticação',
                    description: 'Desenvolver sistema de login e registro de usuários',
                    priority: 'alta',
                    status: 'executando',
                    dueDate: new Date(today.getTime() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] // 2 dias (urgente)
                },
                {
                    title: 'Configurar banco de dados',
                    description: 'Configurar e otimizar o banco de dados para produção',
                    priority: 'alta',
                    status: 'pendente',
                    dueDate: new Date(today.getTime() + 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] // 1 dia (urgente)
                },
                {
                    title: 'Criar testes unitários',
                    description: 'Desenvolver testes para as principais funcionalidades',
                    priority: 'media',
                    status: 'pendente',
                    dueDate: new Date(today.getTime() + 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] // 10 dias
                },
                {
                    title: 'Design da interface',
                    description: 'Finalizar o design responsivo da aplicação',
                    priority: 'baixa',
                    status: 'concluido',
                    dueDate: new Date(today.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] // 1 dia atrás (concluído)
                }
            ];

            sampleTasks.forEach(taskData => {
                this.createTask(
                    taskData.title,
                    taskData.description,
                    taskData.priority,
                    taskData.status,
                    taskData.dueDate
                );
            });
        } else {
            this.loadTasks();
        }
    }

    // Método para limpar todas as tarefas (útil para desenvolvimento)
    clearAllTasks() {
        if (confirm('Tem certeza que deseja limpar todas as atividades?')) {
            this.tasks = [];
            document.querySelectorAll('.task').forEach(task => task.remove());
            this.updateTaskCounts();
            localStorage.removeItem('kanban-tasks');
        }
    }
}

// Adicionar animação de fadeOut ao CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from { opacity: 1; transform: scale(1); }
        to { opacity: 0; transform: scale(0.8); }
    }
`;
document.head.appendChild(style);

// Inicializar o gerenciador de tarefas quando a página carregar
let taskManager;
document.addEventListener('DOMContentLoaded', () => {
    taskManager = new TaskManager();
});

// Adicionar atalhos de teclado
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + N para nova tarefa
    if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
        e.preventDefault();
        taskManager.openModal();
    }
    
    // Escape para fechar modal
    if (e.key === 'Escape') {
        taskManager.closeModal();
    }
});
