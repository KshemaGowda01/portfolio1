import { useState } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { NavLink } from "react-router-dom";

const links = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Projects", path: "/projects" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact", path: "/contact" },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#131313]">
      <div className="max-w-7xl mx-auto px-6">

        {/* Desktop */}

        <nav className="hidden md:flex justify-center items-center h-24">

          <ul className="flex items-center gap-14">

            {links.map((link) => (
              <li key={link.name}>

                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    `text-[12px] tracking-wide font-medium transition duration-300 hover:text-[#D8FF2A] ${
                      isActive
                        ? "text-[#D8FF2A]"
                        : "text-white"
                    }`
                  }
                >
                  {link.name}
                </NavLink>

              </li>
            ))}

          </ul>

        </nav>

        {/* Mobile */}

        <div className="md:hidden flex justify-between items-center h-20">

          <h2 className="text-white text-xl font-bold">
            Portfolio
          </h2>

          <button
            onClick={() => setOpen(!open)}
            className="text-white text-3xl"
          >
            {open ? <HiX /> : <HiMenuAlt3 />}
          </button>

        </div>

        {/* Mobile Menu */}

        {open && (

          <div className="md:hidden bg-[#131313] pb-6">

            <ul className="flex flex-col gap-5">

              {links.map((link) => (

                <li key={link.name}>

                  <NavLink
                    to={link.path}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `block text-center py-2 transition ${
                        isActive
                          ? "text-[#D8FF2A]"
                          : "text-white"
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>

                </li>

              ))}

            </ul>

          </div>

        )}

      </div>
    </header>
  );
}

export default Navbar;