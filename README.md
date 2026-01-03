 Library Book Management System

Objective:
To design and implement a Library Book Management System using MongoDB that supports CRUD operations, conditions, and error handling.

Technologies Used:
- Node.js
- MongoDB
- Mongoose

Database Design:
Database Name: libraryDB
Collection Name: books

Schema Fields:
- title (String)
- author (String)
- category (String)
- publishedYear (Number)
- availableCopies (Number)

CRUD Operations:
Create:
- Inserted minimum 7 books

Read:
- Retrieve all books
- Retrieve books by category
- Retrieve books published after 2015

Update:
- Increase or decrease availableCopies
- Change book category
- Negative stock prevention

Delete:
- Book deleted only when availableCopies = 0

Error Handling:
- Book not found
- Invalid update attempts
- Negative stock prevention

How to Run:
1. Install dependencies using npm install
2. Ensure MongoDB is running
3. Run the application using node app.js

GitHub Repository:
(Add your repository link here)
