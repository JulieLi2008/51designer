
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, User } from 'lucide-react';

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center">
            <span className="font-serif text-2xl font-bold tracking-tighter text-neutral-900">
              51<span className="text-gold-500">designer</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8 items-center">
            <Link to="/browse" className={`text-sm font-medium hover:text-gold-500 transition-colors ${isActive('/browse') ? 'text-gold-500' : 'text-gray-600'}`}>
              Browse Designers
            </Link>
            <Link to="/catalog" className={`text-sm font-medium hover:text-gold-500 transition-colors ${isActive('/catalog') ? 'text-gold-500' : 'text-gray-600'}`}>
              Catalog
            </Link>
            <Link to="#" className="text-sm font-medium text-gray-600 hover:text-gold-500 transition-colors">
              How It Works
            </Link>
            <Link to="/landing" className={`text-sm font-medium hover:text-gold-500 transition-colors ${isActive('/landing') ? 'text-gold-500' : 'text-gray-600'}`}>
              For Designers
            </Link>
            
            <div className="flex items-center space-x-4 ml-4">
              <Link to="/dashboard" className="text-sm font-medium text-gray-900 hover:text-gold-500">
                Login
              </Link>
              <Link to="/landing" className="bg-neutral-900 text-white px-5 py-2.5 rounded-none text-sm font-medium hover:bg-gold-500 transition-colors">
                Join as Designer
              </Link>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-500 hover:text-gray-900 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/browse" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-gold-500 hover:bg-gray-50">
              Browse Designers
            </Link>
            <Link to="/catalog" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-gold-500 hover:bg-gray-50">
              Catalog
            </Link>
            <Link to="/landing" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-gold-500 hover:bg-gray-50">
              For Designers
            </Link>
            <Link to="/dashboard" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-gold-500 hover:bg-gray-50">
              Dashboard Demo
            </Link>
            <Link to="/landing" className="block w-full text-center mt-4 bg-neutral-900 text-white px-4 py-3 font-medium">
              Join as Designer
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
