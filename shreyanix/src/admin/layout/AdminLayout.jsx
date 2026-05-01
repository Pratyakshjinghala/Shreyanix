import { useState } from "react";
import Sidebar from "../components/Sidebar";

const AdminLayout = ({ children }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white">
      {/* ================= MOBILE TOP BAR ================= */}
      <div className="md:hidden flex items-center justify-between px-4 py-3
        border-b border-[#1E3A5F] bg-[#0A1931]">
        <button
          onClick={() => setOpen(true)}
          className="text-xl"
        >
          ☰
        </button>
        <span className="font-semibold">Admin Panel</span>
      </div>

      <div className="flex">
        {/* ================= DESKTOP SIDEBAR ================= */}
        <div className="hidden md:block">
          <Sidebar />
        </div>

        {/* ================= MAIN CONTENT ================= */}
        <main className="flex-1 min-h-screen p-4 md:p-6">
          {children}
        </main>
      </div>

      {/* ================= MOBILE SIDEBAR (OVERLAY) ================= */}
      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* BACKDROP */}
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setOpen(false)}
          />

          {/* SIDEBAR */}
          <div className="absolute left-0 top-0 h-full">
            <Sidebar onClose={() => setOpen(false)} />
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminLayout;
