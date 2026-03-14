import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import TaskTable from "../components/TaskTable";
import CreateTaskModal from "../components/CreateTaskModal";
import { Link } from "react-router-dom";
import EditTaskModal from "../components/EditTaskModal";

export default function TasksPage() {
  const { projectId } = useParams();

  const [tasks, setTasks] = useState([]);
  const [project, setProject] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [statusFilter, setStatusFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [sort, setSort] = useState("");
  const [editTask, setEditTask] = useState(null);

  const fetchProject = async () => {
    const res = await API.get(`/projects/${projectId}`);
    setProject(res.data);
  };

  const fetchTasks = async () => {
    let url = `/projects/${projectId}/tasks`;

    const params = [];

    if (statusFilter) params.push(`status=${statusFilter}`);
    if (priorityFilter) params.push(`priority=${priorityFilter}`);
    if (sort) params.push(`sort=${sort}`);

    if (params.length > 0) {
      url += `?${params.join("&")}`;
    }

    const res = await API.get(url);
    setTasks(res.data);
  };

  useEffect(() => {
    fetchProject();
    fetchTasks();
  }, [statusFilter, priorityFilter, sort]);

  return (
    <div className="max-w-5xl mx-auto">
      <Link to="/" className="text-blue-600 mb-4 inline-block">
        ← Back to Projects
      </Link>

      <h1 className="text-3xl font-bold mb-2">{project?.name}</h1>

      <p className="text-gray-600 mb-6">{project?.description}</p>

      <div className="flex justify-between mb-4">
        <div className="flex gap-3">
          <select
            className="border p-2"
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All Status</option>
            <option value="todo">Todo</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
          </select>

          <select
            className="border p-2"
            onChange={(e) => setPriorityFilter(e.target.value)}
          >
            <option value="">All Priority</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>

          <select
            className="border p-2"
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="">Sort</option>
            <option value="asc">Due Date ↑</option>
            <option value="desc">Due Date ↓</option>
          </select>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add Task
        </button>
      </div>

      {tasks.length === 0 ? (
        <div className="bg-white p-6 text-center rounded shadow">
          No tasks yet. Add a task to see it here.
        </div>
      ) : (
        <TaskTable
          tasks={tasks}
          refresh={fetchTasks}
          openEdit={(task) => setEditTask(task)}
        />
      )}

{editTask && (
  <EditTaskModal
    task={editTask}
    close={() => setEditTask(null)}
    refresh={fetchTasks}
  />
)}
      {showModal && (
        <CreateTaskModal
          projectId={projectId}
          close={() => setShowModal(false)}
          refresh={fetchTasks}
        />
      )}
    </div>
  );
}
