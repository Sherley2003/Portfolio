import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-20 px-6 bg-gradient-to-b from-gray-800 to-gray-900 text-center"
    >
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-4xl font-bold text-indigo-400 mb-10"
      >
        Contact Me
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed"
      >
        Interested in collaborating or hiring me? Reach out via email, social
        media, or phone — I’d love to hear from you!
      </motion.p>

      {/* Contact Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="max-w-xl mx-auto bg-gray-800/70 backdrop-blur-md rounded-2xl p-8 shadow-xl"
      >
        <div className="flex flex-col space-y-6">
          {/* Email */}
          <motion.a
            whileHover={{ scale: 1.05 }}
  href="mailto:sherleyrs148@gmail.com"
            className="flex items-center justify-center gap-3 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold px-6 py-3 rounded-full transition duration-300 shadow-lg"
          >
            <FaEnvelope /> Email Me
          </motion.a>

          {/* Phone */}
          <motion.a
            whileHover={{ scale: 1.05 }}
  href="tel:+919487861793"
            className="flex items-center justify-center gap-3 bg-gray-700 hover:bg-gray-600 text-white font-semibold px-6 py-3 rounded-full transition duration-300 shadow-lg"
          >
            <FaPhone /> Call Me
          </motion.a>

          {/* Social Icons */}
          <div className="flex justify-center gap-6 mt-4 text-gray-300">
            <motion.a
              whileHover={{ scale: 1.2, color: "#4f46e5" }}
              href="https://github.com/Sherley2003"
              target="_blank"
              rel="noreferrer"
            >
              {/* github */}
              <FaGithub className="text-2xl" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.2, color: "#0a66c2" }}
              href="https://www.linkedin.com/in/sherley-r-s-909929314"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin className="text-2xl" />
            </motion.a>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
