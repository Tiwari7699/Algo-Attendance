import React from "react";
import { useNavigate } from "react-router-dom";
import { ScanFace, BarChart3, HelpCircle, LogOut } from "lucide-react";
import { Link } from "react-router-dom";

export default function Navbar({ userType = "Student", userName = "Nitish" }) {
  const navigate = useNavigate();

  return (
    <nav className="flex items-center justify-between px-8 py-3 bg-white shadow-md">
      {/* LEFT SIDE - Logo + App Name */}
      <div className="flex items-center space-x-3">
        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt="Logo"
          className="w-10 h-10"
        />
        <h1 className="text-xl font-bold text-green-700 tracking-wide">
          Algo Attendance
        </h1>
      </div>

      {/* CENTER - Navigation Buttons */}
      <div className="flex items-center space-x-8">
        <button
          onClick={() => navigate("/facescan")}
          className="flex items-center space-x-2 text-gray-700 hover:text-green-600 transition"
        >
          <ScanFace className="w-5 h-5" />
          <span>Scan</span>
        </button>

        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center space-x-2 text-gray-700 hover:text-green-600 transition"
        >
          <BarChart3 className="w-5 h-5" />
          <span>Dashboard</span>
        </button>

        <button
          onClick={() => navigate("/help")}
          className="flex items-center space-x-2 text-gray-700 hover:text-green-600 transition"
        >
          <HelpCircle className="w-5 h-5" />
          <span>Help</span>
        </button>
      </div>

      {/* RIGHT SIDE - User Info + Logout */}
      <div className="flex items-center space-x-3">
        <span className="text-gray-700 font-semibold">
          {userType}: {userName}
        </span>
        <button
          onClick={() => navigate("/")}
          className="flex items-center text-red-600 hover:text-red-700 transition"
        >
          <LogOut className="w-5 h-5 mr-1" />
          <span>Logout</span>
        </button>
      </div>
    </nav>
  );
}
