import React from "react";

const reviews = [
  {
    name: "Rohit Sharma",
    text: "Amazing experience! The doctor was very gentle and explained everything clearly. Highly recommended.",
  },
  {
    name: "Priya Verma",
    text: "Very clean clinic and modern equipment. My treatment was completely painless.",
  },
  {
    name: "Amit Gupta",
    text: "Professional and friendly staff. Best dental care I have received so far.",
  },
  {
    name: "Neha Singh",
    text: "I was scared initially, but the doctor made me feel very comfortable. Great experience!",
  },
];

const Reviews = () => {
  return (
    <section className="bg-gradient-to-b from-orange-50 to-white py-12 sm:py-16 px-4 sm:px-6 md:px-20">
      
      <div className="max-w-7xl mx-auto text-center">

        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
          What Our Patients Say
        </h2>

        <p className="mt-3 text-gray-600 text-sm sm:text-base">
          Real experiences from our happy patients.
        </p>

        {/* Cards */}
        <div className="mt-10 flex gap-6 overflow-x-auto pb-4">

          {reviews.map((review, index) => (
            <div
              key={index}
              className="min-w-[280px] sm:min-w-[320px] bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition duration-300 text-left"
            >
              
              {/* Stars */}
              <div className="text-yellow-400 mb-3 text-lg">
                ★★★★★
              </div>

              {/* Text */}
              <p className="text-gray-600 text-sm sm:text-base">
                "{review.text}"
              </p>

              {/* Name */}
              <p className="mt-4 font-semibold text-gray-800">
                - {review.name}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default Reviews;