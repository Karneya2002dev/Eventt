// src/components/SocialMediaReveal.jsx
import React from "react";
import { motion } from "framer-motion";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";

const socials = [
  {
    name: "Facebook",
    icon: <FaFacebook className="text-3xl" />,
    link: "https://facebook.com/youreventpage",
    bg: "bg-blue-500",
    hover: "hover:bg-blue-600",
  },
  {
    name: "Instagram",
    icon: <FaInstagram className="text-3xl" />,
    link: "https://instagram.com/youreventpage",
    bg: "bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600",
    hover: "hover:opacity-90",
  },
  {
    name: "YouTube",
    icon: <FaYoutube className="text-3xl" />,
    link: "https://youtube.com/youreventpage",
    bg: "bg-red-500",
    hover: "hover:bg-red-600",
  },
];

export default function SocialMediaReveal() {
  return (
   <section className="bg-gradient-to-r from-gray-900 via-black to-gray-900 py-16 relative">

      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold mb-10 text-white drop-shadow-lg"
        >
          Connect With Us
        </motion.h2>

        <div className="flex justify-center gap-8 flex-wrap">
          {socials.map((item, index) => (
            <motion.a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-6 rounded-full shadow-xl text-white transition transform hover:scale-110 ${item.bg} ${item.hover}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              {item.icon}
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
