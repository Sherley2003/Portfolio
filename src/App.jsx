import React from "react";
import Navbar from "./Components/Navbar";
import Hero from "./Pages/Hero";
import About from "./Pages/About";
import Skills from "./Pages/Skills";
import Projects from "./Pages/Projects";
import Contact from "./Pages/Contact";
import Footer from "./Components/Footer";


const App = () => {
  return (
    <div className="bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white scroll-smooth">
<Navbar/>
      <main>
<Hero/>
<About/>
<Skills/>
<Projects/>
<Contact/>
       
      </main>
<Footer/>
    </div>
  );
};

export default App;
