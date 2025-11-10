# Library Management System API

A robust RESTful API for managing a library system, built with Node.js, Express, and MySQL.

## Features

- User Authentication and Authorization
- Book Management
- Borrowing System
- User Management
- Input Validation
- Secure API endpoints

## Tech Stack

- Node.js
- Express.js
- MySQL
- Sequelize ORM
- JWT Authentication
- Bcrypt for password hashing
- Joi for validation
- Nodemailer for email notifications
- Helmet for security headers
- CORS support

## Prerequisites

- Node.js (Latest LTS version)
- MySQL Server
- npm or yarn

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd lms-api
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the root directory with the following variables:

```env
PORT=3000
DB_HOST=localhost
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_NAME=lms_database
JWT_SECRET=your_jwt_secret
EMAIL_USER=your_email@example.com
EMAIL_PASSWORD=your_email_password
```

4. Set up the database:

- Create a MySQL database
- The application will automatically create the required tables on startup

## Project Structure

```
├── controllers/         # Route controllers
│   ├── authController.js
│   ├── bookController.js
│   ├── borrowController.js
│   └── userController.js
├── middleware/         # Express middlewares
│   ├── auth.js        # Authentication middleware
│   └── validation.js  # Request validation
├── models/            # Sequelize models
│   ├── Book.js
│   ├── BorrowedBook.js
│   ├── User.js
│   └── index.js
├── routes/            # API routes
│   └── api.js
├── utils/            # Utility functions
│   └── helpers.js
├── server.js         # Application entry point
└── package.json
```

## API Endpoints

### Authentication

- POST /api/auth/register - Register a new user
- POST /api/auth/login - User login

### Books

- GET /api/books - Get all books
- GET /api/books/:id - Get a specific book
- POST /api/books - Add a new book (Admin only)
- PUT /api/books/:id - Update a book (Admin only)
- DELETE /api/books/:id - Delete a book (Admin only)

### Borrowing

- POST /api/borrow - Borrow a book
- PUT /api/borrow/:id/return - Return a book
- GET /api/borrow/user - Get user's borrowed books
- GET /api/borrow/history - Get borrowing history

### Users

- GET /api/users - Get all users (Admin only)
- GET /api/users/:id - Get user details
- PUT /api/users/:id - Update user details
- DELETE /api/users/:id - Delete user (Admin only)

## Running the Application

```bash
npm start
```

The server will start on the configured port (default: 3000).

## Security Features

- JWT based authentication
- Password hashing using bcrypt
- Request validation using Joi
- Security headers using Helmet
- CORS protection
- Input sanitization

## Error Handling

The API includes comprehensive error handling for:

- Validation errors
- Authentication errors
- Database errors
- Not found errors
- Server errors
