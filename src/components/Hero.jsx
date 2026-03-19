import React from 'react'
import docImg from "../assets/docImg.png"

const Hero = () => {
    return (
        <section id="home" className=" bg-gradient-to-b from-orange-50 to-white px-4 sm:px-6 md:px-12 lg:px-20 py-10 md:py-16">

            <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-10 lg:gap-16">

                {/* LEFT CONTENT */}
                <div className="flex-1 text-center md:text-left">

                    <p className="inline-block bg-orange-50 text-orange-600 px-3 py-1 rounded-full text-xs sm:text-sm font-medium mb-4">
                        Trusted by 5,000+ patients
                    </p>

                    <h1 className="font-bold text-gray-900 leading-tight 
                                   text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
                        Exceptional Dental Care for Your{" "}
                        <span className="text-orange-600">Perfect Smile</span>
                    </h1>
                    <p className="text-gray-600 mt-4 
                                  text-sm sm:text-base md:text-lg 
                                  max-w-md md:max-w-lg mx-auto md:mx-0">
                        Experience world-class dental treatments with a focus on your comfort
                        and long-term oral health.
                    </p>

                    <div className="timings mt-4">
                        <p className="text-sm font-semibold text-gray-800">
                            Open Daily
                        </p>


                        <p className="text-xs sm:text-sm text-gray-600">
                            9:00 AM – 9:00 PM (Mon – Sun)
                        </p>

                        <p className="inline-block bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs sm:text-sm font-medium mb-4 mt-4">
                            0% EMI Options Available
                        </p>
                    </div>

                    <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center md:justify-start">


                        <a
                            href="https://wa.me/917011617087?text=Hello%20Doctor,%20I%20would%20like%20to%20book%20an%20appointment.%20Please%20let%20me%20know%20available%20slots."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-orange-600 text-white px-6 py-3 rounded-full shadow-lg hover:bg-orange-700 transition font-semibold"
                        >
                            Book Appointment
                        </a>


                        <button className="border border-gray-300 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full flex items-center justify-center gap-2 hover:bg-gray-100 transition text-sm sm:text-base">
                            <a href="tel:+917011617087">Call Now</a>
                        </button>
                        <button className="border border-gray-300 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full flex items-center justify-center gap-2 hover:bg-gray-100 transition text-sm sm:text-base">
                            <a href="https://wa.me/917011617087">WhatsApp</a>
                        </button>
                    </div>


                </div>

                {/* RIGHT IMAGE  */}
                <div className="flex-1 w-full">
                    <img
                        src= {docImg}
                        alt="Dental Clinic"
                        className="w-full h-[220px] sm:h-[300px] md:h-[400px] lg:h-[450px] 
                                rounded-2xl md:rounded-3xl shadow-lg md:shadow-xl 
                                   border-2 md:border-4 border-white 
                                   hover:scale-[1.02] transition duration-300 object-cover"
                    />
                </div>

            </div>
        </section>
    )
}

export default Hero