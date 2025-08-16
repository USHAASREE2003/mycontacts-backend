# 📇 Contacts Backend API

A Node.js + Express + MongoDB backend API for managing **contacts** and **users**.  
This project includes authentication, CRUD operations, and error handling.

---

## 🚀 Features
- User registration & login (JWT authentication)
- Create, read, update, delete (CRUD) contacts
- MongoDB database integration
- Centralized error handling middleware
- Environment variables for secure configuration



## 📂 Project Structure
mycontacts-backend/
│-- server.js # Entry point
│-- constants.js # Constants
│-- config/dbConnection.js # Database connection
│-- controllers/ # API logic
│ ├── contactController.js
│ └── userController.js
│-- models/ # Mongoose schemas
│ ├── contactModel.js
│ └── userModel.js
│-- middleware/erorHandler.js # Error handling
│-- .env # Environment variables
│-- .gitignore # Ignored files
│-- package.json # Dependencies & scripts


