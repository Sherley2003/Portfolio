import React from "react";
import { motion } from "framer-motion";
import { FaReact, FaLaptopCode } from "react-icons/fa";

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 flex flex-col justify-center items-center px-6 py-20"
    >
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-4xl font-bold text-indigo-400 mb-12 text-center"
      >
        About Me
      </motion.h2>

      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left Side - Image or Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full blur opacity-40 group-hover:opacity-60 transition duration-500"></div>
            <div className="relative bg-gray-800 rounded-full p-10 flex items-center justify-center shadow-lg w-52 h-52">
              <FaLaptopCode className="text-6xl text-indigo-400" />
            </div>
          </div>
        </motion.div>

        {/* Right Side - Text */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-gray-300 text-center md:text-left space-y-4"
        >
          <p className="text-lg leading-relaxed">
            I’m a passionate{" "}
            <span className="text-indigo-400 font-semibold">
              Frontend Developer
            </span>{" "}
            with a strong focus on creating responsive, dynamic, and visually
            engaging web applications.
          </p>

          <p className="text-gray-400 leading-relaxed">
            Skilled in React.js, Tailwind CSS, and modern JavaScript frameworks,
            I enjoy building intuitive UIs and seamless user experiences that
            bring ideas to life.
          </p>

          <p className="text-gray-400 leading-relaxed">
            My development philosophy combines clean, reusable code with elegant
            design principles — always keeping performance and accessibility in
            mind.
          </p>

          <motion.a
  whileHover={{ scale: 1.05 }}
  href="\src\assets\Sherley R S (2).pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="mt-4 inline-block px-6 py-2 bg-indigo-500 text-white rounded-full shadow-md hover:bg-indigo-600 transition duration-300"
>
  View Resume
</motion.a>

        </motion.div>
      </div>
    </section>
  );
};

export default About;
