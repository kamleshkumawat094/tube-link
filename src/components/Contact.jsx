import React from "react";
import { useState } from "react";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import toast from "react-hot-toast";
import { useContext } from "react";
import { ThemeContext } from "../ThemeContext";

const Contact = () => {
      const { darkMode } = useContext(ThemeContext);
  const [isDisabled, setIsDisabled] = useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsDisabled(true);
    setTimeout(() => {
      setIsDisabled(false);
       toast.error("Message not  sent!");
    }, 2000);
  };
  return (
    <div
      id="contact"
      className={`${darkMode ? "bg-gradient-to-r from-gray-900 via-black to-gray-800 " : "bg-gradient-to-b from-gray-100 to-gray-200 "} transition-colors duration-500 py-20 px-6`}
    >
      <h1 className="text-5xl font-extrabold text-center bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text text-transparent mb-10">
        Contact Us
      </h1>

      <div className={`${darkMode ? "bg-gray-900" : "bg-white"} max-w-[1000px] mx-auto grid md:grid-cols-2 gap-10  sm:p-8 p-6 rounded-2xl shadow-lg`}>
        <div className={`${darkMode ? "text-white" : "text-gray-700"} flex flex-col justify-center space-y-5 w-full max-w-md mx-auto px-3`}>
          <a
            href="mailto:kamleshkumawat7740@gmail.com"
            className="text-sm sm:text-lg  break-all flex flex-row gap-2"
          >
            <FaEnvelope
              size={20}
              className="text-indigo-600 my-auto flex-shrink-0"
            />
            kamleshkumawat7740@gmail.com
          </a>
          <a
            href="tel:+918209341306"
            className="text-sm sm:text-lg  break-all flex flex-row gap-2"
          >
            <FaPhoneAlt
              size={20}
              className="text-indigo-600 my-auto flex-shrink-0"
            />
            +91 82093***** Call me
          </a>
          <a
            href="mailto:kamleshkumawat7740@gmail.com"
            className="text-sm sm:text-lg break-all flex flex-row gap-2"
          >
            <FaMapMarkerAlt
              size={20}
              className="text-indigo-600 my-auto flex-shrink-0"
            />
            Jaipur, Rajasthan, India
          </a>

          <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
            We’d love to hear from you! Drop us a message — whether it’s a
            question, feedback, or a collaboration idea.
          </p>
        </div>

        <form
          className={`${darkMode ? "text-white" : "text-black"} flex flex-col space-y-4 w-full max-w-md mx-auto`}
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            placeholder="Your Name"
            className="border border-gray-300 p-2 sm:p-3 rounded-md text-sm sm:text-base  focus:outline-none focus:ring-1 focus:ring-indigo-500 w-full"
            required
          />
          <input
            type="email"
            placeholder="Your Email"
            className="border border-gray-300 p-2 sm:p-3 rounded-md text-sm sm:text-base focus:outline-none focus:ring-1 focus:ring-indigo-500 w-full"
            required
          />
          <textarea
            placeholder="Your Message"
            rows="4"
            className="border border-gray-300 p-2 sm:p-3 rounded-md text-sm sm:text-base focus:outline-none focus:ring-1 focus:ring-indigo-500 resize-none w-full"
            required
          ></textarea>
          <button
            type="submit"
           className={`w-full py-2 sm:py-3 rounded-md font-semibold transition duration-300 ${
              isDisabled
                ? "bg-gray-400 text-white cursor-not-allowed"
                : "bg-indigo-600 text-white hover:bg-indigo-700 cursor-pointer"
            }`}
          >
              {isDisabled ? "Please Wait..." : "Send Message"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
