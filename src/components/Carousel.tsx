
import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CarouselItem {
  title: string;
  description: string;
  image: string;
}

interface CarouselProps {
  items: CarouselItem[];
}

const Carousel = ({ items }: CarouselProps) => {
  const [current, setCurrent] = useState(0);
  const length = items.length;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(current => (current === length - 1 ? 0 : current + 1));
    }, 10000);
    return () => clearInterval(interval);
  }, [length]);

  const nextSlide = () => {
    setCurrent(current === length - 1 ? 0 : current + 1);
  };

  const prevSlide = () => {
    setCurrent(current === 0 ? length - 1 : current - 1);
  };

  if (!Array.isArray(items) || items.length <= 0) {
    return null;
  }

  return (
    <div className="relative h-[60vh] md:h-[70vh] w-full overflow-hidden rounded-lg">
      {/* Left arrow */}
      <button
        className="absolute top-1/2 left-4 z-10 -translate-y-1/2 p-2 bg-white/50 backdrop-blur-sm rounded-full hover:bg-white/80 transition-all"
        onClick={prevSlide}
      >
        <ChevronLeft className="w-6 h-6 text-dhaba-dark shadow-lg" />
      </button>
      
      {/* Right arrow */}
      <button
        className="absolute top-1/2 right-4 z-10 -translate-y-1/2 p-2 bg-white/50 backdrop-blur-sm rounded-full hover:bg-white/80 transition-all"
        onClick={nextSlide}
      >
        <ChevronRight className="w-6 h-6 text-dhaba-dark shadow-lg" />
      </button>

      {/* Slides */}
      <div className="flex h-full transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${current * 100}%)`}}>
        {items.map((item, index) => (
          <div key={index} className="w-full h-full flex-shrink-0 relative">
            <img 
              className="absolute inset-0 w-full h-full object-cover object-center" 
              src={item.image}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 text-white">
              <a href="#menu"><h2 className="text-2xl md:text-4xl font-bold mb-2">{item.title}</h2></a>
              <p className="text-sm md:text-base opacity-90 max-w-md">{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Indicators */}
      <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
        {items.map((_, index) => (
          <button
            key={index}
            className={`h-2 rounded-full transition-all ${
              index === current ? 'w-8 bg-white' : 'w-2 bg-white/50'
            }`}
            onClick={() => setCurrent(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel;
