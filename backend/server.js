const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const projects = [
    {
        id: 1,
        name: "Website Redesign",
        status: "In Progress",
        priority: "High",
        deadline: "2024-02-15",
    },
    {
        id: 2,
        name: "Mobile App Development",
        status: "Planning",
        priority: "Medium",
        deadline: "2024-03-01",
    },
    {
        id: 3,
        name: "Database Migration",
        status: "Completed",
        priority: "Low",
        deadline: "2024-01-30",
    },
    {
        id: 4,
        name: "API Integration",
        status: "In Progress",
        priority: "High",
        deadline: "2024-02-28",
    },
];

const tasks = [
    {
        id: 1,
        projectId: 1,
        title: "Design Homepage",
        status: "In Progress",
        assignee: "John Doe",
        dueDate: "2024-02-10",
    },
    {
        id: 2,
        projectId: 1,
        title: "Create Wireframes",
        status: "Completed",
        assignee: "Jane Smith",
        dueDate: "2024-02-05",
    },
    {
        id: 3,
        projectId: 2,
        title: "Setup Development Environment",
        status: "Planning",
        assignee: "Mike Johnson",
        dueDate: "2024-02-20",
    },
    {
        id: 4,
        projectId: 3,
        title: "Backup Database",
        status: "Completed",
        assignee: "Sarah Wilson",
        dueDate: "2024-01-25",
    },
];

const teamMembers = [
    {
        id: 1,
        name: "John Doe",
        role: "Frontend Developer",
        email: "john@taskflow.com",
    },
    {
        id: 2,
        name: "Jane Smith",
        role: "UI/UX Designer",
        email: "jane@taskflow.com",
    },
    {
        id: 3,
        name: "Mike Johnson",
        role: "Backend Developer",
        email: "mike@taskflow.com",
    },
    {
        id: 4,
        name: "Sarah Wilson",
        role: "DevOps Engineer",
        email: "sarah@taskflow.com",
    },
];

function filterData(data, query) {
    if (!query || Object.keys(query).length === 0) {
        return data;
    }

    return data.filter((item) => {
        return Object.entries(query).every(([key, value]) => {
            if (item[key] === undefined) return false;

            if (typeof item[key] === "string") {
                return item[key].toLowerCase().includes(value.toLowerCase());
            } else if (typeof item[key] === "number") {
                return item[key] === parseInt(value);
            }
            return item[key] == value;
        });
    });
}

app.get("/api", (req, res) => {
    const response = {
        message: "Welcome to Taskflow API",
        version: "1.0.0",
        endpoints: {
            "/api": "API information",
            "/api/projects": "Get all projects",
            "/api/tasks": "Get all tasks",
            "/api/team": "Get all team members",
            "/api/projects/:id": "Get project by ID",
            "/api/tasks/:id": "Get task by ID",
            "/api/team/:id": "Get team member by ID",
        },
        query: req.query,
    };

    if (Object.keys(req.query).length > 0) {
        response.filteredData = {
            projects: filterData(projects, req.query),
            tasks: filterData(tasks, req.query),
            teamMembers: filterData(teamMembers, req.query),
        };
    }

    res.json(response);
});

app.get("/api/projects", (req, res) => {
    const filteredProjects = filterData(projects, req.query);
    res.json(filteredProjects);
});

app.get("/api/projects/:id", (req, res) => {
    const projectId = parseInt(req.params.id);
    const project = projects.find((p) => p.id === projectId);

    if (project) {
        res.json(project);
    } else {
        res.status(404).json({ error: "Project not found" });
    }
});

app.get("/api/tasks", (req, res) => {
    const filteredTasks = filterData(tasks, req.query);
    res.json(filteredTasks);
});

app.get("/api/tasks/:id", (req, res) => {
    const taskId = parseInt(req.params.id);
    const task = tasks.find((t) => t.id === taskId);

    if (task) {
        res.json(task);
    } else {
        res.status(404).json({ error: "Task not found" });
    }
});

app.get("/api/team", (req, res) => {
    const filteredTeam = filterData(teamMembers, req.query);
    res.json(filteredTeam);
});

app.get("/api/team/:id", (req, res) => {
    const memberId = parseInt(req.params.id);
    const member = teamMembers.find((m) => m.id === memberId);

    if (member) {
        res.json(member);
    } else {
        res.status(404).json({ error: "Team member not found" });
    }
});

app.use("*", (req, res) => {
    res.status(404).json({ error: "Endpoint not found" });
});

app.listen(PORT, () => {
    console.log(`Server started!`);
});
