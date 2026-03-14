import { Link } from "react-router-dom";
import API from "../services/api";

export default function ProjectTable({ projects, refresh }) {

  const deleteProject = async (id) => {

  const confirmDelete = window.confirm("Are you sure you want to delete this project?");

  if (!confirmDelete) return;

  await API.delete(`/projects/${id}`);

  alert("Project deleted successfully");

  refresh();
};

  return (
    <table className="w-full bg-white shadow rounded">

      <thead className="bg-gray-200">
        <tr>
          <th className="p-3 text-left">Name</th>
          <th className="p-3 text-left">Description</th>
          <th className="p-3">Actions</th>
        </tr>
      </thead>

      <tbody>
        {projects.map((project) => (
          <tr key={project._id} className="border-t">

            <td className="p-3 font-medium">
              {project.name}
            </td>

            <td className="p-3">
              {project.description}
            </td>

            <td className="p-3 flex gap-2 justify-center">

              <Link
                to={`/projects/${project._id}/tasks`}
                className="bg-green-500 text-white px-3 py-1 rounded"
              >
                View Tasks
              </Link>

              <button
                onClick={() => deleteProject(project._id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>

            </td>

          </tr>
        ))}
      </tbody>

    </table>
  );
}