
import React, { useState } from 'react';
import { Mail } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { toast } from '@/hooks/use-toast';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // In a real app, this would call an API to save the email
    toast({
      title: "Success!",
      description: "You've been subscribed to our newsletter.",
    });
    setEmail('');
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto rounded-lg bg-white p-8 border border-muted ajrak-border shadow-sm">
        <div className="flex items-center justify-center gap-2 mb-6">
          <Mail className="text-dhaba" />
          <h2 className="text-2xl font-bold text-dhaba-dark text-center">Subscribe to Our Newsletter</h2>
        </div>
        
        <p className="text-center text-gray-600 mb-8">
          Stay updated with our latest menu items, promotions, and events.
        </p>
        
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-grow"
            required
          />
          <Button type="submit" className="bg-dhaba hover:bg-dhaba-dark">
            Subscribe
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Newsletter;
