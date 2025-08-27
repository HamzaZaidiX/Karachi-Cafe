
import React from 'react';
import { Button } from '@/components/ui/button';
import { MessageCirclePlus } from 'lucide-react';

interface ProductCardProps {
  name: string;
  price: string;
  image: string;
  description?: string;
}

const ProductCard = ({ name, price, image, description }: ProductCardProps) => {
  const handleOrder = () => {
    const message = `Hello! I would like to order: ${name} (${price})`;
    const whatsappUrl = `https://wa.me/+923001234567?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-w-[280px] w-[280px] bg-white rounded-xl overflow-hidden shadow-md card-shadow transition-transform hover:scale-[1.02] border border-muted ">
      <div className='h-48 w-full overflow-hidden rounded-xl'>
      <img 
        className="w-full h-full object-cover" 
        src={image} alt={name}
      /></div>
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-medium text-lg text-dhaba-dark">{name}</h3>
          <span className="bg-dhaba/10 text-dhaba px-2 py-1 rounded text-sm font-medium">{price}</span>
        </div>
        {description && (
          <p className="text-sm text-gray-600 mb-4 line-clamp-3">{description}</p>
        )}
        <Button className="w-full bg-dhaba hover:bg-dhaba-dark" onClick={handleOrder}>
        <MessageCirclePlus className='w-8 h-8 ' /> Order Now
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;
