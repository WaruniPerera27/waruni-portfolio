import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative bg-gray-950 text-gray-300 overflow-hidden">
      
      {/* Background Lines */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <svg
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          fill="none"
          viewBox="0 0 1200 600"
        >
          <path
            d="M0 600 L1200 0"
            stroke="#ffffff"
            strokeWidth="1"
          />
          <path
            d="M0 500 L1200 100"
            stroke="#ffffff"
            strokeWidth="1"
          />
          <path
            d="M0 400 L1200 200"
            stroke="#ffffff"
            strokeWidth="1"
          />
        </svg>
      </div>

      {/* Main Footer */}
      <div className="relative max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

          {/* Left Section */}
          <div className="max-w-lg">

            {/* Logo */}
            <a href="#hero" className="inline-block">
              <h2 className="text-white text-3xl font-bold mb-4 tracking-wide">
                <span className="text-indigo-400">W</span>
                aruni
                <span className="text-pink-500">.</span>
              </h2>
            </a>

            {/* Description */}
            <p className="text-gray-400 mb-7 leading-relaxed text-sm md:text-base">
              An aspiring Business & Data Analyst with a background in web
              development, turning data into meaningful insights that support
              better decisions.
            </p>

            {/* Social Icons */}
            <div className="flex items-center space-x-4 mb-8">
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 flex items-center justify-center
                           rounded-lg border border-gray-800
                           text-gray-400 hover:text-white
                           hover:bg-indigo-500 hover:border-indigo-500
                           transition-all duration-300"
              >
                <FaGithub size={18} />
              </a>

              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 flex items-center justify-center
                           rounded-lg border border-gray-800
                           text-gray-400 hover:text-white
                           hover:bg-indigo-500 hover:border-indigo-500
                           transition-all duration-300"
              >
                <FaLinkedin size={18} />
              </a>

              <a
                href="mailto:your-email@example.com"
                aria-label="Email"
                className="w-10 h-10 flex items-center justify-center
                           rounded-lg border border-gray-800
                           text-gray-400 hover:text-white
                           hover:bg-indigo-500 hover:border-indigo-500
                           transition-all duration-300"
              >
                <FaEnvelope size={18} />
              </a>
            </div>

            {/* Back to Top */}
            <a
              href="#hero"
              className="inline-flex items-center gap-2
                         border border-gray-700
                         text-sm text-gray-300
                         hover:text-indigo-400
                         hover:border-indigo-400
                         transition-all duration-300
                         px-5 py-2.5 rounded-lg"
            >
              <FaArrowUp size={12} />
              BACK TO TOP
            </a>
          </div>

          {/* Quick Links */}
          <div className="md:text-right md:justify-self-end">
            <h3 className="text-white text-lg font-semibold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4 text-gray-400 text-sm">
              <li>
                <a
                  href="#hero"
                  className="hover:text-indigo-400 transition duration-300"
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="#about"
                  className="hover:text-indigo-400 transition duration-300"
                >
                  About
                </a>
              </li>

              {/* Experience Added */}
              <li>
                <a
                  href="#experience"
                  className="hover:text-indigo-400 transition duration-300"
                >
                  Experience
                </a>
              </li>

              <li>
                <a
                  href="#education"
                  className="hover:text-indigo-400 transition duration-300"
                >
                  Education
                </a>
              </li>

              <li>
                <a
                  href="#projects"
                  className="hover:text-indigo-400 transition duration-300"
                >
                  Projects
                </a>
              </li>

              <li>
                <a
                  href="#contact"
                  className="hover:text-indigo-400 transition duration-300"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative border-t border-gray-900">
        <div className="max-w-7xl mx-auto px-6 py-5 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()}{" "}
          <span className="text-purple-500 font-medium">
            Waruni Perera
          </span>
          . All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}