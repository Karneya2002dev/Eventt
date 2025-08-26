import React from "react";
import { Facebook, Linkedin, Instagram, Youtube } from "lucide-react";
import { SiX } from "react-icons/si";

const Footer = () => {
  return (
    <footer className="bg-orange-600 text-white w-full relative z-10">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        
        {/* Useful Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Useful Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-gray-200">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-gray-200">Services</a></li>
            <li><a href="#" className="hover:text-gray-200">Gallery</a></li>
            <li><a href="#" className="hover:text-gray-200">Contact Us</a></li>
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
          <div className="flex flex-wrap gap-3">
            {[
              { icon: <Facebook size={20} />, link: "#" },
              { icon: <Linkedin size={20} />, link: "#" },
              { icon: <Instagram size={20} />, link: "#" },
              { icon: <SiX size={20} />, link: "#" },
              { icon: <Youtube size={20} />, link: "#" },
            ].map((item, index) => (
              <a
                key={index}
                href={item.link}
                className="p-2 bg-white/20 rounded-full hover:bg-white hover:text-orange-600 transition transform hover:scale-110"
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/20 text-center text-xs md:text-sm py-4">
        © {new Date().getFullYear()} <span className="font-semibold">Siddha Pandits</span>. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
