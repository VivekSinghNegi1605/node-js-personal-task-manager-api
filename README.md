# Task Manager API

## Description

This is a Task Manager API built with Node.js, Sequelize, and MySQL. It allows users to register, log in, and manage tasks with features like creating, reading, updating, and deleting tasks. The API is protected by JWT-based authentication to ensure secure access.


## Setup Instructions

### 1. Clone the Repository

```bash
git clone https://gitlab.com/vivek_singh_negi/node-js-personal-task-manager-api.git
cd node-js-personal-task-manager-api
```

### 2. Install Dependencies
Run the following command to install all required dependencies:

```bash
npm install
```

### 3. Configure Environment Variables
Create a .env file in the root of the project and set the following environment variables:

```
PORT=8000
ORIGIN=http://localhost:3000
NODE_ENV=development
DB_USERNAME=root
DB_PASSWORD=yourpassword
DB_NAME=databaseName
DB_HOST=localhost
DB_PORT=5432
DB=postgres
JWT_SECRET_KEY=your_jwt_secret
JWT_EXPIRES_IN=90d
```

### 4. Set Up the Database

Run the migrations to create the necessary tables:
```bash
npx sequelize-cli db:migrate
```

## 5. Run the Server
Start the server with the following command:

```bash
node app.js
```


## API Documentation

### Authentication

#### Create new user

`POST /auth/register`
Request Body:
```json
{
  "username": "user",
  "email": "user@example.com",
  "password": "password"
}
```

Response:
```json
{
  "status": "success",
  "data": {
    "id": 1,
    "username": "user",
    "email": "user@example.com",
    "updatedAt": "YYYY-MM-DD",
    "createdAt": "YYYY-MM-DD"
  }
}
```

#### User login 

`POST /auth/login`
Request Body:
```json
{
  "email": "user@example.com",
  "password": "password"
}
```

Response:
```json
{
  "status": "success",
  "token": "jwt_token"
}
```


### Task

#### Create new task
`POST /tasks`
Request Body:
```json
{
  "title": "string",
  "description": "string",
  "priority": "low | medium | high",
  "dueDate": "YYYY-MM-DD",
  "status": "pending | completed"
}
```

Response:
```json
{
  "status": "success",
  "data": {
    "id": 1,
    "title": "string",
    "description": "string",
    "priority": "low | medium | high",
    "dueDate": "YYYY-MM-DD",
    "status": "pending | completed",
    "userId":1,
    "updatedAt": "YYYY-MM-DD",
    "createdAt": "YYYY-MM-DD"
  }
}
```

#### Get task
`GET /tasks`

Response:
```json
{
  "status": "success",
  "data": [
    {
      "id": 1,
      "title": "string",
      "description": "string",
      "priority": "low | medium | high",
      "dueDate": "YYYY-MM-DD",
      "status": "pending | completed",
      "userId":1,
      "updatedAt": "YYYY-MM-DD",
      "createdAt": "YYYY-MM-DD"
    },
    {
      "id": 2,
      "title": "string",
      "description": "string",
      "priority": "low | medium | high",
      "dueDate": "YYYY-MM-DD",
      "status": "pending | completed",
      "userId":1,
      "updatedAt": "YYYY-MM-DD",
      "createdAt": "YYYY-MM-DD"
    }
  ]
}
```

#### Get Single task
`GET /tasks/:id`

Response:
```json
{
  "status": "success",
  "data": {
    "id": 2,
    "title": "string",
    "description": "string",
    "priority": "low | medium | high",
    "dueDate": "YYYY-MM-DD",
    "status": "pending | completed",
    "userId":1,
    "updatedAt": "YYYY-MM-DD",
    "createdAt": "YYYY-MM-DD"
  }
  
}
```

#### Update task
`PUT /tasks/:id`
Request Body:
```json
{
  "title": "string",
  "description": "string",
  "priority": "low | medium | high",
  "dueDate": "YYYY-MM-DD",
  "status": "pending | completed"
}
```

Response:
```json
{
  "status": "success",
  "data": {
    "id": 2,
    "title": "string",
    "description": "string",
    "priority": "low | medium | high",
    "dueDate": "YYYY-MM-DD",
    "status": "pending | completed",
    "userId":1,
    "updatedAt": "YYYY-MM-DD",
    "createdAt": "YYYY-MM-DD"
  }
  
}
```
#### Delete task
`DELETE /tasks/:id`

Response:
```json
{
  "status": "success",
  "message": "Task deleted successfully"
}
```

