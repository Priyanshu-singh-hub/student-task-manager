export default function TaskList({ tasks, setTasks }) {
    const toggleTask = (index) => {
        const updated = [...tasks];
        updated[index].completed = !updated[index].completed;
        setTasks(updated);
    };

    const deleteTask = (index) => {
        setTasks(tasks.filter((_, i) => i !== index));
    };

    return (
        <div>
            {tasks.map((t, i) => (
                <div key={i} className="task">
                    <span
                        className={t.completed ? "completed" : ""}
                        onClick={() => toggleTask(i)}
                    >
                        {t.student}: {t.task}
                    </span>
                    <button onClick={() => deleteTask(i)}>❌</button>
                </div>
            ))}
        </div>
    );
}
