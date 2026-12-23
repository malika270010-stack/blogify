import React from "react";
import { FaTwitter, FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FaRegPenToSquare } from "react-icons/fa6";

function Footer() {
  return (
    <footer className="bg-white text-gray-800">
      <div className="border-t px-4 py-8">
        <div className="flex flex-col gap-8 md:flex-row md:justify-between">
          <div>
            <h2 className="mb-3 flex items-center gap-2 font-bold text-indigo-600">
              <FaRegPenToSquare />
              Blogify
            </h2>

            <p className="max-w-64 text-sm text-gray-500">
              Create, read, and inspire. Discover amazing stories written by
              talented creators from around the world.
            </p>
          </div>

          <div>
            <h3 className="mb-3 font-bold">Quick Links</h3>

            <ul className="space-y-2 text-sm text-gray-500">
              <li>
                <a href="/">Home</a>
              </li>
              <li>
                <a href="/#posts">Posts</a>
              </li>
              <li>
                <a href="/login">Login</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 font-bold">Connect</h3>

            <div className="flex gap-4 text-gray-500">
              <a href="#">
                <FaTwitter />
              </a>

              <a href="#">
                <FaGithub />
              </a>

              <a href="#">
                <FaLinkedinIn />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t py-4 text-center text-sm text-gray-500">
          2025 Blogify. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
