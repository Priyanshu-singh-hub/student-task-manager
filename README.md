# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.














<!-- 🎓 Project Name: Student Task Manager

A React + Firebase Web Application to manage student tasks.

🌟 Project Overview

This project is a frontend web app that allows users to:

Enter student name

Add tasks

View tasks

Delete tasks

Store data in cloud database

The app is connected to Firebase Firestore, so data is stored online instead of only in the browser.

🧠 Purpose of the Project

To learn and demonstrate:

React frontend development

Component-based architecture

Cloud database integration

Real-time data storage

This is a beginner-to-intermediate full-stack style project.

🛠 Technologies Used
Technology	                 Role
HTML	                     Structure
CSS	                         Styling
JavaScript	                 Logic
React	                UI + State management
Firebase Firestore	    Cloud database
⚙️ Main Features
🧑 Student Input

User enters a student name.

📝 Add Task

User adds tasks related to the student.

📋 View Tasks

Tasks appear instantly in UI.

❌ Delete Task

Clicking ❌ removes task.

☁️ Cloud Storage

All tasks saved in Firebase Firestore, not localStorage.

🏗 Project Architecture
React App
   ↓
Components (Form, List)
   ↓
Firebase Firestore (Cloud Database)

🔄 How Data Flow Works

User adds task

React captures input using useState

Data sent to Firestore using addDoc()

Firestore saves document with unique ID

React fetches tasks using getDocs()

UI updates automatically

📂 Important Files
File	Purpose
App.jsx	Main app logic
StudentForm.jsx	Student input
TaskForm.jsx	Add task form
TaskList.jsx	Display tasks
firebase.js	Firebase connection
🚀 What You Learned

React Hooks (useState, useEffect)

CRUD operations with Firestore

Component communication

Cloud-based app development

🧩 Real-World Relevance

This is similar to apps like:

To-Do apps

Task management systems

Student management dashboards

Used in:

Schools

Productivity tools

Admin panels

🎯 Conclusion

This project shows you can:

✔ Build frontend with React
✔ Connect to cloud database
✔ Handle user input
✔ Perform real-time data operations

That’s industry-level skill 💪🔥 -->