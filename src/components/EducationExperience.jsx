import React, { useState } from "react";
import { FaTimes } from "react-icons/fa";

const educationData = [
   {
    title: "BSc (Hons) in Data Science (TOP UP)",
    place: "London Metropolitan University (UK) - ESOFT Metro Campus",
    Year: "2026 Present",
    description: "Following BSc (Hons) in Data Science Degree focusing on Data science and AI.",
    more: "Modules include:\n- Web Development\n- Programming with Java\n- Databases and SQL\n- Networking & Systems Analysis"
  },
  {
    title: "Bachelor of Information Technology Top-Up (External)",
    place: "University Of Moratuwa",
    Year: "2025/2026",
    description: "Following Bachelor of Information Technology Degree, specializing in the AI / Machine Learning stream.",
    more: "Modules include:\n- AI & Machine Learning specialization subjects\n- Discrete Mathematics\n- Information Security\n- Professional Practice"
  },
  {
    title: "HND in Information Technology",
    place: "SLIATE",
    Year: "August 2022 – 2025",
    description: "Completed Higher National Diploma focusing on software and web development.",
    more: "Modules include:\n- Web Development\n- Programming with Java\n- Databases and SQL\n- Networking & Systems Analysis"
  },
  {
    title: "G.C.E. Advanced Level (Commerce Stream)",
    place: "Presbyterian Girls' School",
    Year: "2020",
    description: "A 1 | B 1 | C 1",
    more: "Subjects:\n- Accounting\n- Business Studies\n- Economics\nActive member of school ICT Society and project competitions."
  },
  {
    title: "G.C.E. Ordinary Level",
    place: "Presbyterian Girls' School",
    Year: "2017",
    description: "A 5 | B 2 | C 2",
    more: "Key strengths in:\n- English\n- Mathematics\n- Science\nRecognized for consistent academic performance and creativity in ICT."
  },
];

const experienceData = [
  {
    title: "IT Support Assistant",
    place: "Professional Elevators (Private) Ltd.",
    Year: "May 2025 – February 2026",
    description: "Provided first-line IT support and maintained asset/ticket logs and reports for management.",
    more: "Key responsibilities:\n- Provided first-line IT support to staff, troubleshooting hardware, software, and network issues, and installed/maintained office computers and equipment.\n- Maintained IT asset inventory and support ticket logs, tracking recurring issues and preparing basic reports in Excel for management.\n- Assisted staff with software and system queries, escalating more complex technical issues to senior IT staff when needed."
  },
  {
    title: "Web Developer Intern",
    place: "eBeyonds (PVT) LTD.",
    Year: "October 2024 – April 2025",
    description: "Contributed to web development and supported project management, risk metrics, and QA testing.",
    more: "Key responsibilities:\n- Maintained and debugged web applications (HTML5, CSS3, JavaScript, PHP) and implemented responsive design fixes using Tailwind CSS.\n- Supported project management via ProofHub (task tracking, progress updates) and designed low-fidelity wireframes in Figma for development planning and client presentations.\n- Redrafted risk control metrics into clearer, non-technical language, coordinating with cross-functional teams to gather information.\n- Conducted QA testing for UI consistency, functional bugs, and cross-device responsiveness."
  },
];

export default function EducationExperience() {
  const [selectedItem, setSelectedItem] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleClick = (item) => {
    setSelectedItem(item);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedItem(null);
  };

  return (
    <>
      <section id="experience" className="bg-gray-950 text-white pt-16 pb-4 px-6 md:px-20">
        {/* Experience Section */}
        <h2 className="text-4xl font-bold text-indigo-400 mb-10 text-center">Experience</h2>
        <div className="relative border-l-4 border-indigo-500 ml-4 pl-6 space-y-10">
          {experienceData.map((item, index) => (
            <div key={index} className="relative cursor-pointer" onClick={() => handleClick(item)}>
              <div className="absolute w-4 h-4 bg-indigo-500 rounded-full -left-6 top-1.5"></div>
              <div className="bg-gray-800 p-6 rounded-lg shadow hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-indigo-300">{item.title}</h3>
                <p className="text-sm text-gray-400">{item.place} - {item.Year}</p>
                <p className="mt-2 text-gray-300">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="education" className="bg-gray-950 text-white pt-4 pb-16 px-6 md:px-20">
        {/* Education Section */}
        <h2 className="text-4xl font-bold text-indigo-400 mb-10 text-center">Education</h2>
        <div className="relative border-l-4 border-indigo-500 ml-4 pl-6 space-y-10">
          {educationData.map((item, index) => (
            <div key={index} className="relative cursor-pointer" onClick={() => handleClick(item)}>
              <div className="absolute w-4 h-4 bg-indigo-500 rounded-full -left-6 top-1.5"></div>
            <div className="bg-gray-800 p-6 rounded-lg shadow hover:shadow-lg transition">
              <h3 className="text-xl font-bold text-indigo-300">{item.title}</h3>
              <p className="text-sm text-gray-400">{item.place} - {item.Year}</p>
              <p className="mt-2 text-gray-300">{item.description}</p>
            </div>
          </div>
        ))}
        </div>

        {/* Modal Popup */}
        {modalOpen && selectedItem && (
          <div className="fixed inset-0 bg-white/10 backdrop-blur-sm flex items-center justify-center z-50 px-4">
            <div className="bg-gray-900 text-white p-6 sm:p-8 rounded-2xl shadow-2xl w-full max-w-lg relative">
              {/* Close Button */}
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 text-gray-400 hover:text-pink-500 transition"
              >
                <FaTimes size={18} />
              </button>

              {/* Modal Content */}
              <h3 className="text-2xl font-semibold text-indigo-400 mb-2">{selectedItem.title}</h3>
              <p className="text-sm text-gray-400 mb-1">
                {selectedItem.place} - {selectedItem.Year}
              </p>
              <hr className="my-4 border-gray-700" />
              <p className="text-gray-300 whitespace-pre-line leading-relaxed">{selectedItem.more}</p>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
