import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-green-950 text-white py-10">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold">
            EnviroGov
          </h2>

          <p className="mt-4 text-gray-300">
            Environmental governance, sustainability,
            monitoring and evaluation solutions.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold">
            Quick Links
          </h3>

          <ul className="mt-4 space-y-2 text-gray-300">

            <li>
              <Link to="/about" className="hover:text-white transition">
                About
              </Link>
            </li>

            <li>
              <Link to="/projects" className="hover:text-white transition">
                Projects
              </Link>
            </li>

            <li>
              <Link to="/reports" className="hover:text-white transition">
                Reports
              </Link>
            </li>

            <li>
              <Link to="/contact" className="hover:text-white transition">
                Contact
              </Link>
            </li>

          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-semibold">
            Contact
          </h3>

          <p className="mt-4 text-gray-300">
            Nairobi, Kenya
          </p>

          <p className="text-gray-300">
            cleanerafrica.com
          </p>
        </div>

      </div>

      <div className="text-center mt-10 text-gray-400">
        © 2026 CleanEnvt. All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;