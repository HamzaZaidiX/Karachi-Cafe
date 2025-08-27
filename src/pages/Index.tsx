
import React from 'react';
import Navbar from '@/components/Navbar';
import Carousel from '@/components/Carousel';
import Menu from '@/components/Menu';
import ContactSection from '@/components/ContactSection';
import AboutUs from '@/components/AboutUs';
import Newsletter from '@/components/Newsletter';
import Promotions from '@/components/Promotions';
import Footer from '@/components/Footer';
import { Separator } from '@/components/ui/separator';

// Sample data
const carouselItems = [
  {
    title: 'Special Pathan Chai Tea',
    description: 'Our signature tea, brewed with premium leaves, cardamom, and served in traditional clay cups.',
    image: 'https://i.ibb.co/SCHGcFk/chaitea-blur.jpg'
  },
  {
    title: 'Aloo Paratha',
    description: 'Crispy flatbread stuffed with spiced potatoes, herbs served hot with yogurt chutney.',
    image: 'https://i.ibb.co/NgtxNxq3/aloo-wala-paratha.webp'
  },
  {
    title: 'Ande Wala Paratha',
    description: 'Flaky paratha topped with beaten eggs, veggies, and spices to serve you in desi style.',
    image: 'https://i.ibb.co/FbTpzCYv/paratha.jpg'
  },
  {
    title: 'Ande Wala Burger',
    description: 'A fusion delight - spiced egg patty in a soft bun with chutney and onions.',
    image: 'https://i.ibb.co/pv3qFqjp/3539d490595deea61c9d3bb05d25b1e5.jpg'
  }
];

const menuItems = [
  {
    name: 'Saada Paratha',
    price: '50 PKR',
    image: 'https://i.ibb.co/fdk9wZBn/paratha1.webp',
    description: 'Simple flaky flatbread, served hot with yogurt chutney perfectly made to accompany your snack with chai.'
  },
  {
    name: 'Ande Wala Paratha',
    price: '100 PKR',
    image: 'https://i.ibb.co/pv3qFqjp/3539d490595deea61c9d3bb05d25b1e5.jpg',
    description: 'Paratha topped with spiced eggs, veggies (omlette) served hot with yougurt chutney.'
  },
  {
    name: 'Aloo Paratha',
    price: '100 PKR',
    image: 'https://i.ibb.co/NgtxNxq3/aloo-wala-paratha.webp',
    description: 'Stuffed with spiced potatoes and herbs with cheese wrapped in a flaky paratha served hot with yougurt chutney.'
  },
  {
    name: 'Special Pathan Chai',
    price: '50 PKR',
    image: 'https://i.ibb.co/vvZTMHZy/chai.webp',
    description: 'Our signature cardamom milk tea served hot & fresh in traditional clay cups'
  },
  {
    name: 'Chicken Paratha',
    price: '270 PKR',
    image: 'https://i.ibb.co/NgtxNxq3/aloo-wala-paratha.webp',
    description: 'Flavored with aromatic spices and tender chicken pieces wrapped in a hot flaky paratha served with yougurt chutney'
  },
  {
    name: 'Green Tea',
    price: '80 PKR',
    image: 'https://i.ibb.co/xKG0nTqN/green.jpg',
    description: 'Refreshing and light green tea with cardamom, herbs, spices and topped with lemon blended in traditional way to serve you the best'
  },
  {
    name: 'Soft Drinks',
    price: '80 PKR',
    image: 'https://i.ibb.co/jkWSL9h8/soft-drink.jpg',
    description: 'Refreshing and chilled soft drinks to complement your snacks perfectly'
  }
];

const Index = () => {
  return (
    <div className="min-h-screen bg-dhaba-background">
      <Navbar />
      
      <section id="home" className="pt-4 pb-10">
        <div className="container mx-auto px-4">
          {/* Hero section */}
          <div className="mb-8">
            <Carousel items={carouselItems} />
          </div>
          
          {/* Patterned divider */}
          <div className="my-12 h-4 ajrak-divider rounded-md" />
          
          {/* Welcome text */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-dhaba-dark mb-4">
              Welcome to <span className='font-metro-nova'>Karachi Cafe</span>
            </h1>
            <p className="text-gray-700">
              Authentic Karachi Cafe experience with traditional flavors and warm hospitality. 
              Enjoy our famous Parathas and Chai in a comfortable chilled setting.
            </p>
          </div>
        </div>
      </section>
      
      {/* Promotions section */}
      <section id="promotions">
        <Promotions />
      </section>
      
      {/* Menu section */}
      <section id="menu" className="py-10">
        <Menu items={menuItems} />
        {/* <Menu items={menuItems} /> */}

      </section>
      
      {/* Patterned divider */}
      <div className="container mx-auto px-4">
        <div className="my-12 h-4 ajrak-divider rounded-md" />
      </div>
      
      {/* About Us section */}
      <section id="about">
        <AboutUs />
      </section>
      
      {/* Patterned divider */}
      <div className="container mx-auto px-4">
        <div className="my-12 h-4 ajrak-divider rounded-md" />
      </div>
      
      {/* Contact section */}
      <section id="contact" className="pb-10">
        <ContactSection />
      </section>
      
      {/* Newsletter section */}
      <section id="newsletter" className="pb-20">
        <Newsletter />
      </section>
      
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
