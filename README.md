# Student Management REST API

A RESTful API developed using Node.js, Express.js and MySQL to manage student records through CRUD operations.

## Project Overview

The Student Management REST API provides backend functionality to register, retrieve, update and delete student information.

It uses MySQL for database storage and Express.js to handle API requests.

## Technologies Used

- Node.js
- Express.js
- MySQL
- MySQL2
- Postman
- Git & GitHub

## Features

- Register new students
- Retrieve all student records
- Retrieve an individual student by ID
- Update existing student information
- Delete student records
- Validate required fields
- Handle duplicate student IDs and email addresses
- Handle errors for records that do not exist
- MySQL database connectivity

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/students` | Register a student |
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students/:id` | Retrieve a student by ID |
| PUT | `/api/students/:id` | Update student details |
| DELETE | `/api/students/:id` | Delete a student |
| GET | `/test-db` | Test database connectivity |

## Database Structure

Database: `studify`

Table: `students`

| Field | Description |
|---|---|
| id | Auto-increment primary key |
| student_id | Unique student identifier |
| name | Student name |
| email | Student email |
| phone | Contact number |
| course | Course name |
| year | Academic year |
| created_at | Record creation timestamp |

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Krithika1031/Student-Management-REST-API.git
```

### 2. Navigate to the backend folder

```bash
cd Student-Management-REST-API/backend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Create the MySQL database

Create a database named `studify` and a `students` table using the structure described above.

### 5. Configure environment variables

Create a `.env` file inside the backend folder:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=studify
DB_PORT=3306
PORT=5000
```

Replace `your_mysql_password` with your local MySQL password.

### 6. Start the server

```bash
node server.js
```

The server runs at:

`http://localhost:5000`

## API Testing

All API endpoints were tested using Postman.

Testing included:
- Successful student registration
- Retrieving student records
- Updating student details
- Deleting student records
- Missing-field validation
- Duplicate-record handling
- Handling requests for non-existent students
- Database connectivity verification

## Developer

**Krithika K Bhat**

Developed as part of the Codomax Digital Solutions Internship – Week 3 Project.
