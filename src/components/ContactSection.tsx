
import React from 'react';
import { Phone, MapPin, Clock } from 'lucide-react';

const ContactSection = () => {
  return (
    <div className="py-10 bg-dhaba-background">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-dhaba-dark text-center mb-8">Visit Us</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="bg-white rounded-lg p-6 shadow-md">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-dhaba/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-dhaba" />
                </div>
                <div>
                  <h3 className="font-medium text-dhaba-dark">Phone</h3>
                  <p className="text-gray-600">+92 300 1234567</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-dhaba/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-dhaba" />
                </div>
                <div>
                  <h3 className="font-medium text-dhaba-dark">Address</h3>
                  <p className="text-gray-600">123 Food Street, Karachi, Pakistan</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-dhaba/10 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-dhaba" />
                </div>
                <div>
                  <h3 className="font-medium text-dhaba-dark">Hours</h3>
                  <p className="text-gray-600">Open 7 AM - 11 PM, Everyday</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Map */}
          <div className="h-64 md:h-auto rounded-lg overflow-hidden shadow-md">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.23750672049!2d67.01772150000001!3d24.855736549999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e0c3136a60f%3A0x43c145a0d87b66ca!2sBurns%20Road%2C%20Karachi!5e0!3m2!1sen!2s!4v1756310993174!5m2!1sen!2s" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;
