import React from "react";
import { FaGraduationCap } from "react-icons/fa";
import { useContext } from "react";
import { ThemeContext } from "../ThemeContext";


const Home = ({scrollToSection}) => {
  const { darkMode, toggleTheme } = useContext(ThemeContext);
  return (
    <div className={`${darkMode ? "bg-gradient-to-r from-gray-900 via-black to-gray-800 text-white" : "bg-gradient-to-b from-gray-100 to-gray-200 text-gray-900 "} transition-colors duration-500`}>
      <div id="home" className="max-w-[1200px] mx-auto p-3 md:flex flex-row place-content-evenly pb-12 pt-13 my-auto h-[100dvh] ">
      <div className="flex flex-col place-content-center gap-12 max-w-[400px] md:mx-0 mx-auto md:gap-7 ">
        
        <FaGraduationCap size={100}  className="mx-auto"/>
        <h1 className="text-5xl font-bold text-center">Welcome To Tube Link</h1>
        <p className="text-xl text-center">Explore curated YouTube playlists, master new skills, and unlock your potential - all in one place.</p>
        <div className="flex flex-row  gap-1 place-content-evenly ">
            <button className="border-1 rounded-md bg-black text-white p-2 cursor-pointer" onClick={() => scrollToSection("course")}>Explore Course</button>
            <button className="border-1 rounded-md p-2 cursor-pointer"  onClick={() => scrollToSection("course")}>Start Learning</button>
        </div>
      </div>
    <div className="md:block hidden relative z-0 my-auto">
        <img src="ko.png" alt=""
      className=" mx-auto w-full h-auto max-w-[350px] object-contain" />
    </div>
    </div>
    </div>
  );
};

export default Home;
 