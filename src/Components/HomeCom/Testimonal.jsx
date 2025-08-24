// Testimonials.jsx
import React, { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// ✅ Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Sample testimonial data
const testimonials = [
  {
    name: "Meghana R",
    designation: "Wedding Client",
    photo: "https://randomuser.me/api/portraits/women/44.jpg",
    quote:
      "They made our wedding so memorable! Every detail was perfect, and the team was extremely professional.",
  },
  {
    name: "Arjun S",
    designation: "Corporate Event",
    photo: "https://randomuser.me/api/portraits/men/34.jpg",
    quote:
      "The corporate event was flawlessly organized. Highly recommend their services for any professional event.",
  },
  {
    name: "Ananya K",
    designation: "Birthday Celebration",
    photo: "https://randomuser.me/api/portraits/women/65.jpg",
    quote:
      "Our birthday party was magical! Loved the decorations and rituals. Thank you for making it so special.",
  },
];

const Testimonials = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate heading
      gsap.from(".testimonial-heading", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".testimonial-heading",
          start: "top 80%",
        },
      });

      // Animate each testimonial card
      gsap.utils.toArray(".testimonial-card").forEach((card, i) => {
        gsap.from(card, {
          y: 30,
          opacity: 0,
          duration: 0.8,
          delay: i * 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="py-16 px-6 bg-yellow-50 text-center relative"
    >
      <h2 className="testimonial-heading text-4xl font-bold text-red-600 mb-12">
        What Our Clients Say
      </h2>

      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={30}
        slidesPerView={1}
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="max-w-6xl mx-auto"
      >
        {testimonials.map((testi, idx) => (
          <SwiperSlide key={idx}>
            <div className="testimonial-card bg-white p-6 rounded-2xl shadow-lg flex flex-col items-center text-center hover:scale-105 transition transform duration-300">
              <img
                src={testi.photo}
                alt={testi.name}
                className="w-24 h-24 rounded-full mb-4 border-4 border-yellow-400"
              />
              <p className="text-gray-700 mb-4 italic">"{testi.quote}"</p>
              <h3 className="text-lg font-bold text-red-600">{testi.name}</h3>
              <p className="text-sm text-gray-500">{testi.designation}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Testimonials;
