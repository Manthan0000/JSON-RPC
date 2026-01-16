# JSON-RPC User Management Application

A JSON-RPC based application for managing users with a Node.js/Express backend and HTML/JavaScript frontend.

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (running on localhost:27017)

## Setup Instructions

### 1. Install Backend Dependencies

Navigate to the backend directory and install dependencies:

```bash
cd backend
npm install
```

### 2. Start MongoDB

Make sure MongoDB is running on your system. The application connects to:
- Host: `localhost:27017`
- Database: `manthan`

If you haven't installed MongoDB, download and install it from [mongodb.com](https://www.mongodb.com/try/download/community)

### 3. Start the Backend Server

From the `backend` directory:

```bash
node index.js
```

Or if you want auto-restart on file changes:

```bash
npx nodemon index.js
```

The server will start on `http://localhost:3000`

### 4. Serve the Frontend

You need to serve the frontend files. You have a few options:

**Option A: Using Python's HTTP Server** (if you have Python installed):
```bash
cd frontend
python -m http.server 8000
```

**Option B: Using Node.js http-server** (install globally first):
```bash
npm install -g http-server
cd frontend
http-server -p 8000
```

**Option C: Using PHP's built-in server**:
```bash
cd frontend
php -S localhost:8000
```

Then open your browser and navigate to:
- `http://localhost:8000/index.html`

## Available JSON-RPC Methods

The backend exposes the following methods via the `/jsonrpc` endpoint:

- `addUser` - Add a new user (params: username, email, password)
- `getUsers` - Get all users
- `deleteUser` - Delete a user by username (params: username)
- `updateUser` - Update a user (params: username, email, password)

## Project Structure

```
jsonrpc1/
├── backend/
│   ├── index.js          # Express server with JSON-RPC endpoint
│   ├── models/
│   │   └── User.js       # Mongoose User model
│   └── package.json      # Backend dependencies
├── frontend/
│   ├── index.html        # User registration form
│   └── server.js         # Client-side JavaScript
└── package.json          # Root package.json
```

## Troubleshooting

- **MongoDB connection error**: Make sure MongoDB is running and accessible on `localhost:27017`
- **CORS errors**: The backend has CORS enabled, so this should work, but if you see errors, check the backend is running
- **Port already in use**: If port 3000 is busy, change it in `backend/index.js`
