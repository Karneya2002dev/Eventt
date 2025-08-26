import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom"; 

const categories = {
  Decoration: [
   "Stage Decoration", "Lighting Decoration", "Thirumana Malai",
    "Arathi Thattu Decoration", "Thamboolam Bags", "Balloon Decoration", 
   "Rangoli", "Generator"
  ],
  Instruments: [
    "Nadaswaram", "Nashik Dhol", "Chenda Melam", "Band", "Orchestra"
  ],
  Beautician: [
    "Beautician & Makeup Artist", "Bridal Mehndi", "Wedding Blouse Designs", 
    "Nail Art Girls", "Bangles"
  ],
  "Food & Drinks": [
    "Catering", "Welcome Drink", "Water Bottles", "Fresh Juice", 
    "Chocolate Fountain", "Fruit Salad", "Ice Cream", 
   "90’s Kids Mittai Stall"
  ],
  Photography: ["Photography", "Video LED TV", "360-degree Selfie"],
  Entertainment: [
    "Dance", "Wedding Game Show", 
    "Welcome Girls", "Cartoon Characters"
  ],
  Essentials: [
    "Horse Chariot", "Car for Wedding", "Wedding Elephant", "Bridal Pallaku"
  ]
};

// Dummy images (replace with actual assets or API images)
const serviceImages = {
  "Stage Decoration": "https://content.jdmagicbox.com/v2/comp/pattukottai/m5/9999p4373.4373.211011123056.b7m5/catalogue/kapil-decoration-ponnavarayankottai-pattukottai-wedding-decorators-y5l3yyg3m5.jpg",
  "Lighting Decoration": "https://i.ytimg.com/vi/l1hc6L_PHxA/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-DoACuAiKAgwIABABGH8gMygTMA8=&rs=AOn4CLChxPET40JABfRQhYPFk9NmQnnsGQ",
  "Thirumana Malai": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5KATX_vPjErSfK6mibjE0w_XeFcg_3g3gwmeeAAnbje70O1vlxX8FpEINL7y5GWboQTg&usqp=CAU",
  "Arathi Thattu Decoration": "https://i.pinimg.com/originals/1a/fa/d6/1afad61f2c49564ac5524ec4325d60fc.jpg",
  "Thamboolam Bags": "https://images.jdmagicbox.com/quickquotes/images_main/wedding-thamboolam-gift-bags-2222373959-7rpi9bgs.jpg",
  "Balloon Decoration": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5aXBa13Aed_dWoNYwLhsBilgbaRHHI3ecjg&s",
  "Rangoli": "https://i.pinimg.com/originals/37/74/59/3774594238a85c37a5bf1a751f103795.jpg",
  "Generator": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYKieHEpTYouaWMvGV4uiszp6z_lT9xC2jOw&s",

  // Musical Instruments
  "Nadaswaram": "https://mangalavadhyam.com/images/service-img1.jpg",
  "Nashik Dhol": "https://5.imimg.com/data5/SELLER/Default/2025/2/490404945/ZP/IU/NT/9762066/nashik-dhol-rental-service-500x500.jpeg",
  "Chenda Melam": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCVRSZRM_Lod5Jk72X04ABh5AZmRWwOMxQ7Q&s",
  "Band": "https://media.istockphoto.com/id/458941077/photo/brass-band-playing-at-indian-street-festival.jpg?s=612x612&w=0&k=20&c=ZVZoVHYBf6US8W0GMSBpsqPzUQ39y6S4jSeahujPRzY=",
"Orchestra": "https://www.shutterstock.com/image-photo/elegant-string-quartet-performing-wedding-260nw-587988419.jpg",
  
// Beautician
"Beautician & Makeup Artist": "https://media.istockphoto.com/id/1336649728/photo/beautiful-traditional-indian-bride-getting-ready-for-her-wedding-day-by-makeup-artist.jpg?s=612x612&w=0&k=20&c=sFQRDldX1yYiyhPweZpKYNkTEyX5kIcWkdjFTSdwD2g=",
  "Bridal Mehndi": "https://media.weddingz.in/images/d4d1c5c3e15d298ad37c0ab79cfc0bb4/Henna-for-all-5.jpg",
  "Wedding Blouse Designs": "https://www.shutterstock.com/image-photo/premium-hand-embroidered-designer-blouses-600nw-2161893013.jpg",
  "Nail Art Girls": "https://media.weddingz.in/images/911d95315933bb8c0800b790d1c57bdf/6veVrSzDGLmFQ-QErBNR7HVe8xcA8jCaKKhn1Iheo2Y8Z-ZLcyflZm0eDPNhbZEh1w0OsVTcgR9S2bOzI7xCrETnYBaeSOI4dco6Gwuo8_s9UKGYXJKCC0T6B4Lo2zNLC4g2c4E0.jpg",

// Food and Drinks
"Catering": "https://cdn0.weddingwire.in/vendor/5216/3_2/960/png/quality-products.jpeg",  
"Welcome Drink": "https://media.weddingz.in/images/6a1a4c31ee3e9b22b8e2414b70dbd253/8-easy-to-incorporate-drinks-to-warm-up-your-winter-wedding-winterweddingseries-soup.jpg",
  "Water Bottles": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRz-mk-hLZHitdb8S7YD43AmP5vobEVNZYbfw&s",
  "Fresh Juice": "https://thumbs.dreamstime.com/b/wedding-event-catering-style-juices-recipe-indian-welcome-drink-fresh-juice-192881608.jpg",
  "Chocolate Fountain": "https://img.freepik.com/premium-photo/chocolate-fountain-wedding_663949-570.jpg",
  "Fruit Salad": "https://i.pinimg.com/736x/27/5b/df/275bdf78e1176373526cd1b3d0dec01d.jpg",
  "Ice Cream": "https://www.marthastewart.com/thmb/71plTyAE4i0N9M9gY-gj7aapGeQ=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/ice-cream-wedding-ideas-jessica-blex-photography-0619-0f36ce9361144827be2d65c9f6b3813e.jpg",
  "90’s Kids Mittai Stall": "https://maduraievents.in/wp-content/uploads/2017/06/IMG-20191201-WA0031.jpg  ",

  // Photography:
"Photography": "https://studioa.amarramesh.com/wp-content/uploads/2023/01/candid-telugu-wedding-photographer-amarramesh-208.jpg",
"Video LED TV": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMsH8tek_YmpEIUmLfGCWP5x4vXPK3lKA5Dg&s",
"360-degree Selfie": "https://image.made-in-china.com/2f0j00MheqdprsnfbY/Wireless-Video-Portable-Degree-Automatic-Rotating-Selfie-Wedding-Business-Camera-360-Photo-Booth.webp",

// Entertainment
  "Dance": "https://i.pinimg.com/736x/4b/24/a8/4b24a831525ee26220294a514cdf7601.jpg",
  "Wedding Game Show": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZLuDiSxDyh9NjFnFsCBmGlALV-S9eCJBCag&s",
  "Welcome Girls": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdsONwWi8yXSva04w5ZthhUNWiYDUWWaGQUcc_evigvbk4MPUIWd8w5DolCdL2IsHeza0&usqp=CAU",
  "Cartoon Characters": "https://png.pngtree.com/png-clipart/20240310/original/pngtree-wedding-ceremony-celebration-png-image_14555042.png",
  
// Essential
  "Horse Chariot": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrAia3pAW6112UFVlYjLChra-Rrj2SbI_-Jg&s",
  "Car for Wedding": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyihAMwS2zIZc2IN7tfXBhrunsE92gTMZEAQ&s",
  "Wedding Elephant": "https://5.imimg.com/data5/YQ/CP/MY-73737010/elephant-for-weddings-500x500.jpg",
  "Bridal Pallaku": "https://5.imimg.com/data5/ANDROID/Default/2020/9/MI/DI/KF/98207563/product-jpeg-500x500.jpeg",
  default: "https://www.shutterstock.com/image-photo/beautiful-wedding-stage-decorated-flowers-260nw-2497302173.jpg"
};

const Services = () => {
  const firstCategory = Object.keys(categories)[0];
  const [selectedCategory, setSelectedCategory] = useState(firstCategory);

  const allServices = Object.entries(categories).flatMap(([category, items]) =>
    items.map((service) => ({ service, category }))
  );

  const filteredServices = allServices.filter(
    ({ category }) => category === selectedCategory
  );

  return (
    <div id="weddingservices" className="pt-28 pb-16 px-6 sm:px-10 bg-gradient-to-b from-orange-50 to-white min-h-screen">
      {/* Page Title */}
      <h1 className="text-4xl sm:text-5xl font-extrabold text-center mb-12 text-orange-700 tracking-wide">
        Wedding Services
      </h1>

      {/* Category Buttons */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {Object.keys(categories).map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-2.5 rounded-full font-medium shadow-md transition-all duration-200 ${
              selectedCategory === cat
                ? "bg-orange-600 text-white scale-105"
                : "bg-gray-100 text-gray-700 hover:bg-orange-100 hover:text-orange-700"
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
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6"
      >
        {filteredServices.map(({ service }, i) => {
          const imgSrc = serviceImages[service] || serviceImages.default;
          return (
            <Link
              key={i}
              to={`/services/${service.replace(/\s+/g, "-").toLowerCase()}`}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative h-48 sm:h-56 md:h-64 rounded-2xl shadow-lg overflow-hidden cursor-pointer group"
              >
                {/* Background Image */}
                <img
                  src={imgSrc}
                  alt={service}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition duration-500"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent flex items-end justify-center pb-4">
                  <p className="text-white font-semibold text-lg text-center px-2 drop-shadow-lg">
                    {service}
                  </p>
                </div>
              </motion.div>
            </Link>
          );
        })}
      </motion.div>

      {/* Empty State */}
      {filteredServices.length === 0 && (
        <p className="text-center text-gray-500 mt-10">
          No services found in this category.
        </p>
      )}
    </div>
  );
};

export default Services;