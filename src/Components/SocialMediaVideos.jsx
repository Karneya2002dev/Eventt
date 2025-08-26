import React, { useState } from "react";
import { FaInstagram, FaYoutube } from "react-icons/fa"; // ✅ import icons

const SocialMediaVideos = () => {
  const [activeTab, setActiveTab] = useState("instagram"); // default tab

  // Instagram videos
  const instagramVideos = [
    {
      url: "https://www.instagram.com/reel/CjdJAH8pOSk/embed",
      title: "Stage Decoration",
    },
    {
      url: "https://www.instagram.com/reel/DGXEFaNS9xg/embed",
      title: "Couples Dance",
    },
    {
      url: "https://www.instagram.com/reel/DGXEFaNS9xg/embed",
      title: "Couples Dance",
    },
  ];

  // YouTube videos
  const youtubeVideos = [
    {
      url: "https://www.youtube.com/embed/viE5SdqXPKs",
      title: "Couples Entry",
    },
    {
      url: "https://www.youtube.com/embed/dZsxmp7EGl8",
      title: "Plates Decorations",
    },
    {
      url: "https://www.youtube.com/embed/Bsj8btRiKuE?si=HjuAbtCoqf8pRSuh",
      title: "Dancing Events",
    },
  ];

  const videos = activeTab === "instagram" ? instagramVideos : youtubeVideos;

  return (
    <section className="py-16 px-6 bg-gray-100">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">
          Follow Us on Instagram & YouTube
        </h2>

        {/* Icon Tabs */}
        <div className="flex justify-center gap-6 mb-10">
          <button
            onClick={() => setActiveTab("instagram")}
            className={`p-4 rounded-full text-3xl transition flex items-center justify-center 
              ${activeTab === "instagram" ? "bg-pink-500 text-white" : "bg-white text-pink-500 border"}`}
          >
            <FaInstagram />
          </button>
          <button
            onClick={() => setActiveTab("youtube")}
            className={`p-4 rounded-full text-3xl transition flex items-center justify-center 
              ${activeTab === "youtube" ? "bg-red-500 text-white" : "bg-white text-red-500 border"}`}
          >
            <FaYoutube />
          </button>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((video, index) => (
            <div
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition duration-300"
            >
              <iframe
                src={video.url}
                title={video.title}
                width="100%"
                height="300"
                frameBorder="0"
                scrolling="no" // 🚀 disable iframe scroll
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-[300px] overflow-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              ></iframe>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-700">
                  {video.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialMediaVideos;
