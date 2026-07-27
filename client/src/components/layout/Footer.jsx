import React from 'react';

const Footer = () => {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950 py-6 text-center text-xs text-slate-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} RestaurantOS SaaS. All rights reserved.</p>
        <div className="flex space-x-6">
          <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-slate-400 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-slate-400 transition-colors">API Docs</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
