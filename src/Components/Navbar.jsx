import React, { useEffect, useRef, useState } from "react";
import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaPhone,
  FaEnvelope,
} from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router-dom";
import gsap from "gsap";
import { SiX } from "react-icons/si";

const Navbar = () => {
  const topBarRef = useRef(null);
  const logoRef = useRef(null);
  const navLinksRef = useRef([]);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const [active, setActive] = useState("HOME");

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
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Active link highlight
  useEffect(() => {
    if (location.pathname === "/") setActive("HOME");
    else if (location.pathname === "/wedding-services") setActive("WEDDING SERVICES");
    else if (location.pathname === "/gallery") setActive("GALLERY");
  }, [location]);

  // Scroll to section for static page items
  const handleScrollTo = (id, name) => {
    setActive(name);

    if (location.pathname !== "/") {
      // Navigate home first, then scroll after short delay
      navigate("/");
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 300);
    } else {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const navItems = [
    { name: "HOME", type: "scroll", id: "home" },
    { name: "SERVICES", type: "scroll", id: "services" },
    { name: "ABOUT US", type: "scroll", id: "about" },
    { name: "WEDDING SERVICES", type: "link", path: "/wedding-services" },
    { name: "GALLERY", type: "link", path: "/gallery" },
    { name: "TESTIMONIALS", type: "scroll", id: "testimonials" },
    { name: "CONTACT US", type: "scroll", id: "contact" },
  ];

  // ✅ Navbar background logic
  const isMarriageEventsPage = location.pathname === "/wedding-services";
  const navBgClass = isMarriageEventsPage
    ? "bg-gradient-to-r from-pink-500 to-red-600 shadow-md" // special color for marriage events
    : scrolled
    ? "backdrop-blur-md shadow-md bg-white"
    : "bg-transparent";

  const navTextClass = isMarriageEventsPage
    ? "text-white"
    : scrolled
    ? "text-black"
    : "text-white";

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
         <SiX />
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
      <nav
        className={`flex justify-between items-center px-8 py-4 transition-all duration-300 ${navBgClass}`}
      >
        <h1
          ref={logoRef}
          className={`text-2xl font-bold transition-colors duration-300 ${
            isMarriageEventsPage ? "text-white" : scrolled ? "text-black" : "text-red-100"
          }`}
        >
          EventFlow
        </h1>
        <ul
          className={`hidden md:flex space-x-8 font-semibold transition-colors duration-300 ${navTextClass}`}
        >
          {navItems.map((item, i) => (
            <li key={i} ref={(el) => (navLinksRef.current[i] = el)}>
              {item.type === "link" ? (
                <Link
                  to={item.path}
                  onClick={() => setActive(item.name)}
                  className={`relative pb-1 transition-colors hover:text-orange-400
                    after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 
                    after:bg-orange-400 after:transition-all after:duration-300
                    hover:after:w-full
                    ${active === item.name ? "text-orange-400 after:w-full" : ""}`}
                >
                  {item.name}
                </Link>
              ) : (
                <button
                  onClick={() => handleScrollTo(item.id, item.name)}
                  className={`relative pb-1 transition-colors hover:text-orange-400
                    after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 
                    after:bg-orange-400 after:transition-all after:duration-300
                    hover:after:w-full
                    ${active === item.name ? "text-orange-400 after:w-full" : ""}`}
                >
                  {item.name}
                </button>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
