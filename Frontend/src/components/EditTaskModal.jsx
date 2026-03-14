import { useState } from "react";
import API from "../services/api";

export default function EditTaskModal({ task, close, refresh }) {

  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [status, setStatus] = useState(task.status);
  const [priority, setPriority] = useState(task.priority);
  const [dueDate, setDueDate] = useState(task.due_date?.slice(0,10));

const updateTask = async () => {

  await API.put(`/tasks/${task._id}`, {
    title,
    description,
    status,
    priority,
    due_date: dueDate
  });

  alert("Task updated successfully");

  refresh();
  close();
};

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">

      <div className="bg-white p-6 rounded w-96">

        <h2 className="text-xl font-bold mb-4">
          Edit Task
        </h2>

        <input
          className="border p-2 w-full mb-3"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="border p-2 w-full mb-3"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <select
          className="border p-2 w-full mb-3"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="todo">Todo</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>

        <select
          className="border p-2 w-full mb-3"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <input
          type="date"
          className="border p-2 w-full mb-3"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <div className="flex justify-end gap-2">

          <button
            onClick={close}
            className="border px-3 py-1"
          >
            Cancel
          </button>

          <button
            onClick={updateTask}
            className="bg-blue-600 text-white px-3 py-1 rounded"
          >
            Update
          </button>

        </div>

      </div>

    </div>
  );
}