import React from "react";
import {
  FaPython, FaDatabase, FaChartBar, FaChartLine, FaChartPie, FaRobot,
  FaFileExcel, FaReact, FaNodeJs, FaGithub,
} from "react-icons/fa";
import { SiTailwindcss, SiMongodb } from "react-icons/si";

export default function About() {
  const skills = [
    { name: "Data Analysis", icon: <FaChartBar className="text-indigo-400" /> },
    { name: "Statistical Analysis", icon: <FaChartLine className="text-purple-400" /> },
    { name: "Data Visualization", icon: <FaChartPie className="text-pink-400" /> },
    { name: "Python", icon: <FaPython className="text-yellow-400" /> },
    { name: "SQL / MySQL", icon: <FaDatabase className="text-blue-400" /> },
    { name: "Excel", icon: <FaFileExcel className="text-green-500" /> },
    { name: "Machine Learning", icon: <FaRobot className="text-cyan-400" /> },
    { name: "React", icon: <FaReact className="text-cyan-400" /> },
    { name: "Node.js", icon: <FaNodeJs className="text-green-500" /> },
    { name: "MongoDB", icon: <SiMongodb className="text-green-600" /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss className="text-sky-400" /> },
    { name: "GitHub", icon: <FaGithub className="text-white" /> },
  ];

  return (
    <section
      id="about"
      className="min-h-screen flex flex-col items-center justify-center px-6 md:px-20 py-16 bg-gray-900 text-white">

      <div className="max-w-4xl text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-indigo-400">
          About Me
        </h2>

        <p className="text-lg text-gray-300 leading-relaxed mb-10">
          I'm <span className="font-semibold text-white">Waruni Perera</span>, a Data Science undergraduate with a genuine interest in
           business analysis and data driven decision making. I enjoy working with data, cleaning it, analyzing it, and turning it into
           insights that actually help a business decide something and I bring a solid web development background from my internship
           experience along the way.</p>

        <h3 className="text-2xl font-semibold text-indigo-300 mb-6">
          My Skills:
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <div key={index}
              className="flex flex-col items-center justify-center bg-gray-800 rounded-xl p-4 hover:scale-105
               hover:bg-indigo-600 transition duration-300 shadow-md" >
              <div className="text-4xl mb-2">{skill.icon}</div>
              <p className="text-sm font-medium">{skill.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}