
import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-opacity-95 backdrop-blur-sm shadow-lg rounded-b-lg py-3 bg-ajrak bg-contain bg-center">
      <div className="container mx-auto px-5 py-5 flex items-center justify-between backdrop-blur-sm select-none shadow-lg rounded-lg ajrak-border shadow-md">
        <div className="flex items-center space-x-2">
          {/* <div className="flex items-center justify-center">
            <img src="/assets/logo.png" alt="Logo" className="rounded-full" width={50} />
          </div> */}
          <a href="/" className='hover:scale-105 hover:text-shadow-2xl text-shadow-lg  transition-colors'><span className=" font-metro-nova text-4xl text-white hover:text-dhaba">Karachi Cafe</span></a>
        </div>

        {/* Desktop menu */}
        <div className="hidden md:flex space-x-6 font-bold">
          <a href="#home" className="text-white hover:text-dhaba transition-colors">Home</a>
          <a href="#menu" className="text-white hover:text-dhaba transition-colors">Menu</a>
          <a href="#about" className="text-white hover:text-dhaba transition-colors">About Us</a>
          <a href="#contact" className="text-white hover:text-dhaba transition-colors">Contact</a>
          <a href="#promotions" className="text-white hover:text-dhaba transition-colors">Promotions</a>
        </div>

        {/* Mobile menu button */}
        <button 
          className="md:hidden text-dhaba-dark focus:outline-none" 
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu panel */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md">
          <div className="container mx-auto px-4 py-3 flex flex-col space-y-3">
            <a 
              href="#home" 
              className="text-dhaba-dark hover:text-dhaba transition-colors py-2 border-b border-gray-100"
              onClick={() => setIsOpen(false)}
            >
              Home
            </a>
            <a 
              href="#menu" 
              className="text-dhaba-dark hover:text-dhaba transition-colors py-2 border-b border-gray-100"
              onClick={() => setIsOpen(false)}
            >
              Menu
            </a>
            <a 
              href="#about" 
              className="text-dhaba-dark hover:text-dhaba transition-colors py-2 border-b border-gray-100"
              onClick={() => setIsOpen(false)}
            >
              About Us
            </a>
            <a 
              href="#contact" 
              className="text-dhaba-dark hover:text-dhaba transition-colors py-2 border-b border-gray-100"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </a>
            <a 
              href="#promotions" 
              className="text-dhaba-dark hover:text-dhaba transition-colors py-2"
              onClick={() => setIsOpen(false)}
            >
              Promotions
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
