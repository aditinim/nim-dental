import React from "react";

const items = [
  "12+ Years Experience",
  "5000+ Happy Patients",
  "Pain-Free Treatment",
  "Modern Equipment",
  "Expert Dentists",
  "Advanced Technology",
];

const StatsBar = () => {
  return (
    <div className="bg-black text-white overflow-hidden py-6">
      
      <div className="flex whitespace-nowrap animate-scroll gap-10">
        
        {/* Duplicate content for infinite effect */}
        {[...items, ...items].map((item, index) => (
          <span
            key={index}
            className="text-sm sm:text-base font-medium"
          >
            • {item}
          </span>
        ))}

      </div>

    </div>
  );
};

export default StatsBar;