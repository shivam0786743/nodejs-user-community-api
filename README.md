# Node.js Backend Assignment

## Project Description

This is a Node.js backend application built with Express.js. The application provides RESTful API endpoints for managing users and communities. The project uses in-memory data storage (JavaScript arrays) and includes comprehensive testing with Jest.

## Features

- Express server running on port 4000
- User management endpoints (GET, POST)
- Community endpoints with member details
- DSA utility function for finding common members
- Comprehensive test coverage

## How to Run Server

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

The server will run on `http://localhost:4000`

## API Endpoints

### GET /
Returns server status message.

### GET /users
Returns all users.

### POST /users
Creates a new user. Requires `name` and `role` in request body.

Example:
```json
{
  "name": "John",
  "role": "Member"
}
```

### GET /communities/:id
Returns community details with full user information for all members.

## How to Run Tests

Run all tests:
```bash
npm test
```

The test suite includes:
- Unit tests for `findCommonMembers` utility function
- API integration tests using supertest

## Project Structure

```
/
├── index.js                 # Main server file
├── routes/
│   ├── users.js            # User routes
│   └── communities.js      # Community routes
├── utils/
│   └── findCommonMembers.js # DSA utility function
├── data/
│   └── mockData.js         # In-memory data storage
├── tests/
│   ├── findCommonMembers.test.js # Unit tests
│   └── api.test.js         # API integration tests
└── package.json
```

## Time Taken to Complete

Approximately 45 minutes

