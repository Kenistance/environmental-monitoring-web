import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo.jpeg";

function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(false);

  const closeMenu = () => setMobileMenu(false);

  return (
    <nav className="bg-green-900 text-white shadow-lg sticky top-0 z-50">

      {/* TOP BAR */}
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* LOGO */}
        <Link to="/" onClick={closeMenu} className="flex items-center gap-2">
          <img
            src={logo}
            alt="Logo"
            className="h-10 w-10 object-contain rounded"
          />
          <span className="text-xl font-bold">CleanEnvt</span>
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex gap-6 font-medium">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/monitoring">M&E</Link>
          <Link to="/reports">Reports</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* MOBILE BUTTON */}
        <button
          className="md:hidden"
          onClick={() => setMobileMenu(!mobileMenu)}
        >
          {mobileMenu ? <X size={30} /> : <Menu size={30} />}
        </button>

      </div>

      {/* MOBILE MENU */}
      {mobileMenu && (
        <div className="md:hidden bg-green-800 px-6 py-6 flex flex-col gap-5 text-lg">

          <Link to="/" onClick={closeMenu} className="py-2 border-b border-green-700">
            Home
          </Link>

          <Link to="/about" onClick={closeMenu} className="py-2 border-b border-green-700">
            About
          </Link>

          <Link to="/services" onClick={closeMenu} className="py-2 border-b border-green-700">
            Services
          </Link>

          <Link to="/projects" onClick={closeMenu} className="py-2 border-b border-green-700">
            Projects
          </Link>

          <Link to="/monitoring" onClick={closeMenu} className="py-2 border-b border-green-700">
            M&E
          </Link>

          <Link to="/reports" onClick={closeMenu} className="py-2 border-b border-green-700">
            Reports
          </Link>

          <Link to="/contact" onClick={closeMenu} className="py-2">
            Contact
          </Link>

        </div>
      )}

    </nav>
  );
}

export default Navbar;