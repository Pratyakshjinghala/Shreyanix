import { NavLink, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAdminAuth } from "../context/AdminAuthContext";

const Sidebar = ({ onClose }) => {
  const navigate = useNavigate();
  const { logout } = useAdminAuth();

  const menu = [
    { name: "Dashboard", path: "/admin" },
    { name: "Projects", path: "/admin/projects" },
    { name: "Blogs", path: "/admin/blogs" },
    { name: "Careers", path: "/admin/careers" },
    { name: "Enquiries", path: "/admin/enquiries" },
  ];

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  return (
    <div className="h-full w-64 bg-[#0A1931] flex flex-col justify-between border-r border-[#1E3A5F]">
      {/* TOP MENU */}
      <div className="p-4 space-y-2">
        {menu.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            end={item.path === "/admin"}
            onClick={onClose} // 👈 mobile me click ke baad close
          >
            {({ isActive }) => (
              <motion.div
                whileHover={{ x: 6 }}
                transition={{ type: "spring", stiffness: 300 }}
                className={`px-4 py-3 rounded-lg cursor-pointer text-sm font-medium
                ${
                  isActive
                    ? "bg-gradient-to-r from-[#FF8F00] to-[#E53935] text-white"
                    : "text-gray-300 hover:bg-[#102542]"
                }`}
              >
                {item.name}
              </motion.div>
            )}
          </NavLink>
        ))}
      </div>

      {/* LOGOUT */}
      <div className="p-4">
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleLogout}
          className="w-full px-4 py-3 rounded-lg text-sm font-medium
          bg-[#121212] text-red-400 hover:bg-red-500 hover:text-white transition"
        >
          Logout
        </motion.button>
      </div>
    </div>
  );
};

export default Sidebar;
