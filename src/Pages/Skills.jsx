import React from "react";
import { motion } from "framer-motion";
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaBootstrap,
  FaGitAlt,
  FaGithub,
  FaMicrosoft,
} from "react-icons/fa";
import {
  SiRedux,
  SiReactrouter,
  SiAxios,
  SiTailwindcss,
  SiMui,
} from "react-icons/si";

const skills = [
  { icon: <FaHtml5 className="text-orange-500 text-5xl" />, name: "HTML" },
  { icon: <FaCss3Alt className="text-blue-500 text-5xl" />, name: "CSS" },
  { icon: <FaBootstrap className="text-purple-600 text-5xl" />, name: "Bootstrap" },
  { icon: <FaJsSquare className="text-yellow-400 text-5xl" />, name: "JavaScript" },
  { icon: <FaReact className="text-cyan-400 text-5xl" />, name: "React.js" },
  { icon: <SiRedux className="text-purple-500 text-5xl" />, name: "Redux" },
  { icon: <SiReactrouter className="text-red-500 text-5xl" />, name: "React Router" },
  { icon: <SiAxios className="text-blue-400 text-5xl" />, name: "Axios" },
  { icon: <SiTailwindcss className="text-teal-400 text-5xl" />, name: "Tailwind CSS" },
  { icon: <FaGitAlt className="text-orange-400 text-5xl" />, name: "Git" },
  { icon: <FaGithub className="text-white text-5xl" />, name: "GitHub" },
  { icon: <FaMicrosoft className="text-blue-400 text-5xl" />, name: "MS Office" },
  { icon: <SiMui className="text-sky-500 text-5xl" />, name: "Material UI" },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 px-6 text-center bg-gray-900">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-4xl font-bold text-indigo-400 mb-10"
      >
        Skills
      </motion.h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 max-w-5xl mx-auto">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            viewport={{ once: true }}
            className="flex flex-col items-center justify-center p-6 bg-gray-800/60 rounded-2xl shadow-lg 
                       hover:shadow-indigo-500/30 hover:scale-105 transition duration-300"
          >
            {skill.icon}
            <p className="mt-3 text-gray-300 font-medium">{skill.name}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
