// Gallery.jsx
import React, { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// ✅ Import images properly
import img1 from "../assets/engagement.png";
import img2 from "../assets/engagement.png";
import img3 from "../assets/engagement.png";
import img4 from "../assets/engagement.png";
import img5 from "../assets/engagement.png";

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

      // Animate each Swiper image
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

  const images = [img1, img2, img3, img4, img5];

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="relative top-10 py-12 px-6 bg-black text-center"
    >
      <h2 className="gallery-title text-3xl font-bold mb-8 text-white">
        Gallery
      </h2>

      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        spaceBetween={20}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="max-w-6xl mx-auto"
      >
        {images.map((img, i) => (
          <SwiperSlide key={i}>
            <div className="overflow-hidden rounded-2xl shadow-lg group">
              <img
                src={img}
                alt={`Gallery ${i + 1}`}
                className="gallery-img w-full h-64 object-cover transform group-hover:scale-110 transition duration-500"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Gallery;
