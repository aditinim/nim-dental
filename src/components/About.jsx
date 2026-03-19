import React from "react";
import dentistImg from "../assets/dentistImg.jpg";

const About = () => {
  return (
    <section id="about" className="py-12 sm:py-16 px-4 sm:px-6 md:px-20 bg-white">
      
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 lg:gap-16 items-center">

        {/* Image */}
        <div>
          <img
            src={dentistImg}
            alt="Doctor"
            className="w-full h-[300px] sm:h-[350px] md:h-[400px] object-cover rounded-2xl shadow-lg"
          />
        </div>

        {/* Content */}
        <div className="text-center md:text-left">

          {/* Heading */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
            Meet Your Dentist
          </h2>

          {/* Intro */}
          <p className="mt-4 text-gray-600 text-sm sm:text-base md:text-lg">
            A highly experienced dental professional dedicated to providing 
            gentle, pain-free, and advanced dental care with modern technology.
          </p>

          {/* Credentials Title */}
          <h3 className="mt-6 text-lg font-semibold text-gray-800">
            Qualifications & Experience
          </h3>

          {/* Credentials List */}
          <div className="mt-4 space-y-3 text-left">

            <p className="flex items-start gap-2 text-gray-700 text-sm sm:text-base">
              <span className="text-orange-600">✔</span>
              <span><strong>12+ Years Of Experience</strong></span>
            </p>

            <p className="flex items-start gap-2 text-gray-700 text-sm sm:text-base">
              <span className="text-orange-600">✔</span>
              <span>BDS, MDS - Conservative Dentistry & Endodontics</span>
            </p>

            <p className="flex items-start gap-2 text-gray-700 text-sm sm:text-base">
              <span className="text-orange-600">✔</span>
              <span>Implantologist (Fellowship in Implantology)</span>
            </p>

            <p className="flex items-start gap-2 text-gray-700 text-sm sm:text-base">
              <span className="text-orange-600">✔</span>
              <span>Ex Dentist - Maulana Azad Medical College, New Delhi</span>
            </p>

            <p className="flex items-start gap-2 text-gray-700 text-sm sm:text-base">
              <span className="text-orange-600">✔</span>
              <span>Senior Consultant - Max Super Speciality Hospital, New Delhi</span>
            </p>

          </div>

          {/* Stats */}
          <div className="mt-6 grid grid-cols-2 gap-4">
            
            <div className="bg-gray-50 p-4 rounded-xl text-center shadow-sm">
              <p className="text-xl font-bold text-orange-600">5000+</p>
              <p className="text-xs sm:text-sm text-gray-600">Happy Patients</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-xl text-center shadow-sm">
              <p className="text-xl font-bold text-orange-600">100%</p>
              <p className="text-xs sm:text-sm text-gray-600">Safe & Hygienic</p>
            </div>

          </div>

          {/* CTA */}
          <div className="mt-6">
            <a
                            href="https://wa.me/917011617087?text=Hello%20Doctor,%20I%20would%20like%20to%20book%20an%20appointment.%20Please%20let%20me%20know%20available%20slots."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-orange-600 text-white px-6 py-3 rounded-full shadow-lg hover:bg-orange-700 transition font-semibold"
                        >
                            Book Appointment
                        </a>
          </div>

        </div>

      </div>

    </section>
  );
};

export default About;