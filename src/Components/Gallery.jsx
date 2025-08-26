// Gallery.jsx
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import img1 from "../assets/engagement.png";
import img2 from "../assets/im.jpg";
import img3 from "../assets/mrrge.jpg";
import img4 from "../assets/Reception.jpeg";
import img5 from "../assets/marriage.png";

gsap.registerPlugin(ScrollTrigger);

const Gallery = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate section heading
      gsap.from(".gallery-title", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".gallery-title",
          start: "top 80%",
        },
      });

      // Animate each image
      gsap.utils.toArray(".gallery-img").forEach((img, i) => {
        gsap.from(img, {
          scale: 0.9,
          opacity: 0,
          duration: 0.8,
          delay: i * 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: img,
            start: "top 85%",
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert(); // cleanup
  }, []);

  const images = [
    img1, img2, img3, img4, img5,
    img1, img2, img3, img4, img5, // duplicate for demo
    img1, img2, img3, img4, img5,
  ];

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="relative top-8 py-12 px-6 bg-black text-center"
    >
      <h2 className="gallery-title text-3xl font-bold mb-8 text-white">
        Gallery
      </h2>

      {/* ✅ Image Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {images.map((img, i) => (
          <div
            key={i}
            className="overflow-hidden rounded-2xl shadow-lg group"
          >
            <img
              src={img}
              alt={`Gallery ${i + 1}`}
              className="gallery-img w-full h-64 object-cover transform group-hover:scale-110 transition duration-500"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
