import React, { useState } from "react";
import { FaTimes, FaGithub, FaExternalLinkAlt } from "react-icons/fa";

import project1 from "../assets/project1.jpg";
import project2 from "../assets/project2.jpg";
import project3 from "../assets/project3.avif";


const projects = [
  {
    title: "NaturaGlow - Luxury Skincare E-Commerce Web Application",
    description:
      "A full-stack MERN e-commerce web application developed for a luxury skincare brand.",
    image: project1,
    github: "https://github.com/yourusername/naturaglow",
    live: "https://cbc-frontend-naturaglow.vercel.app/",
    technologies: [
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
      "Tailwind CSS",
    ],
    overview:
      "NaturaGlow is a full-stack e-commerce web application developed for a luxury skincare brand. The system allows customers to browse and search products, create accounts, manage their shopping cart, place orders, and manage their profiles. It also includes an admin dashboard for managing products, users, orders, stock, and other store activities.",
  },

  {
    title: "Internet Speed Test Web Application",
    description:
      "A MERN stack web application designed to measure internet connection performance.",
    image: project2,
    github: "https://github.com/yourusername/internet-speed-test",
    live: null,
    technologies: [
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
      "JavaScript",
    ],
    overview:
      "The Internet Speed Test Web Application is a MERN stack project developed to measure basic internet connection performance. The application provides users with information such as download speed, upload speed, and network ping through a simple and user-friendly interface.",
  },

  {
    title: "Community Sports Booking System",
    description:
      "A web-based system developed to manage community sports facility bookings and reservations.",
    image: project3,
    github: "https://github.com/yourusername/community-sports-booking",
    live: null,
    technologies: [
      "ASP.NET Core MVC",
      "C#",
      "Entity Framework Core",
      "Oracle Database",
      "ODP.NET",
      "Razor Views",
      "Bootstrap",
      "JavaScript",
    ],
    overview:
      "The Community Sports Booking System is a web application designed to simplify the process of booking and managing sports facilities. The system allows users to view available facilities and manage reservations while providing structured database management using Oracle Database and Entity Framework Core.",
  },

  {
    title: "Smart Recruitment Analytics Platform",
    description:
      "An AI-powered platform for intelligent, explainable, and fair CV screening and recruitment analysis.",
    image: project3,
    github: "https://github.com/yourusername/smart-recruitment-analytics",
    live: null,
    technologies: [
      "Python",
      "MERN Stack",
      "spaCy",
      "Sentence Transformers",
      "XGBoost",
      "TensorFlow / Keras",
      "SHAP",
      "IBM AI Fairness 360",
    ],
    overview:
      "The Smart Recruitment Analytics Platform is an AI-based recruitment system designed to improve automated CV screening. It uses NLP to extract information from CVs, sentence transformers to measure CV and job description relevance, and machine learning models such as XGBoost and ANN for candidate analysis. SHAP is used to provide explainable results, while IBM AI Fairness 360 supports bias detection and fairness evaluation.",
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const openOverview = (project) => {
    setSelectedProject(project);
    setModalOpen(true);
  };

  const closeOverview = () => {
    setModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <>
      <section
        id="projects"
        className="min-h-screen bg-gray-900 text-white px-6 md:px-12 lg:px-20 py-20"
      >
        <div className="max-w-7xl mx-auto">

          {/* Heading */}
          <div className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-bold text-indigo-400 mb-4">
              Projects
            </h2>

            <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
              A selection of projects developed using web development,
              software engineering, data science, and machine learning
              technologies.
            </p>
          </div>

          {/* Project Cards */}
          <div className="grid gap-8 md:grid-cols-2">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-gray-800 border border-gray-700 rounded-2xl
                           overflow-hidden shadow-xl
                           hover:-translate-y-2
                           hover:border-indigo-500/50
                           transition-all duration-300"
              >
                {/* Image */}
                <div className="overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-56 object-cover hover:scale-105
                               transition-transform duration-500"
                  />
                </div>

                {/* Content */}
                <div className="p-6 md:p-7">
                  <h3 className="text-2xl font-bold text-white mb-3">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 leading-relaxed mb-5">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((technology, techIndex) => (
                      <span
                        key={techIndex}
                        className="text-xs font-medium text-indigo-300
                                   bg-indigo-500/10
                                   border border-indigo-500/20
                                   px-3 py-1.5 rounded-full"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="flex flex-wrap gap-3">

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 bg-indigo-600 rounded-lg
                                 font-medium hover:bg-indigo-700
                                 transition duration-300"
                    >
                      GitHub
                    </a>

                    {project.live ? (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2.5 bg-indigo-600 rounded-lg
                                   font-medium hover:bg-indigo-700
                                   transition duration-300"
                      >
                        Live Demo
                      </a>
                    ) : (
                      <span
                        className="px-5 py-2.5 bg-gray-700
                                   text-gray-400 rounded-lg"
                      >
                        Not Hosted
                      </span>
                    )}

                    {/* Overview Button */}
                    <button
                      onClick={() => openOverview(project)}
                      className="px-5 py-2.5 bg-gray-700 text-white
                                 rounded-lg font-medium
                                 hover:bg-gray-600
                                 transition duration-300"
                    >
                      Overview
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Overview Popup */}
      {modalOpen && selectedProject && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm
                     flex items-center justify-center z-[100] px-4"
          onClick={closeOverview}
        >
          <div
            className="relative bg-gray-900 border border-gray-700
                       text-white rounded-2xl shadow-2xl
                       w-full max-w-2xl max-h-[85vh]
                       overflow-y-auto p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeOverview}
              aria-label="Close project overview"
              className="absolute top-5 right-5
                         text-gray-400 hover:text-pink-500
                         transition duration-300"
            >
              <FaTimes size={20} />
            </button>

            {/* Project Title */}
            <h3 className="text-2xl sm:text-3xl font-bold
                           text-indigo-400 mb-2 pr-10"
            >
              {selectedProject.title}
            </h3>

            <div className="w-16 h-1 bg-indigo-500 rounded mb-6"></div>

            {/* Overview */}
            <h4 className="text-lg font-semibold text-white mb-3">
              Project Overview
            </h4>

            <p className="text-gray-300 leading-7 mb-7">
              {selectedProject.overview}
            </p>

            {/* Technologies */}
            <h4 className="text-lg font-semibold text-white mb-3">
              Technologies Used
            </h4>

            <div className="flex flex-wrap gap-2 mb-7">
              {selectedProject.technologies.map(
                (technology, index) => (
                  <span
                    key={index}
                    className="text-sm text-indigo-300
                               bg-indigo-500/10
                               border border-indigo-500/20
                               px-3 py-1.5 rounded-full"
                  >
                    {technology}
                  </span>
                )
              )}
            </div>

            {/* Modal Buttons */}
            <div className="flex flex-wrap gap-3 pt-3 border-t border-gray-800">

              <a
                href={selectedProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2
                           px-5 py-2.5 bg-indigo-600
                           rounded-lg hover:bg-indigo-700
                           transition duration-300"
              >
                <FaGithub />
                GitHub
              </a>

              {selectedProject.live && (
                <a
                  href={selectedProject.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2
                             px-5 py-2.5 bg-gray-700
                             rounded-lg hover:bg-gray-600
                             transition duration-300"
                >
                  <FaExternalLinkAlt size={13} />
                  Live Demo
                </a>
              )}

              <button
                onClick={closeOverview}
                className="px-5 py-2.5 border border-gray-600
                           text-gray-300 rounded-lg
                           hover:border-pink-500
                           hover:text-pink-400
                           transition duration-300"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}