import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import StatsSection from "../components/StatsSection";
import ProjectSection from "../components/ProjectSection";

// Image
import heroImage from "../assets/Environment.jpg";

function Home() {
  return (
    <div>

      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-green-950 to-green-700 text-white min-h-screen flex items-center">

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

          {/* LEFT SIDE TEXT */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <h1 className="text-6xl font-bold leading-tight">
              Environmental Monitoring & Governance
            </h1>

            <p className="mt-8 text-xl text-gray-200">
              Supporting sustainable development through environmental policy oversight,
              project monitoring, evaluation, and compliance management.
            </p>

            {/* ACTION BUTTONS */}
            <motion.div
              className="mt-10 flex gap-4"
              whileHover={{ scale: 1.02 }}
            >
              <Link
                to="/projects"
                className="bg-white text-green-900 px-6 py-3 rounded-xl font-semibold hover:bg-gray-200 transition"
              >
                Explore Projects
              </Link>

              <Link
                to="/about"
                className="border border-white px-6 py-3 rounded-xl hover:bg-white hover:text-green-900 transition"
              >
                Learn More
              </Link>
            </motion.div>

          </motion.div>

          {/* RIGHT SIDE IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="hidden md:block"
          >
            <img
              src={heroImage}
              alt="Environmental Monitoring"
              className="h-[500px] w-full object-cover rounded-3xl shadow-2xl"
            />
          </motion.div>

        </div>
      </section>

      {/* SECTIONS */}
      <StatsSection />
      <ProjectSection />

    </div>
  );
}

export default Home;