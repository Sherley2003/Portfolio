import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section
      id="home"
      className="flex flex-col-reverse md:flex-row items-center justify-center text-center md:text-left min-h-screen px-6 pt-24 md:px-20 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900"
    >
      {/* Text Content */}
      <motion.div
        className="flex-1"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <h2 className="text-lg text-indigo-400 mb-2 tracking-wide">
          Hi, I’m Sherley 👋
        </h2>
        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
          I build <span className="text-indigo-400">modern web apps</span> with
          React.
        </h1>
        <p className="mt-4 text-gray-300 max-w-md">
          A passionate Frontend Developer crafting clean, responsive, and
          engaging experiences using React.js and Tailwind CSS.
        </p>

        <motion.a
          href="#projects"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-block mt-8 px-8 py-3 bg-indigo-500 text-white font-semibold rounded-full shadow-lg hover:bg-indigo-600 transition"
        >
          View My Work
        </motion.a>
      </motion.div>

      {/* Hero Image */}
      <motion.div
        className="flex-1 flex justify-center items-center mb-10 md:mb-0"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden shadow-2xl border-4 border-indigo-400">
          <img
            src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png"
            alt="Profile"
            className="w-full h-full object-cover"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
