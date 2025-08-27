import React from "react";
import { Award } from "lucide-react";

const Promotions = () => {
  return (
    <div className="bg-gradient-to-r from-dhaba/10 via-dhaba/20 to-dhaba/10 ajrak-banner py-8">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-dhaba-dark text-center mb-8">
          Current Promotions
        </h2>
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 p-4 rounded-lg bg-white/90 shadow-md border border-dhaba/20">
          <div className="flex items-center gap-3">
            <Award className="text-dhaba h-10 w-10" />
            <div>
              <h3 className="text-xl font-bold text-dhaba-dark">
                Special Offer!
              </h3>
              <p className="text-gray-600">
                Buy 2 Parathas and get a complimentary chai
              </p>
            </div>
          </div>

          <div className="text-center sm:text-right">
            <span className="inline-block text-2xl font-bold text-dhaba">
              7 DAYS A WEEK
            </span>
            <p className="text-gray-600 text-sm">Valid for dine-in only</p>
          </div>
        </div>

        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 p-4 rounded-lg bg-white/90 shadow-md border border-dhaba/20 mt-3">
          <div className="flex items-center gap-3">
            <Award className="text-dhaba h-10 w-10" />
            <div>
              <h3 className="text-xl font-bold text-dhaba-dark">3 in 1 Deal</h3>
              <p className="text-gray-600">
                Buy 3 Ande wala Burgers and get 1 <b>Free</b> Burger
              </p>
            </div>
          </div>

          <div className="text-center sm:text-right">
            <span className="inline-block text-2xl font-bold text-dhaba">
              Limited time Offer
            </span>
            <p className="text-gray-600 text-sm">Valid for dine-in only</p>
          </div>
        </div>

        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 p-4 rounded-lg bg-white/90 shadow-md border border-dhaba/20 mt-3">
          <div className="flex items-center gap-3">
            <Award className="text-dhaba h-10 w-10" />
            <div>
              <h3 className="text-xl font-bold text-dhaba-dark">
                Free Delivery
              </h3>
              <p className="text-gray-600">Free Delivery for limited time</p>
            </div>
          </div>

          <div className="text-center sm:text-right">
            <span className="inline-block text-2xl font-bold text-dhaba">
              Hurry Up!
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Promotions;
