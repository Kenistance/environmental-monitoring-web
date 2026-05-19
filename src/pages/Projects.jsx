import { Link } from "react-router-dom";

function Projects() {

  const projects = [
    {
      id: "wetland-restoration",
      title: "Wetland Restoration Monitoring",
      status: "Ongoing",
      description:
        "Monitoring ecological recovery and biodiversity improvement in restored wetland ecosystems.",
    },
    {
      id: "waste-management-audit",
      title: "Urban Waste Management Audit",
      status: "Completed",
      description:
        "Assessment of municipal waste handling systems and compliance with environmental regulations.",
    },
    {
      id: "climate-adaptation",
      title: "Climate Adaptation Program",
      status: "Ongoing",
      description:
        "Evaluating community resilience strategies against climate variability and extreme weather events.",
    },
    {
      id: "river-pollution",
      title: "River Pollution Assessment",
      status: "Completed",
      description:
        "Tracking water quality indicators and identifying pollution sources along major river systems.",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">

      {/* Title */}
      <h1 className="text-5xl font-bold text-green-900 mb-6">
        Projects
      </h1>

      {/* Intro */}
      <p className="text-lg text-gray-700 mb-12 leading-relaxed">
        Our projects focus on environmental monitoring, sustainability assessment,
        and policy-driven interventions aimed at improving ecological and community outcomes.
      </p>

      {/* Grid */}
      <div className="grid md:grid-cols-2 gap-8">

        {projects.map((project) => (
          
          <div
            key={project.id}
            className="bg-white rounded-2xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition"
          >

            {/* Status */}
            <div className="mb-4">
              <span
                className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  project.status === "Ongoing"
                    ? "bg-yellow-100 text-yellow-800"
                    : "bg-green-100 text-green-800"
                }`}
              >
                {project.status}
              </span>
            </div>

            {/* Title */}
            <h2 className="text-2xl font-bold text-green-900 mb-3">
              {project.title}
            </h2>

            {/* Description */}
            <p className="text-gray-700 leading-relaxed">
              {project.description}
            </p>

            {/* FIXED BUTTON → REAL LINK */}
            <Link to={`/projects/${project.id}`}>
              <button className="mt-5 bg-green-900 text-white px-5 py-2 rounded-lg hover:bg-green-800 transition">
                View Details
              </button>
            </Link>

          </div>
        ))}

      </div>
    </div>
  );
}

export default Projects;