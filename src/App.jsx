import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navebar from './components/Navebar'
import Home from './components/Home'
import Course from './components/Course'
import About from './components/About'
import Contact from './components/Contact'
import { Toaster } from "react-hot-toast";
import { ThemeProvider } from "./ThemeContext";

function App() {
  const [count, setCount] = useState(0)

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <ThemeProvider>
      <Navebar scrollToSection={scrollToSection} ></Navebar>
      <Home scrollToSection = {scrollToSection}></Home>
      <Course/>
      <About scrollToSection = {scrollToSection}t/>
      <Contact/>
      <Toaster reverseOrder={false} />
    </ThemeProvider>
  )
}

export default App
