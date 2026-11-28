import React from "react";

export default function Header() {
  return (
    <header className="bg-gray-950 bg-opacity-70 backdrop-blur-md fixed top-0 left-0 w-full z-50 shadow-xl border-b border-gray-800 animate-fadeIn">
      <div className="max-w-7xl mx-auto flex justify-between items-center py-6 px-8">
        
        {/* Logo */}
        <a
          href="#hero"
          className="text-3xl font-extrabold text-indigo-400 animate-pulse drop-shadow-md tracking-wider hover:scale-105 transition-transform duration-300"
        >
          <span className="text-white">W</span>aruni
          <span className="text-pink-500">.</span>
        </a>

        {/* Navigation */}
        <nav className="hidden md:flex space-x-10 font-semibold text-sm tracking-wide">
          {[
            "home",
            "about",
            "experience",
            "education",
            "projects",
            "contact",
          ].map((item) => (
            <a
              key={item}
              href={item === "home" ? "#hero" : `#${item}`}
              className="relative text-gray-300 hover:text-indigo-400 transition duration-300
                         hover:after:w-full after:w-0 after:absolute after:left-0
                         after:-bottom-1 after:h-[2px] after:bg-indigo-400
                         after:transition-all after:duration-500"
            >
              {item.charAt(0).toUpperCase() +
                item.slice(1).replace("-", " ")}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}