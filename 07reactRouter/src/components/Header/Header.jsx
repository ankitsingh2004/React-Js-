import React from "react";
import { Link, NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="shadow sticky z-50 top-0 bg-white">
      <nav className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">
        <Link to="/" className="flex items-center">
          <img
            src="https://alexharkness.com/wp-content/uploads/2020/06/logo-2.png"
            className="mr-3 h-10"
            alt="Logo"
          />
          <span className="text-2xl font-bold text-orange-700">EduMotivate</span>
        </Link>
        <ul className="flex gap-6 font-medium">
          <li>
            <NavLink to="/" className={({ isActive }) => isActive ? "text-orange-700" : "text-gray-700"}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={({ isActive }) => isActive ? "text-orange-700" : "text-gray-700"}>
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className={({ isActive }) => isActive ? "text-orange-700" : "text-gray-700"}>
              Contact
            </NavLink>
          </li>
          <li>
            <NavLink to="/github" className={({ isActive }) => isActive ? "text-orange-700" : "text-gray-700"}>
              Github
            </NavLink>
          </li>
        </ul>
        <div className="flex items-center gap-2">
          <Link to="#" className="text-gray-800 hover:bg-gray-50 font-medium rounded-lg px-4 py-2">Log in</Link>
          <Link to="#" className="bg-orange-700 text-white font-medium rounded-lg px-4 py-2 hover:bg-orange-800">Get started</Link>
        </div>
      </nav>
    </header>
  );
}
