import React, { useEffect, useRef, useState } from "react";
import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaPhone,
  FaEnvelope,
} from "react-icons/fa";
import gsap from "gsap";

const Navbar = () => {
  const topBarRef = useRef(null);
  const logoRef = useRef(null);
  const navLinksRef = useRef([]);
  const [active, setActive] = useState("HOME");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // GSAP animations
    gsap.from(topBarRef.current, {
      y: -50,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
    });

    gsap.from(logoRef.current, {
      x: -50,
      opacity: 0,
      duration: 0.8,
      delay: 0.5,
      ease: "power3.out",
    });

    gsap.from(navLinksRef.current, {
      y: -20,
      opacity: 0,
      duration: 0.6,
      delay: 0.8,
      ease: "power3.out",
      stagger: 0.15,
    });

    // Scroll event for background change
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = ["HOME", "SERVICES", "ABOUT US","WEDDING SERVICES", "GALLERY", "TESTIMONIALS", "CONTACT US"];

  return (
    <header className="fixed top-0 w-full z-50">
      {/* Top Bar */}
      <div
        ref={topBarRef}
        className="bg-gray-900 text-white text-sm px-6 py-2 flex justify-between items-center"
      >
        <div className="flex space-x-4">
          <FaFacebook />
          <FaInstagram />
          <FaTwitter />
          <FaYoutube />
        </div>
        <div className="flex space-x-6 items-center">
          <span className="flex items-center gap-2">
            <FaPhone /> +91-8888888888
          </span>
          <span className="flex items-center gap-2">
            <FaEnvelope /> websupport@justdial.com
          </span>
        </div>
      </div>

      {/* Main Nav */}
     {/* Main Nav */}
{/* Main Nav */}
<nav
  className={`flex justify-between items-center px-8 py-4 transition-all duration-300 
    ${scrolled ? "backdrop-blur-md shadow-md bg-white" : "bg-transparent"}`}
>
  <h1
    ref={logoRef}
    className={`text-2xl font-bold transition-colors duration-300 ${
      scrolled ? "text-black" : "text-red-600"
    }`}
  >
 EventFlow
  </h1>
  <ul
    className={`hidden md:flex space-x-8 font-semibold transition-colors duration-300 ${
      scrolled ? "text-black" : "text-white"
    }`}
  >
    {navItems.map((item, i) => (
      <li key={i} ref={(el) => (navLinksRef.current[i] = el)}>
        <a
          href={
            item === "HOME"
              ? "/"
              : `#${item.toLowerCase().replace(/\s+/g, "")}`
          }
          onClick={() => setActive(item)}
          className={`relative pb-1 transition-colors hover:text-orange-400
            after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 
            after:bg-orange-400 after:transition-all after:duration-300
            hover:after:w-full
            ${active === item ? "text-orange-400 after:w-full" : ""}`}
        >
          {item}
        </a>
      </li>
    ))}
  </ul>
</nav>


    </header>
  );
};

export default Navbar;
