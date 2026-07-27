import React from 'react';
import { Link } from 'react-router-dom';
import { Utensils, ArrowLeft } from 'lucide-react';
import Button from '../ui/Button';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 text-center">
      <div className="w-16 h-16 bg-brand-500/10 border border-brand-500/30 rounded-2xl flex items-center justify-center text-brand-400 mb-6">
        <Utensils className="w-8 h-8" />
      </div>
      <h1 className="text-6xl font-extrabold text-gradient mb-2">404</h1>
      <h2 className="text-2xl font-bold text-slate-100 mb-3">Page Not Found</h2>
      <p className="text-sm text-slate-400 max-w-md mb-8">
        The page or resource you are searching for does not exist or has been relocated within RestaurantOS.
      </p>
      <Link to="/">
        <Button icon={ArrowLeft}>Return to Home</Button>
      </Link>
    </div>
  );
};

export default NotFound;
