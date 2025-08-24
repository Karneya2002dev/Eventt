// AboutUs.jsx
import React from "react";
import { motion } from "framer-motion";
import {
  FaUsers,
  FaMapMarkedAlt,
  FaRegSmile,
  FaHandshake,
  FaWhatsapp,
  FaPhoneAlt,
} from "react-icons/fa";
import bgVideo from "../../assets/wedd.mp4"; // ✅ put your video file in assets

const stats = [
  { label: "Years of Excellence", value: "14+", icon: <FaHandshake /> },
  { label: "Happy Clients", value: "10k+", icon: <FaUsers /> },
  { label: "Memorable Events", value: "Countless", icon: <FaRegSmile /> },
];

const values = [
  "Quick Responses",
  "Respect for Clients",
  "Confidentiality",
  "Prime Suppliers",
  "Customized Planning",
  "Cost Effective",
  "Transparent Progress",
  "Honest & Fair",
  "Committed Team",
];

const AboutUs = () => {
  return (
    <div  id="aboutus" className="relative min-h-screen text-gray-800 overflow-hidden">
      {/* 🔥 Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover -z-10"
      >
        <source src={bgVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-red-900/60 via-yellow-900/40 to-red-900/60 -z-10"></div>

      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center text-center py-20 px-6">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold text-yellow-300 drop-shadow-lg"
        >
          About Us
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-4 max-w-3xl text-lg text-white drop-shadow-md"
        >
          Since 2011, we’ve been transforming celebrations into unforgettable
          memories — crafting weddings, parties, and corporate events with
          creativity, precision, and heart.
        </motion.p>
      </section>

      {/* Stats Section */}
      <section className="grid md:grid-cols-3 gap-8 px-8 py-16 max-w-6xl mx-auto relative">
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            whileHover={{ scale: 1.05 }}
            className="flex flex-col items-center justify-center p-8 bg-white/90 backdrop-blur-md shadow-lg rounded-2xl"
          >
            <div className="text-red-500 text-4xl mb-4">{stat.icon}</div>
            <h2 className="text-3xl font-bold text-yellow-600">{stat.value}</h2>
            <p className="text-gray-700">{stat.label}</p>
          </motion.div>
        ))}
      </section>

      {/* Values Section */}
      <section className="bg-yellow-50/90 backdrop-blur-md py-16 px-8 relative">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-4xl font-bold text-center text-red-600"
        >
          Why Choose Us?
        </motion.h2>
        <div className="mt-12 grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {values.map((val, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="bg-white/90 backdrop-blur-md p-6 rounded-xl shadow-md hover:shadow-lg transition"
            >
              <p className="text-lg font-semibold text-gray-800">{val}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Map / Reach Section */}
      <section className="py-20 text-center relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <FaMapMarkedAlt className="text-yellow-400 text-6xl mx-auto mb-6 drop-shadow-lg" />
          <h2 className="text-3xl font-bold text-yellow-300 drop-shadow-md">
            Serving Beyond Madurai
          </h2>
          <p className="mt-4 text-white drop-shadow-md">
            Our expertise spans across Tamil Nadu, Kerala, Karnataka, and Andhra
            Pradesh — delivering exceptional events wherever your dreams take
            you.
          </p>
        </motion.div>
      </section>

      {/* Floating Contact Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-50">
        {/* WhatsApp Floating */}
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition"
        >
          <FaWhatsapp className="text-2xl" />
        </a>
        {/* Phone Floating */}
        <a
          href="tel:+919876543210"
          className="bg-red-600 text-white p-4 rounded-full shadow-lg hover:bg-red-700 transition"
        >
          <FaPhoneAlt className="text-2xl" />
        </a>
      </div>
    </div>
  );
};

export default AboutUs;
