// ContactForm.jsx
import React, { useState } from "react";
import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! We will get back to you soon.");
    // Later: connect to backend (Node.js/Email API)
  };

  return (
    <div id="contact" className="bg-gray-100 py-12 px-6 md:px-16 lg:px-24 relative top-15">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Contact Us
        </h2>
        <p className="text-center text-gray-600 mb-10">
          Have an event in mind? Let's plan it together!
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full p-4 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full p-4 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <input
            type="tel"
            name="phone"
            placeholder="Your Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full p-4 border rounded-lg focus:ring-2 focus:ring-indigo-500"
          />
          <textarea
            name="message"
            rows="5"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
            className="w-full p-4 border rounded-lg focus:ring-2 focus:ring-indigo-500"
          ></textarea>
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-lg hover:bg-indigo-700 transition"
          >
            Send Message
          </button>
        </form>

        {/* WhatsApp & Call */}
        <div className="flex justify-center space-x-6 mt-8">
          <a
            href="https://wa.me/919876543210?text=Hello! I want to know more about your event services."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 bg-green-500 text-white px-5 py-3 rounded-lg hover:bg-green-600 transition"
          >
            <FaWhatsapp size={20} /> <span>WhatsApp</span>
          </a>
          <a
            href="tel:+919876543210"
            className="flex items-center space-x-2 bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            <FaPhoneAlt size={20} /> <span>Call Now</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
