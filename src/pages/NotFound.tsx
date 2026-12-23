import React from 'react';
import { Link } from 'react-router-dom';
import { Coffee } from 'lucide-react';
import { useSeo } from '../utils/seo';

const NotFound: React.FC = () => {
  useSeo({
    title: 'Page Not Found',
    description: 'This page could not be found. Browse commercial coffee machines, grinders and service pages at Coffee Machines Hub.',
    noindex: true,
  });
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-nomad-paper text-center px-6 pt-24 pb-24">
      <div className="bg-gray-100 p-6 rounded-full mb-6">
        <Coffee size={48} className="text-gray-400" />
      </div>
      <h1 className="text-4xl md:text-6xl font-serif font-bold text-nomad-black mb-4">Page Not Found</h1>
      <p className="text-gray-500 max-w-md mb-10 leading-relaxed">
        The page you are looking for might have been moved, deleted, or never existed.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link to="/" className="bg-nomad-black text-white px-8 py-4 rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:bg-nomad-gold">Return Home</Link>
        <Link to="/shop" className="border border-nomad-black/20 px-8 py-4 rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:border-nomad-gold">Shop equipment</Link>
        <Link to="/services" className="border border-nomad-black/20 px-8 py-4 rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:border-nomad-gold">Services</Link>
      </div>
    </div>
  );
};

export default NotFound;
