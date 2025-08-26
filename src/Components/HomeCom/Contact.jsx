import React from "react";
import { MapPin, Mail, Phone, Clock } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa"; // ✅ Import WhatsApp icon
import SocialMediaReveal from "../SocialMedia";

const Contact = () => {
  return (
    <section id="contact" className="relative py-16 px-6 bg-gradient-to-r from-black via-gray-900 to-black text-white">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Left Side - Contact Info */}
        <div>
          <h2 className="text-4xl font-bold mb-4">Get in Touch</h2>
          <p className="text-gray-300 mb-8">
            Have questions or need assistance? Reach out to us via phone, email,
            WhatsApp, or by filling out the form. We’ll get back to you shortly.
          </p>

          <div className="space-y-5">
            <div className="flex items-start gap-4">
              <MapPin className="text-orange-500 w-6 h-6 mt-1" />
              <p>
                <strong>Office Address:</strong><br />
                Palm Court Bldg M, 501/B, 5th Floor, New Link Road, 
                Beside Goregaon Sports Complex, Malad West, Mumbai, Maharashtra 400064
              </p>
            </div>

            <div className="flex items-center gap-4">
              <Mail className="text-orange-500 w-6 h-6" />
              <p><strong>Email:</strong> websupport@justdial.com</p>
            </div>

            <div className="flex items-center gap-4">
              <Phone className="text-orange-500 w-6 h-6" />
              <p><strong>Call Us:</strong> +91-8888888888</p>
            </div>

            {/* ✅ WhatsApp Number */}
            <div className="flex items-center gap-4">
              <FaWhatsapp className="text-green-500 w-6 h-6" />
              <p>
                <strong>WhatsApp:</strong>{" "}
                <a 
                  href="https://wa.me/918888888888" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-green-400 hover:underline"
                >
                  +91-8888888888
                </a>
              </p>
            </div>

            <div className="flex items-center gap-4">
              <Clock className="text-orange-500 w-6 h-6" />
              <p><strong>Hours:</strong> Mon - Sun : 10:00 AM - 07:00 PM</p>
            </div>
          </div>
        </div>

        {/* Right Side - Contact Form (Glass Effect) */}
        <form className="bg-white/10 backdrop-blur-lg border border-white/20 text-white p-8 rounded-2xl shadow-xl space-y-5">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded-lg border border-white/30 bg-white/5 text-white placeholder-gray-300 focus:ring-2 focus:ring-orange-500 focus:outline-none transition"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded-lg border border-white/30 bg-white/5 text-white placeholder-gray-300 focus:ring-2 focus:ring-orange-500 focus:outline-none transition"
          />
          <input
            type="text"
            placeholder="Your Contact No."
            className="w-full p-3 rounded-lg border border-white/30 bg-white/5 text-white placeholder-gray-300 focus:ring-2 focus:ring-orange-500 focus:outline-none transition"
          />
          <textarea
            placeholder="Your Message"
            className="w-full p-3 rounded-lg border border-white/30 bg-white/5 text-white placeholder-gray-300 focus:ring-2 focus:ring-orange-500 focus:outline-none transition"
            rows="4"
          ></textarea>
          <button className="w-full bg-orange-500/90 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition">
            Send Message
          </button>
        </form>
      </div>
      <SocialMediaReveal />
    </section>
  );
};

export default Contact;
