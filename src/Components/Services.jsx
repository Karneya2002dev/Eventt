import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom"; 

const categories = {
  Decoration: [
   "Stage Decoration", "Lighting Decoration", "Thirumana Malai",
    "Arathi Thattu Decoration", "Thamboolam Bags", "Balloon Decoration", 
    "Stick Balloon", "Rangoli", "Generator"
  ],
  Instruments: [
    "Nadaswaram", "Nashik Dhol", "Iyer", "Chenda Melam", "Band", "Orchestra"
  ],
  Beautician: [
    "Beautician & Makeup Artist", "Bridal Mehndi", "Wedding Blouse Designs", 
    "Nail Art Girls", "Bangles"
  ],
  "Food & Drinks": [
    "Catering", "Welcome Drink", "Water Bottles", "Fresh Juice", 
    "Chocolate Fountain", "Fruit Salad", "Ice Cream", "Popcorn", 
    "Javvu Mittai", "Panju Mittai", "Pani Poori", "Jigarthanda Drink", 
    "Beeda", "Vegetable Display", "90’s Kids Mittai Stall", "Petti Shop"
  ],
  Photography: ["Photography", "Video LED TV", "360-degree Selfie"],
  Entertainment: [
    "Dance", "Wedding Game Show", "Jumping Balloon", "Tattoos", 
    "Welcome Girls", "Parrot Josiyam / Astrology", "Cartoon Characters"
  ],
  Essentials: [
    "Horse Chariot", "Car for Wedding", "Wedding Elephant", "Bridal Pallaku"
  ]
};

// Dummy images (replace with actual assets or API images)
const serviceImages = {
  "Stage Decoration": "https://content.jdmagicbox.com/v2/comp/pattukottai/m5/9999p4373.4373.211011123056.b7m5/catalogue/kapil-decoration-ponnavarayankottai-pattukottai-wedding-decorators-y5l3yyg3m5.jpg",
  "Lighting Decoration": "https://i.ytimg.com/vi/l1hc6L_PHxA/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-DoACuAiKAgwIABABGH8gMygTMA8=&rs=AOn4CLChxPET40JABfRQhYPFk9NmQnnsGQ",
  "Catering": "https://cdn0.weddingwire.in/vendor/5216/3_2/960/png/quality-products.jpeg",
  "Photography": "https://studioa.amarramesh.com/wp-content/uploads/2023/01/candid-telugu-wedding-photographer-amarramesh-208.jpg",
  "Dance": "https://i.pinimg.com/736x/4b/24/a8/4b24a831525ee26220294a514cdf7601.jpg",
  "Car for Wedding": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyihAMwS2zIZc2IN7tfXBhrunsE92gTMZEAQ&s",
  default: "https://www.shutterstock.com/image-photo/beautiful-wedding-stage-decorated-flowers-260nw-2497302173.jpg"
};

const Services = () => {
  // Default category = first category
  const firstCategory = Object.keys(categories)[0];
  const [selectedCategory, setSelectedCategory] = useState(firstCategory);

  const allServices = Object.entries(categories).flatMap(([category, items]) =>
    items.map((service) => ({ service, category }))
  );

  const filteredServices = allServices.filter(
    ({ category }) => category === selectedCategory
  );

  return (
    <div id="weddingservices" className="p-8 bg-gray-50 min-h-screen relative top-15">
      <h1 className="text-3xl font-bold text-center mb-8 text-red-700">
        Wedding Services
      </h1>

      {/* Category Buttons (without All) */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {Object.keys(categories).map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full font-medium shadow-md ${
              selectedCategory === cat
                ? "bg-red-700 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Services Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-6"
      >
        {filteredServices.map(({ service }, i) => {
          const bgImage = serviceImages[service] || serviceImages.default;
          return (
            <Link
              key={i}
              to={`/services/${service.replace(/\s+/g, "-").toLowerCase()}`}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative h-40 rounded-2xl shadow-lg overflow-hidden cursor-pointer"
                style={{
                  backgroundImage: `url(${bgImage})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center"
                }}
              >
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <p className="text-white font-semibold text-lg text-center px-2">
                    {service}
                  </p>
                </div>
              </motion.div>
            </Link>
          );
        })}
      </motion.div>

      {filteredServices.length === 0 && (
        <p className="text-center text-gray-500 mt-6">No services found.</p>
      )}
    </div>
  );
};

export default Services;
