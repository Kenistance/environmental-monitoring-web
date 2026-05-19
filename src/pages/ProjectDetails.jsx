import { useParams } from "react-router-dom";
import { projects } from "../data/projects";

function ProjectDetails() {
  const { id } = useParams();

  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="p-10 text-red-600">
        Project not found
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">

      <h1 className="text-5xl font-bold text-green-900 mb-4">
        {project.title}
      </h1>

      <span className="inline-block mb-6 px-4 py-1 rounded-full bg-green-100 text-green-800">
        {project.status}
      </span>

      <p className="text-lg text-gray-700 leading-relaxed">
        {project.description}
      </p>

    </div>
  );
}

export default ProjectDetails;