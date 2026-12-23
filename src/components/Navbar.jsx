import React from "react";
import { FaRegPenToSquare } from "react-icons/fa6";
function Navbar() {
  return (
    <nav className="bg-white-300 w-full px-10 py-6">
      <div className="w-full flex justify-between items-center">
        <a href="/" className="text-4xl font-bold text-[#8524E5] flex gap-5">
          <FaRegPenToSquare />
          Blogify
        </a>

        <div className="flex gap-10 text-2xl">
          <a href="/">Home</a>
          <a href="/about">Posts</a>
          <a href="/contact">Login</a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
