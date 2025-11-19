import React from "react";
import logo from "../assets/logo.png";
const Navbar = () => {
  return (
    <nav className="bg-orange-600 text-white py-3 shadow-md">
      <div className="container mx-auto flex justify-between items-center px-4">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <img
            src={logo}
            alt="Logo"
            className="w-10 h-10 rounded-full"
          />
          <h1 className="font-bold text-lg">EKITI MSME ICT HUB</h1>
        </div>

        {/* Nav Links */}
        <div className="hidden md:flex space-x-4">
          <button className="bg-yellow-400 text-black px-3 py-1 rounded-lg hover:bg-yellow-500">
            Home
          </button>
          <button className="bg-yellow-400 text-black px-3 py-1 rounded-lg hover:bg-yellow-500">
            Enroll
          </button>
          <button className="bg-yellow-400 text-black px-3 py-1 rounded-lg hover:bg-yellow-500">
            Mark Attendance
          </button>
          <button className="bg-yellow-400 text-black px-3 py-1 rounded-lg hover:bg-yellow-500">
            Admin
          </button>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <button className="bg-yellow-400 text-black px-3 py-1 rounded-lg">
            ☰
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
