import React from "react";
import { HiMenu } from "react-icons/hi";
import { IoMdClose } from "react-icons/io";
import { useState } from "react";
import { useContext } from "react";
import { ThemeContext } from "../ThemeContext";

const Navebar = ({scrollToSection}) => {
  const [open, setOpen] = useState(false);
  const { darkMode, toggleTheme } = useContext(ThemeContext);
  

  const toggleMenu = () => setOpen(!open);
  return (
    <div className={`${darkMode ? " text-white" : " text-gray-900"} transition-colors duration-500 border-b-1 fixed w-full backdrop-blur-2xl  z-50`}>
      <div className="flex flew-row place-content-between gap-9  max-w-[1200px] mx-auto p-3 ">
        <p className="text-3xl font-bold my-auto">Tube Link</p>
        <ul className="md:flex flex-row gap-12 hidden place-items-center cursor-pointer">
          <li
            className="group relative"
            onClick={() => scrollToSection("home")}
          >
            Home{" "}
            <hr className="h-[1px]  w-0 group-hover:w-full transition-all duration-300 absolute left-1/2  -translate-x-1/2" />
          </li>
          <li className="group relative" onClick={() => scrollToSection("course")}>
            Course{" "}
            <hr className="h-[1px]  w-0 group-hover:w-full transition-all duration-300 absolute left-1/2  -translate-x-1/2" />
          </li>
          <li className="group relative" onClick={() => scrollToSection("about")}>
            About
            <hr className="h-[1px]  w-0 group-hover:w-full transition-all duration-300 absolute left-1/2  -translate-x-1/2" />
            
          </li>
          <li className="group relative" onClick={() => scrollToSection("contact")}>
            Contact{" "}
            <hr className="h-[1px]  w-0 group-hover:w-full transition-all duration-300 absolute left-1/2  -translate-x-1/2" />
          </li>
        </ul>
        <p className="text- font-bold hidden md:flex border-1 rounded-md p-1 my-auto border-gray-300 cursor-pointer" onClick={toggleTheme}>
          Dark Mode
        </p>
        <div onClick={toggleMenu} className="md:hidden mt-1">
          {open ? <IoMdClose size={33} /> : <HiMenu size={33} />}
        </div>
      </div>
      {open && (
        <ul className={`${darkMode ? " bg-gray-700/95" : " bg-gray-300/95"} absolute top-[62px] cursor-pointer  space-y-3 w-[calc(100%-1rem)] mx-[8px] text-center backdrop-blur-2xl rounded-md py-3 text-lg`} onClick={() => setOpen(false)}>
          <li onClick={() => scrollToSection("home") } className="">Home</li>
          <li onClick={() => scrollToSection("course")}>Course</li>
          <li onClick={() => scrollToSection("about")}>About</li>
          <li onClick={() => scrollToSection("contact")}>Contact</li>
           <li onClick={toggleTheme}>{darkMode ? "Light Mode" : "Dark Mode"}</li>
        </ul>
        
      )}
    </div>
  );
};

export default Navebar;
