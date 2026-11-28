import React from "react";
import { FaPaperPlane } from "react-icons/fa"; // ✅ Import icon

export default function Contact() {
  return (
    <section id="contact" className="bg-gray-950 text-white py-16 px-6 md:px-20">
      <h2 className="text-4xl font-bold text-indigo-400 mb-12 text-center">
        Contact Me
      </h2>

      <form className="max-w-3xl mx-auto space-y-6">
        <div>
          <label className="block mb-2 text-sm font-semibold text-gray-300">
            Name
          </label>
          <input
            type="text"
            placeholder="Your name"
            className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none
                       focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block mb-2 text-sm font-semibold text-gray-300">
            Email
          </label>
          <input
            type="email"
            placeholder="you@example.com"
            className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none
                       focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block mb-2 text-sm font-semibold text-gray-300">
            Message
          </label>
          <textarea
            rows="6"
            placeholder="Your message"
            className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none
                       focus:ring-2 focus:ring-indigo-500"
          ></textarea>
        </div>

        {/* ✅ Submit Button with Icon */}
        <button
          type="submit"
          className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300"
        >
          <FaPaperPlane />
          Send Message
        </button>
      </form>
    </section>
  );
}
