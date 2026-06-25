import React from "react";
import { Link, Outlet } from "react-router-dom";

const NavBar = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-[#2C3335] text-white shadow-lg">
        <ul className="flex justify-center gap-8 py-4">
          <li>
            <Link
              to="/allUsers"
              className="px-4 py-2 font-semibold rounded hover:bg-[#7E8E97] transition"
            >
              All Users
            </Link>
          </li>

          <li>
            <Link
              to="/addUser"
              className="px-4 py-2 font-semibold rounded hover:bg-[#7E8E97] transition"
            >
              Add User
            </Link>
          </li>
        </ul>
      </nav>

      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default NavBar;