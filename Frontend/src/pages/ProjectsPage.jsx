import { useEffect, useState } from "react";
import API from "../services/api";
import ProjectTable from "../components/ProjectTable";
import CreateProjectModal from "../components/CreateProjectModal";

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const fetchProjects = async () => {
    const res = await API.get("/projects");
    setProjects(res.data.projects || res.data);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return (
    <div className="max-w-5xl mx-auto">

      <div className="flex justify-between mb-6">
        <h1 className="text-3xl font-bold">Projects</h1>

        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Create Project
        </button>
      </div>

      <ProjectTable projects={projects} refresh={fetchProjects} />

      {showModal && (
        <CreateProjectModal
          close={() => setShowModal(false)}
          refresh={fetchProjects}
        />
      )}
    </div>
  );
}