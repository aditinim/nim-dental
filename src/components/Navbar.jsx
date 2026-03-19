import React, { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
      
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6 md:px-10 py-4">

        {/* Logo / Clinic Name */}
        <h1 className="text-lg sm:text-xl font-bold text-gray-600">
          Nim Dental
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          <a href="#home" className="hover:text-gray-400 transition">Home</a>
          <a href="#services" className="hover:text-gray-400 transition">Services</a>
          <a href="#about" className="hover:text-gray-400 transition">About</a>
          <a href="#gallery" className="hover:text-gray-400 transition">Gallery</a>
          <a href="#contact" className="hover:text-gray-400 transition">Contact</a>
        </div>

        {/* Right CTA */}
        <div className="hidden md:block">
          <a
            href="tel:+917011617087"
            className="bg-orange-600 text-white px-4 py-2 rounded-full hover:bg-orange-700 transition"
          >
            Call Now
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white px-6 pb-4 shadow-md">
          <div className="flex flex-col gap-4 text-gray-700 font-medium">
            
            <a href="#home" onClick={() => setOpen(false)}>Home</a>
            <a href="#services" onClick={() => setOpen(false)}>Services</a>
            <a href="#about" onClick={() => setOpen(false)}>About</a>
            <a href="#gallery" onClick={() => setOpen(false)}>Gallery</a>
            <a href="#contact" onClick={() => setOpen(false)}>Contact</a>

            <a
              href="tel:+917011617087"
              className="bg-orange-600 text-white text-center py-2 rounded-full mt-2"
            >
              Call Now
            </a>

          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;