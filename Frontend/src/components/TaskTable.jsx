import API from "../services/api";

export default function TaskTable({ tasks, refresh, openEdit }) {
  const deleteTask = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?",
    );

    if (!confirmDelete) return;

    await API.delete(`/tasks/${id}`);
    alert("Task deleted successfully");

    refresh();
  };
  return (
    <table className="w-full bg-white shadow rounded">
      <thead className="bg-gray-200">
        <tr>
          <th className="p-3">Title</th>
          <th className="p-3">Status</th>
          <th className="p-3">Priority</th>
          <th className="p-3">Due Date</th>
          <th className="p-3">Actions</th>
        </tr>
      </thead>

      <tbody>
        {tasks.map((task) => (
          <tr key={task._id} className="border-t">
            <td className="p-3">{task.title}</td>

            <td className="p-3 capitalize">{task.status}</td>

            <td className="p-3 capitalize">{task.priority}</td>

            <td className="p-3">
              {task.due_date
                ? new Date(task.due_date).toLocaleDateString()
                : "-"}
            </td>

            <td className="p-3 text-center flex gap-2 justify-center">
              <button
                onClick={() => openEdit(task)}
                className="bg-yellow-500 text-white px-3 py-1 rounded"
              >
                Edit
              </button>

              <button
                onClick={() => deleteTask(task._id)}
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
