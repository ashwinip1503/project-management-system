import { useState } from "react";
import API from "../services/api";

export default function CreateTaskModal({ projectId, close, refresh }) {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("todo");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");

const submit = async () => {

  await API.post(`/projects/${projectId}/tasks`, {
    title,
    description,
    status,
    priority,
    due_date: dueDate
  });

  alert("Task created successfully");

  refresh();
  close();
};
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">

      <div className="bg-white p-6 rounded w-96">

        <h2 className="text-xl font-bold mb-4">
          Add Task
        </h2>

        <input
          className="border p-2 w-full mb-3"
          placeholder="Title"
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="border p-2 w-full mb-3"
          placeholder="Description"
          onChange={(e) => setDescription(e.target.value)}
        />

        <select
          className="border p-2 w-full mb-3"
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="todo">Todo</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>

        <select
          className="border p-2 w-full mb-3"
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <input
          type="date"
          className="border p-2 w-full mb-3"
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
            onClick={submit}
            className="bg-blue-600 text-white px-3 py-1 rounded"
          >
            Create
          </button>

        </div>

      </div>

    </div>
  );
}