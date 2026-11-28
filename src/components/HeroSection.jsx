import React from "react";
import heroImage from "../assets/heroimage.jpg";
import Typewriter from "typewriter-effect";
import { FaDownload } from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col md:flex-row items-center justify-between gap-12 px-6 md:px-20 bg-gray-950 text-white py-20"
    >
      {/* Left: Text Content */}
      <div className="text-center md:text-left flex-1" data-aos="fade-right">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
          Hi, I'm <span className="text-indigo-500">Waruni Perera</span>
        </h1>

        {/* Typing Animation */}
        <div className="text-xl md:text-2xl text-gray-300 mb-6 h-[50px]">
          <Typewriter
            options={{
              strings: [
                "Aspiring Business Analyst",
                "Data Science Undergraduate",
                "Problem Solver with a Data Mindset",
              ],
              autoStart: true,
              loop: true,
            }}
          />
        </div>

        <p className="text-lg md:text-xl text-gray-400 mb-6 max-w-xl">
          I turn raw data into insights that help businesses make better decisions, backed by hands-on web development experience.
        </p>

        {/* ✅ Fixed Download Link */}
        <a
         href="/WaruniPereraCV.pdf"
         download="WaruniPereraCV.pdf"
        className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-lg transition duration-300 shadow"
           >
        <FaDownload />
       Download CV
        </a>
      </div>

      {/* Right: Hero Image */}
      <div className="flex-1 flex justify-center" data-aos="fade-left">
        <img
          src={heroImage}
          alt="Hero"
          className="w-60 md:w-96 rounded-xl shadow-xl object-cover"
        />
      </div>
    </section>
  );
}
