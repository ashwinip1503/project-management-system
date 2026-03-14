import { useState } from "react";
import API from "../services/api";

export default function CreateProjectModal({ close, refresh }) {

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const submit = async () => {

    await API.post("/projects", {
      name,
      description
    });

    refresh();
    close();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">

      <div className="bg-white p-6 rounded w-96">

        <h2 className="text-xl font-bold mb-4">
          Create Project
        </h2>

        <input
          className="border p-2 w-full mb-3"
          placeholder="Project name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <textarea
          className="border p-2 w-full mb-3"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <div className="flex justify-end gap-2">

          <button
            onClick={close}
            className="px-3 py-1 border"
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