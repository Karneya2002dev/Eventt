import React, { useState } from "react";

import img5 from "../../assets/engagement.png";
import img6 from "../../assets/wedding.jpg";
import img7 from "../../assets/Reception.jpeg";
import img8 from "../../assets/Birthday.png";
import img9 from "../../assets/anniversary-.jpg";
import img10 from "../../assets/Baby.jpg";
import img11 from "../../assets/cor.jpg";

const services = [
  { img: img5, title: "Engagements", desc: "Traditional rituals for engagements with blessings of deities." },
  { img: img6, title: "Wedding", desc: "Complete wedding rituals performed by expert pandits." },
  { img: img7, title: "Reception", desc: "Celebrate with auspicious rituals for a prosperous married life." },
  { img: img8, title: "Birthdays", desc: "Make birthdays divine with personalized poojas and blessings." },
  { img: img9, title: "Anniversaries", desc: "Perform rituals to celebrate milestones in your journey together." },
  { img: img10, title: "Baby Shower", desc: "Sacred rituals for the health and happiness of the mother and child." },
  { img: img11, title: "Corporate Events", desc: "Organizing traditional poojas for new ventures & office inaugurations." },
];

const OurServices = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "", event: "" });
  const [showModal, setShowModal] = useState(false);
  const [showAll, setShowAll] = useState(false); // NEW state

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you for your enquiry about "${form.event}"! We will contact you soon.`);
    setForm({ name: "", email: "", phone: "", message: "", event: "" });
    setShowModal(false);
  };

  const openModal = (serviceName) => {
    setForm({ ...form, event: serviceName }); // prefill selected service
    setShowModal(true);
  };

  // Slice services list based on showAll
  const displayedServices = showAll ? services : services.slice(0, 4);

  return (
    <section id="services" className="py-16 bg-gradient-to-b from-yellow-50 to-red-50 text-center">
      <h2 className="text-4xl font-bold mb-12 text-red-600">Our Services</h2>

      {/* Services Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 px-8">
        {displayedServices.map((srv, i) => (
          <div
            key={i}
            className="bg-white shadow-lg rounded-xl overflow-hidden border-t-4 border-yellow-400 hover:scale-105 transform transition duration-300"
          >
            <img src={srv.img} alt={srv.title} className="w-full h-48 object-cover" />
            <div className="p-6">
              <h3 className="font-bold text-lg text-red-600">{srv.title}</h3>
              <p className="text-gray-600 text-sm mt-2">{srv.desc}</p>
              <button
                onClick={() => openModal(srv.title)}
                className="mt-4 bg-gradient-to-r from-yellow-400 to-red-500 text-white px-4 py-2 rounded-lg shadow-md hover:opacity-90 transition"
              >
                Enquire Now
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* See More / See Less Button */}
      <div className="mt-8">
        <button
          onClick={() => setShowAll(!showAll)}
          className="bg-gradient-to-r from-yellow-400 to-red-500 text-white px-6 py-3 rounded-lg shadow-md hover:opacity-90 transition"
        >
          {showAll ? "See Less" : "See More"}
        </button>
      </div>

      {/* Modal Enquiry Form */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-xl shadow-lg max-w-lg w-full relative">
            {/* Close Button */}
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-3 right-3 text-gray-600 hover:text-red-500 text-xl"
            >
              ✖
            </button>

            <h3 className="text-2xl font-bold mb-6 text-red-600">Enquiry Form</h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              {/* Event Dropdown */}
              <select
                name="event"
                value={form.event}
                onChange={handleChange}
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
                required
              >
                <option value="">Select Event Type</option>
                {services.map((srv, i) => (
                  <option key={i} value={srv.title}>
                    {srv.title}
                  </option>
                ))}
              </select>

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
                required
              />
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Your Email"
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
                required
              />
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Your Phone"
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
                required
              />
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Your Message"
                rows="4"
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
                required
              />
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-yellow-400 to-red-500 text-white py-3 rounded-lg font-semibold shadow-md hover:opacity-90 transition"
              >
                Submit Enquiry
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default OurServices;
