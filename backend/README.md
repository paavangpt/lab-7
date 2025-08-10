# Taskflow Project Management System API

A REST API built with Node.js and Express.js for a project management system.

## Features

- ✅ Built with Express.js framework
- ✅ CORS middleware for cross-origin support
- ✅ Query parameter filtering
- ✅ RESTful API endpoints
- ✅ Sample project management data

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)

### Installation
1. Navigate to the backend directory
2. Install dependencies
3. Start the server

### Running the Server
```bash
# Install dependencies
npm install

# Start the server
npm start

# Or run directly
node server.js
```

The server will start on port 3000 by default. You can change this by setting the `PORT` environment variable.

## API Endpoints

### Base URL
```
http://localhost:3000
```

### 1. API Information
- **GET** `/api` - Get API information and filtered data based on query parameters

### 2. Projects
- **GET** `/api/projects` - Get all projects
- **GET** `/api/projects/:id` - Get project by ID

### 3. Tasks
- **GET** `/api/tasks` - Get all tasks
- **GET** `/api/tasks/:id` - Get task by ID

### 4. Team Members
- **GET** `/api/team` - Get all team members
- **GET** `/api/team/:id` - Get team member by ID

## Query Parameters

All endpoints support query parameters for filtering data. Examples:

### Filter by Status
```
GET /api/projects?status=In Progress
GET /api/tasks?status=Completed
```

### Filter by Priority
```
GET /api/projects?priority=High
```

### Filter by Assignee
```
GET /api/tasks?assignee=John Doe
```

### Multiple Filters
```
GET /api?status=In Progress&priority=High
```

## Sample Data

The API includes sample data for:

- **Projects**: Website Redesign, Mobile App Development, Database Migration, API Integration
- **Tasks**: Design Homepage, Create Wireframes, Setup Development Environment, Backup Database
- **Team Members**: John Doe, Jane Smith, Mike Johnson, Sarah Wilson

## Example Usage

### Get all high-priority projects
```bash
curl "http://localhost:3000/api/projects?priority=High"
```

### Get tasks assigned to a specific person
```bash
curl "http://localhost:3000/api/tasks?assignee=John Doe"
```

### Get API information with filtered data
```bash
curl "http://localhost:3000/api?status=In Progress"
```

## CORS Support

The API includes CORS headers to support cross-origin requests:
- `Access-Control-Allow-Origin: *`
- `Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS`
- `Access-Control-Allow-Headers: Content-Type, Authorization`

## Error Handling

- **404**: Endpoint not found
- **200**: Successful response with data
- Proper error messages for missing resources

## Testing the API

You can test the API using:
- Web browser (for GET requests)
- cURL
- Postman
- Any HTTP client

## Project Structure

```
backend/
├── server.js          # Main server file
├── package.json       # Project configuration
└── README.md         # This file
```

## Technologies Used

- Node.js
- Express.js framework
- CORS middleware
- Built-in modules for data handling
