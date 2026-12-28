import { useState } from "react";

type Task = {
  id: number;
  title: string;
  completed: boolean;
};

function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: "Clean desk", completed: false },
    { id: 2, title: "Wash car", completed: false },
  ]);
  const [newTask, setNewTask] = useState("");

  return (
    <>
      <h1>Task Manager</h1>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            {task.title} - {task.completed ? "Complete" : "Incomplete"}
            <button
              onClick={() => {
                setTasks(
                  tasks.map((t) => {
                    if (t.id === task.id) {
                      return {
                        ...t,
                        completed: !t.completed,
                      };
                    }
                    return t;
                  }),
                );
              }}
            >
              Toggle
            </button>
            <button
              onClick={() => {
                setTasks(tasks.filter((tf) => tf.id !== task.id));
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
      <input
        value={newTask}
        onChange={(e) => {
          setNewTask(e.target.value);
        }}
        placeholder="Enter new task..."
      ></input>
      <button
        onClick={() => {
          if (newTask.trim() === "") {
            return;
          }

          setTasks([
            ...tasks,
            { id: tasks.length + 1, title: newTask, completed: false },
          ]);
          setNewTask("");
        }}
      >
        Add Task
      </button>
    </>
  );
}

export default TaskManager;
