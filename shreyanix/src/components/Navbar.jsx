import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import logo from "../assets/logo.png";

const navItems = [
  { label: "HOME", path: "/" },
  { label: "ABOUT", path: "/about" },
  { label: "SERVICES", path: "/services" },
  { label: "PROJECTS", path: "/projects" },
  { label: "BLOGS", path: "/blogs" },
  { label: "CAREER", path: "/career" },
  { label: "CONTACT US", path: "/contact" },
];

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  /* ---------- SCROLL ---------- */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavigate = (item) => {
    navigate(item.path);
    setOpen(false);
  };

  // 🔥 URL-based active check (CORE FIX)
  const isItemActive = (item) => {
    if (item.path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(item.path);
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300
      ${scrolled ? "bg-white shadow-md" : "bg-black/30"}`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-18 flex items-center justify-between">

          {/* LOGO */}
          <div
            className="cursor-pointer"
            onClick={() => handleNavigate({ path: "/" })}
          >
            <img
              src={logo}
              alt="shreyanixlogo"
              className="h-40"
            />
          </div>

          {/* ================= DESKTOP MENU ================= */}
          <ul
            className={`hidden lg:flex items-center gap-8 text-[17px] tracking-widest
            ${scrolled ? "text-black" : "text-white"}`}
          >
            {navItems.map((item) => {
              const active = isItemActive(item);

              return (
                <li key={item.label} className="relative group">
                  <button onClick={() => handleNavigate(item)}>
                    {item.label}
                  </button>

                  {/* UNDERLINE */}
                  <span
                    className={`absolute left-0 -bottom-1 h-[2.5px] transition-all duration-300
                    ${scrolled ? "bg-orange-400" : "bg-white"}
                    ${active ? "w-full" : "w-0 group-hover:w-full"}`}
                  />
                </li>
              );
            })}
          </ul>

          {/* ================= HAMBURGER ================= */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden w-8 h-8 relative flex items-center justify-center"
          >
            <span
              className={`absolute h-[2px] w-6 transition-all
              ${open ? "rotate-45" : "-translate-y-2"}
              ${scrolled ? "bg-black" : "bg-white"}`}
            />
            <span
              className={`absolute h-[2px] w-6 transition-all
              ${open ? "opacity-0" : ""}
              ${scrolled ? "bg-black" : "bg-white"}`}
            />
            <span
              className={`absolute h-[2px] w-6 transition-all
              ${open ? "-rotate-45" : "translate-y-2"}
              ${scrolled ? "bg-black" : "bg-white"}`}
            />
          </button>
        </div>
      </div>

      {/* ================= MOBILE MENU ================= */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500
        ${open ? "max-h-[700px]" : "max-h-0"}`}
      >
        <div className="bg-white text-black">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => handleNavigate(item)}
              className="block w-full text-left px-6 py-4 border-b"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
