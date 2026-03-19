import React from "react";

import logo1 from "../assets/logo1.png";
import logo2 from "../assets/logo2.png";
import logo3 from "../assets/logo3.png";
import logo4 from "../assets/logo4.jpeg";
import logo5 from "../assets/logo5.png";

const logos = [logo1, logo2, logo3, logo4, logo5];

const Partners = () => {
  return (
    <section className="bg-gray-50 py-10 sm:py-12 px-4 sm:px-6 md:px-20">
      
      <div className="max-w-7xl mx-auto text-center">

        {/* Heading */}
        <p className="text-sm sm:text-base text-gray-500">
          Trusted Brands & Technology We Use
        </p>

        {/* Logos */}
        <div className="mt-6 flex flex-wrap justify-center items-center gap-6 sm:gap-10">

          {logos.map((logo, index) => (
            <div
              key={index}
              className="bg-white px-4 py-3 rounded-xl shadow-sm hover:shadow-md transition"
            >
              <img
                src={logo}
                alt="Brand"
                className="h-12 sm:h-16 object-contain grayscale hover:grayscale-0 transition duration-300"
              />
            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default Partners;