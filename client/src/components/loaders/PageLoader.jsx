import React from 'react';
import LoadingSpinner from './LoadingSpinner';

const PageLoader = ({ text = 'Loading RestaurantOS...' }) => {
  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex flex-col items-center justify-center space-y-4">
      <LoadingSpinner size="lg" />
      <p className="text-sm font-medium text-slate-300 tracking-wide animate-pulse">{text}</p>
    </div>
  );
};

export default PageLoader;
