import React from "react";
import { useContext } from "react";
import { ThemeContext } from "../ThemeContext";

const videos = [
 {
    title: "React JS for Beginners",
    desc: "Learn the basics of React and build your first project.",
    id: "bMknfKXIFA8",
  },
  {
    title: "HTML & CSS Mastery",
    desc: "Build modern and responsive web pages with ease.",
    id: "UB1O30fR-EE",
  },
  {
    title: "Tailwind CSS Tutorial",
    desc: "Master Tailwind and design faster with clean code.",
    id: "dFgzHOX84xQ",
  },
  {
    title: "JavaScript Essentials",
    desc: "Understand core JavaScript concepts clearly in one video.",
    id: "W6NZfCO5SIk",
  },
  {
    title: "Node.js Crash Course",
    desc: "Learn how to build powerful backend apps with Node.js and Express.",
    id: "TlB_eWDSMt4",
  },
  {
    title: "MongoDB Tutorial",
    desc: "Master database fundamentals and learn CRUD operations with MongoDB.",
    id: "ofme2o29ngU",
  },
];

const Course = () => {
    const { darkMode } = useContext(ThemeContext);
  return (
    <div id="course" className={`${darkMode ? "bg-gradient-to-r from-gray-900 via-black to-gray-800 text-white" : "bg-gradient-to-b from-gray-100 to-gray-200 text-gray-900"} transition-colors duration-500 p-5`}>
      <h1 className="text-5xl font-extrabold text-center bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text text-transparent my-9 py-6 ">
        Explore The Courses
      </h1>
      <div className="max-w-[1200px] mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {videos.map((v, i) => (
          <div
            key={i}
            className={`${darkMode ? "bg-gray-900" : "bg-white"} transition-colors duration-500   rounded-2xl shadow-md hover:shadow-2xl group cursor-pointer`}
          >
            <iframe
              className="w-full aspect-video rounded-t-2xl"
              src={`https://www.youtube.com/embed/${v.id}`}
              
            ></iframe>
            <div className="p-5">
              <h2 className={`${darkMode ? "text-white" : "text-black"} text-2xl font-bold mb-2  group-hover:text-indigo-600 transition-all duration-300`}>{v.title}</h2>
              <p className=" text-gray-600 mb-3">{v.desc}</p>
              <a
                href={`https://www.youtube.com/watch?v=${v.id}`}
                className="border-0 rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 transition-all duration-300 cursor-pointer"
              >
                Watch on YouTube
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Course;
