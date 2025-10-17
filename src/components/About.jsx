import React from "react";
import { FaUsers, FaLightbulb, FaBookOpen } from "react-icons/fa";
import { useContext } from "react";
import { ThemeContext } from "../ThemeContext";

const team = [
  {
    name: "Kamlesh Kumawat",
    role: "Founder & Developer",
    img: "https://i.pravatar.cc/150?img=3",
  },
  {
    name: "Jane Doe",
    role: "Content Curator",
    img: "https://i.pravatar.cc/150?img=5",
  },
  {
    name: "John Smith",
    role: "UI/UX Designer",
    img: "https://i.pravatar.cc/150?img=7",
  },
];

const About = ({scrollToSection}) => {
     const { darkMode } = useContext(ThemeContext);
  return (
    <div id="about" className={`${darkMode ? "bg-gradient-to-r from-gray-900 via-black to-gray-800 text-white" : "bg-gradient-to-b from-gray-100 to-gray-200 text-gray-900"} transition-colors duration-500  p-5 pt-9`}>
      <div className="max-w-[1200px] mx-auto text-center my-10">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text text-transparent">
          About Tube Link
        </h1>
        <p className="text-lg text-gray-700 mt-4">
          {" "}
          Learn, Explore, and Grow with Curated YouTube Playlists.
        </p>
      </div>
      <div className="my-16 text-center mx-auto max-w-[1100px] gap-8 grid md:grid-cols-3 " >
        <div className={`${darkMode ? "bg-gray-900" : "bg-white"} rounded-2xl shadow-md p-6  hover:shadow-xl transition`}>
          <FaLightbulb size={50} className="mx-auto text-indigo-600 mb-4" />
          <h2 className="text-2xl font-bold mb-2">Our Mission</h2>
          <p className="text-gray-600">
            {" "}
            Make learning accessible and fun for everyone by curating the best
            YouTube content.
          </p>
        </div>
        <div className={`${darkMode ? "bg-gray-900" : "bg-white"} rounded-2xl shadow-md p-6  hover:shadow-xl transition`}>
          <FaBookOpen size={50} className="mx-auto text-indigo-600 mb-4" />
          <h2 className="text-2xl font-bold mb-2">Our Vision</h2>
          <p className="text-gray-600">
            {" "}
            Empower learners to unlock their potential and master new skills
            effortlessly.
          </p>
        </div>
        <div className={`${darkMode ? "bg-gray-900" : "bg-white"} rounded-2xl shadow-md p-6  hover:shadow-xl transition`}>
          <FaUsers size={50} className="mx-auto text-indigo-600 mb-4" />
          <h2 className="text-2xl font-bold mb-2">Our Values</h2>
          <p className="text-gray-600">
            {" "}
            Quality, Accessibility, and Innovation are at the heart of
            everything we do.
          </p>
        </div>
      </div>
      <div className="max-w-[1100px] mx-auto my-16 text-center">
        <h2 className="text-4xl font-bold mb-10">Meet The Team</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {team.map((member, i) => (
            <div
              key={i}
              className={`${darkMode ? "bg-gray-900" : "bg-white"} rounded-2xl shadow-md  hover:shadow-xl transition p-5`} 
            >
              <img
                src={member.img}
                alt=""
                className="w-32 h-32 mx-auto rounded-full mb-4 object-cover cursor-pointer"
              />
              <h3 className="text-xl font-bold">{member.name}</h3>
              <p className="text-gray-600">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-4">Start Learning Today!</h2>
        <button className="bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-700 transition cursor-pointer" onClick={() => scrollToSection("course")}>
          Explore Courses
        </button>
      </div>
    </div>
  );
};

export default About;
