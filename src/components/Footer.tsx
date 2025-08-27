
import React from 'react';
import { Facebook, Instagram, Twitter, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-dhaba-dark py-3 overflow-hidden rounded-t-lg shadow-lg bg-ajrak bg-contain bg-opacity-70 bg-center">
      <div className="container m-3 p-6 rounded-lg ajrak-border backdrop-blur-sm shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <a href="/"><h3 className="font-metro-nova text-4xl mb-4 text-white hover:text-dhaba">Karachi Cafe</h3></a>
            <p className="text-white mb-2 flex"><MapPin className='w-5 h-5 mr-2'/> 123 Food Street, Karachi, Pakistan</p>
          </div>
          
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Hours</h3>
            <p className="text-white mb-2">Monday to Sunday</p>
            <p className="text-white mb-2">7:00 AM - 11:00 PM</p>
          </div>
          
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Connect With Us</h3>
            <div className="flex gap-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-dhaba hover:animate-bounce transition-colors">
                <Facebook size={24} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-dhaba hover:animate-bounce transition-colors">
                <Instagram size={24} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-dhaba hover:animate-bounce transition-colors">
                <Twitter size={24} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-dhaba/10 mt-8 pt-6 text-center">
          <p className="text-white mb-2">© {new Date().getFullYear()} Pathan Ka Hotel. All rights reserved.&nbsp;<span>Build with<span className="text-red-500 font-semibold text-3xl px-1 animate-pulse">
            &#9825;
          </span>
          by &nbsp;
          <a
            href="https://hamza-zaidi-portfolio-jade.vercel.app/"
            className="underline underline-offset-4 decoration-wavy hover:invert font-semibold decoration-dhaba hover:decoration-red-500"
            target={"_blank"}
          >Hamza Zaidi
          </a></span></p>
          <p className="text-white text-sm">Bringing authentic dhaba experience since 1985. </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
