// import { useState, useEffect } from "react";
// import StudentForm from "./components/StudentForm";
// import TaskForm from "./components/TaskForm";
// import TaskList from "./components/TaskList";
// import "./App.css";

// function App() {
//   const [student, setStudent] = useState("");
//   const [tasks, setTasks] = useState([]);

//   // Load data from localStorage
//   useEffect(() => {
//     const savedTasks = JSON.parse(localStorage.getItem("tasks"));
//     if (savedTasks) setTasks(savedTasks);
//   }, []);

//   // Save to localStorage
//   useEffect(() => {
//     localStorage.setItem("tasks", JSON.stringify(tasks));
//   }, [tasks]);

//   return (
//     <div className="container">
//       <h2>🎓 Student Task Manager</h2>
//       <StudentForm setStudent={setStudent} />
//       <TaskForm student={student} tasks={tasks} setTasks={setTasks} />
//       <TaskList tasks={tasks} setTasks={setTasks} />
//     </div>
//   );
// }

// export default App;



import { useState, useEffect } from "react";
import { db } from "./firebase";
import { collection, getDocs } from "firebase/firestore";
import StudentForm from "./components/StudentForm";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import "./App.css";

function App() {
  const [student, setStudent] = useState("");
  const [tasks, setTasks] = useState([]);

  // Fetch tasks from Firebase
  useEffect(() => {
    const fetchTasks = async () => {
      const querySnapshot = await getDocs(collection(db, "tasks"));
      const tasksArray = querySnapshot.docs.map(doc => doc.data());
      setTasks(tasksArray);
    };

    fetchTasks();
  }, []);

  return (
    <div className="container">
      <h2>🎓 Student Task Manager</h2>
      <StudentForm setStudent={setStudent} />
      <TaskForm student={student} tasks={tasks} setTasks={setTasks} />
      <TaskList tasks={tasks} setTasks={setTasks} />
    </div>
  );
}

export default App;
