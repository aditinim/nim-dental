import React from "react";

import img1 from "../assets/gallery1.jpg";
import img2 from "../assets/gallery2.jpg";
import img3 from "../assets/gallery3.jpg";
import img4 from "../assets/gallery4.jpg";
import img5 from "../assets/gallery5.jpg";
import img6 from "../assets/gallery6.jpg";

const images = [img1, img2, img3, img4, img5, img6];

const Gallery = () => {
  return (
    <section id="gallery" className="bg-white py-12 sm:py-16 px-4 sm:px-6 md:px-20">
      
      <div className="max-w-7xl mx-auto text-center">

        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
          Our Clinic Gallery
        </h2>

        <p className="mt-3 text-gray-600 text-sm sm:text-base">
          A glimpse of our modern clinic and facilities.
        </p>

        {/* Grid */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">

          {images.map((img, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl group"
            >
              <img
                src={img}
                alt="Clinic"
                className="w-full h-40 sm:h-48 md:h-56 object-cover 
                           transform group-hover:scale-110 transition duration-300"
              />
            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default Gallery;