import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="bg-[#282828] py-16 px-4 sm:px-6 md:px-20">
      
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 lg:gap-16 items-center">

        {/* LEFT SIDE - STRONG CTA */}
        <div className="text-center md:text-left">

          <h2 className="text-3xl sm:text-4xl font-bold text-mist-50 leading-tight">
            Book Your Appointment Today
          </h2>

          <p className="mt-4 text-mist-300 text-sm sm:text-base max-w-md">
            Get expert dental care with modern equipment and a patient-first approach.
          </p>

          {/* Call CTA */}
          <a
            href="tel:+917011617087"
            className="mt-6 inline-block bg-orange-600 text-white px-6 py-3 rounded-full shadow-lg hover:bg-orange-700 transition font-semibold"
          >
            Call Now
          </a>

          {/* WhatsApp CTA */}
          <a
            href="https://wa.me/917011617087"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 block text-green-600 font-medium"
          >
            or Chat on WhatsApp →
          </a>

          {/* Info */}
          <div className="mt-8 space-y-2 text-mist-300 text-sm sm:text-base">
            <p>Ghaziabad, India</p>
            <p>9:00 AM – 9:00 PM (Mon – Sun)</p>
          </div>

        </div>

        {/* RIGHT SIDE - CLEAN FORM */}
        <div className="p-6 sm:p-8 ">

          <form className="flex flex-col gap-4">

            <input
              type="text"
              placeholder="Your Name"
              className="border bg-mist-50 border-gray-200 p-3 rounded-lg outline-none focus:ring-2 focus:ring-orange-500"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              className="border bg-mist-50 border-gray-200 p-3 rounded-lg outline-none focus:ring-2 focus:ring-orange-500"
            />

            <textarea
              placeholder="Your Message"
              rows="4"
              className="border bg-mist-50 border-gray-200 p-3 rounded-lg outline-none focus:ring-2 focus:ring-orange-500"
            ></textarea>

            <button
              type="submit"
              className="bg-orange-600 text-white py-3 rounded-lg hover:bg-orange-700 transition font-semibold"
            >
              Send Request
            </button>

          </form>

        </div>

      </div>

    </section>
  );
};

export default Contact;