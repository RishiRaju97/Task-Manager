import { useState, type SubmitEvent } from "react";
import TaskItem from "./TaskItem";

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

  const handleToggle = (id: number) => {
    setTasks(
      tasks.map((task) => {
        if (task.id === id) {
          return {
            ...task,
            completed: !task.completed,
          };
        }

        return task;
      }),
    );
  };

  const handleDelete = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const handleAddTask = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (newTask.trim() === "") {
      return;
    }

    setTasks([
      ...tasks,
      {
        id: Math.max(...tasks.map((task) => task.id)) + 1,
        title: newTask,
        completed: false,
      },
    ]);

    setNewTask("");
  };

  return (
    <>
      <h1>Task Manager</h1>

      <ul>
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        ))}
      </ul>

      <form onSubmit={handleAddTask}>
        <input
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Enter new task..."
        />

        <button type="submit">Add Task</button>
      </form>
    </>
  );
}

export default TaskManager;
