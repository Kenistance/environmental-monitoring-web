import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { projects } from "../data/projects";

function ProjectSection() {
  return (
    <section className="py-20 bg-gray-100">

      <div className="max-w-7xl mx-auto px-6">

        {/* Title */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-green-900">
            Featured Projects
          </h2>

          <p className="mt-4 text-gray-600">
            Monitoring sustainable environmental initiatives.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid md:grid-cols-3 gap-8">

          {projects.slice(0, 3).map((project) => (
            <Link key={project.id} to={`/projects/${project.id}`}>
              
              <motion.div
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer"
              >

                {/* Image Placeholder */}
                <div className="h-56 bg-green-700"></div>

                {/* Content */}
                <div className="p-6">

                  <h3 className="text-2xl font-bold text-green-900">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-gray-600">
                    {project.description}
                  </p>

                  {/* Button */}
                  <div className="mt-6">
                    <span className="inline-block bg-green-900 text-white px-5 py-2 rounded-lg hover:bg-green-800 transition">
                      View Project
                    </span>
                  </div>

                </div>

              </motion.div>

            </Link>
          ))}

        </div>

      </div>
    </section>
  );
}

export default ProjectSection;