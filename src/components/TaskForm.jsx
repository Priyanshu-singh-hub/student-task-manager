// import { useState } from "react";

// export default function TaskForm({ student, tasks, setTasks }) {
//     const [task, setTask] = useState("");

//     const addTask = () => {
//         if (!student || !task) return alert("Enter student and task");
//         setTasks([...tasks, { student, task, completed: false }]);
//         setTask("");
//     };

//     return (
//         <>
//             <input
//                 type="text"
//                 placeholder="Enter Task"
//                 value={task}
//                 onChange={(e) => setTask(e.target.value)}
//             />
//             <button onClick={addTask}>Add Task</button>
//         </>
//     );
// }



import { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";

export default function TaskForm({ student, tasks, setTasks }) {
    const [task, setTask] = useState("");

    const addTask = async () => {
        if (!student || !task) return alert("Enter student and task");

        const newTask = { student, task, completed: false };

        // Save to Firebase
        await addDoc(collection(db, "tasks"), newTask);

        // Update UI
        setTasks([...tasks, newTask]);
        setTask("");
    };

    return (
        <>
            <input
                type="text"
                placeholder="Enter Task"
                value={task}
                onChange={(e) => setTask(e.target.value)}
            />
            <button onClick={addTask}>Add Task</button>
        </>
    );
}
