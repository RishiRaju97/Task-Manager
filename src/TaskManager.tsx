import { useState, type SubmitEvent } from "react";
import TaskItem from "./TaskItem";

type Task = {
  id: number;
  title: string;
  completed: boolean;
};
type Filter = "all" | "active" | "completed";

function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: "Clean desk", completed: false },
    { id: 2, title: "Wash car", completed: false },
  ]);
  const [newTask, setNewTask] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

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
  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") {
      return !task.completed;
    }
    if (filter === "completed") {
      return task.completed;
    }
    return true;
  });
  const activeTaskCount = tasks.filter((task) => !task.completed).length;

  return (
    <>
      <h1>Task Manager</h1>
      <p>
        {activeTaskCount} {activeTaskCount === 1 ? "task" : "tasks"} remaining
      </p>
      <div>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("active")}>Active</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
      </div>

      <ul>
        {filteredTasks.map((task) => (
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
