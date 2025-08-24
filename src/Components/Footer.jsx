import React from "react";
import { Facebook, Linkedin, Instagram, Youtube } from "lucide-react";
import { SiX } from "react-icons/si"; // X (Twitter) icon from react-icons

const Footer = () => {
  return (
    <footer className="bg-orange-600 text-white">
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-10">
        {/* Useful Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Useful Links</h3>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:text-gray-200 transition">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gray-200 transition">
                Services
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gray-200 transition">
                Gallery
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gray-200 transition">
                Contact Us
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact</h3>
          <p className="text-sm leading-relaxed">
            Palm Court Bldg M, 501/B, 5th Floor,
            <br /> New Link Road, Beside Goregaon Sports Complex,
            <br /> Malad West, Mumbai, 400064, Maharashtra
          </p>
          <p className="mt-3 text-sm">📞 +91-8888888888</p>
          <p className="text-sm">📧 websupport@justdial.com</p>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Connect With Us</h3>
          <div className="flex space-x-4">
            {[
              { icon: <Facebook size={20} />, link: "#" },
              { icon: <Linkedin size={20} />, link: "#" },
              { icon: <Instagram size={20} />, link: "#" },
              { icon: <SiX size={20} />, link: "#" }, // X instead of Twitter
              { icon: <Youtube size={20} />, link: "#" },
            ].map((item, index) => (
              <a
                key={index}
                href={item.link}
                className="p-2 bg-white/20 rounded-full transition transform hover:scale-110 hover:bg-white hover:text-orange-600 shadow-md hover:shadow-lg"
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-orange-700 text-center text-sm py-4">
        © {new Date().getFullYear()} Siddha Pandits. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
