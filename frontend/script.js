// Simple Taskflow Frontend
class TaskflowApp {
    constructor() {
        this.apiUrl = 'http://localhost:3000';
        this.init();
    }

    init() {
        this.checkConnection();
        this.bindEvents();
        this.loadData();
    }

    // Check API connection
    async checkConnection() {
        const statusEl = document.getElementById('apiStatus');
        try {
            const response = await fetch(`${this.apiUrl}/api`);
            statusEl.textContent = 'Connected';
            statusEl.className = 'px-2 py-1 text-xs rounded bg-green-100 text-green-800';
        } catch (error) {
            statusEl.textContent = 'Disconnected';
            statusEl.className = 'px-2 py-1 text-xs rounded bg-red-100 text-red-800';
        }
    }

    // Bind event listeners
    bindEvents() {
        document.getElementById('applyFilters').onclick = () => this.loadData();
        document.getElementById('clearFilters').onclick = () => this.clearFilters();
    }

    // Clear all filters
    clearFilters() {
        document.getElementById('statusFilter').value = '';
        document.getElementById('priorityFilter').value = '';
        document.getElementById('assigneeFilter').value = '';
        document.getElementById('dataType').value = 'all';
        this.loadData();
    }

    // Load data from API
    async loadData() {
        const status = document.getElementById('statusFilter').value;
        const priority = document.getElementById('priorityFilter').value;
        const assignee = document.getElementById('assigneeFilter').value;
        const dataType = document.getElementById('dataType').value;

        // Build query string
        const params = new URLSearchParams();
        if (status) params.append('status', status);
        if (priority) params.append('priority', priority);
        if (assignee) params.append('assignee', assignee);

        try {
            let data;
            if (dataType === 'all') {
                const response = await fetch(`${this.apiUrl}/api?${params}`);
                const result = await response.json();
                data = result.filteredData || { projects: [], tasks: [], teamMembers: [] };
            } else {
                const response = await fetch(`${this.apiUrl}/api/${dataType}?${params}`);
                data = { [dataType]: await response.json() };
            }
            
            this.displayData(data, dataType);
        } catch (error) {
            document.getElementById('dataContent').innerHTML = '<p class="text-red-500">Error loading data</p>';
        }
    }

    // Display data in the UI
    displayData(data, dataType) {
        const container = document.getElementById('dataContent');
        container.innerHTML = '';

        if (dataType === 'all') {
            if (data.projects?.length) container.appendChild(this.createSection('Projects', data.projects, this.renderProject));
            if (data.tasks?.length) container.appendChild(this.createSection('Tasks', data.tasks, this.renderTask));
            if (data.teamMembers?.length) container.appendChild(this.createSection('Team', data.teamMembers, this.renderTeam));
        } else {
            const items = data[dataType] || [];
            container.appendChild(this.createSection(dataType.charAt(0).toUpperCase() + dataType.slice(1), items, this[`render${dataType.charAt(0).toUpperCase() + dataType.slice(1)}`]));
        }

        // Update count
        const count = Object.values(data).flat().length;
        document.getElementById('resultCount').textContent = count;
    }

    // Create section with title and items
    createSection(title, items, renderFn) {
        const section = document.createElement('div');
        section.className = 'mb-6';
        section.innerHTML = `
            <h3 class="text-lg font-semibold mb-3 pb-2 border-b">${title} (${items.length})</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                ${items.map(item => renderFn(item)).join('')}
            </div>
        `;
        return section;
    }

    // Render project item
    renderProject(project) {
        return `
            <div class="bg-white border rounded-lg p-4 shadow-sm">
                <div class="flex justify-between items-start mb-2">
                    <h4 class="font-semibold">${project.name}</h4>
                    <span class="px-2 py-1 text-xs rounded ${this.getPriorityClass(project.priority)}">${project.priority}</span>
                </div>
                <div class="text-sm text-gray-600">
                    <p>Status: <span class="${this.getStatusClass(project.status)}">${project.status}</span></p>
                    <p>Deadline: ${project.deadline}</p>
                </div>
            </div>
        `;
    }

    // Render task item
    renderTask(task) {
        return `
            <div class="bg-white border rounded-lg p-4 shadow-sm">
                <h4 class="font-semibold mb-2">${task.title}</h4>
                <div class="text-sm text-gray-600">
                    <p>Project: ${task.projectId}</p>
                    <p>Status: <span class="${this.getStatusClass(task.status)}">${task.status}</span></p>
                    <p>Assignee: ${task.assignee}</p>
                    <p>Due: ${task.dueDate}</p>
                </div>
            </div>
        `;
    }

    // Render team member item
    renderTeam(member) {
        return `
            <div class="bg-white border rounded-lg p-4 shadow-sm">
                <h4 class="font-semibold mb-2">${member.name}</h4>
                <div class="text-sm text-gray-600">
                    <p>${member.role}</p>
                    <p>${member.email}</p>
                </div>
            </div>
        `;
    }

    // Get priority styling class
    getPriorityClass(priority) {
        const classes = {
            'High': 'bg-red-100 text-red-800',
            'Medium': 'bg-yellow-100 text-yellow-800',
            'Low': 'bg-green-100 text-green-800'
        };
        return classes[priority] || 'bg-gray-100 text-gray-800';
    }

    // Get status styling class
    getStatusClass(status) {
        const classes = {
            'Completed': 'text-green-600',
            'In Progress': 'text-blue-600',
            'Planning': 'text-yellow-600'
        };
        return classes[status] || 'text-gray-600';
    }
}

// Start the app when page loads
document.addEventListener('DOMContentLoaded', () => {
    new TaskflowApp();
});
