
import React from 'react';
import { Info } from 'lucide-react';
import { Separator } from './ui/separator';

const AboutUs = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex items-center justify-center gap-2 mb-8">
        <Info className="text-dhaba" />
        <h2 className="text-3xl font-bold text-dhaba-dark text-center">About Us</h2>
        <Info className="text-dhaba" />
      </div>
      
      <div className="flex flex-col md:flex-row gap-8 items-center">
        <div className="md:w-1/2">
          <div className="rounded-lg overflow-hidden border-4 border-dhaba/20 ajrak-border">
            <img 
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000"
              alt="Pathan Ka Hotel"
              className="w-full h-auto rounded-lg"
            />
          </div>
        </div>
        
        <div className="md:w-1/2">
          <h3 className="text-xl font-bold text-dhaba-dark mb-4">Our Story</h3>
          <p className="mb-4 text-gray-700">
            Founded in 1985, Karachi Cafe has been serving authentic desi and international blended cuisine for generations. Our recipes have been passed down through family members, preserving the traditional flavors of the region.
          </p>
          
          <h3 className="text-xl font-bold text-dhaba-dark mb-4">Our Commitment</h3>
          <p className="mb-4 text-gray-700">
            We believe in using fresh, locally-sourced ingredients to create dishes that transport you straight to the roadside dhabas of Sindh. Every paratha is hand-rolled and every cup of chai is brewed to perfection.
          </p>
          
          <div className="flex items-center space-x-4 mt-6">
            <Separator className="flex-1 h-1 ajrak-divider rounded-full" />
            <span className="text-dhaba-dark font-bold">Since 1985</span>
            <Separator className="flex-1 h-1 ajrak-divider rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
