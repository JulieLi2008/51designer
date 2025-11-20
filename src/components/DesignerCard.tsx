import React from 'react';
import { Star, MapPin } from 'lucide-react';
import { Designer } from '../types';
import { Link } from 'react-router-dom';

interface DesignerCardProps {
  designer: Designer;
}

export const DesignerCard: React.FC<DesignerCardProps> = ({ designer }) => {
  return (
    <div className="group bg-white border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden">
      <div className="relative h-64 overflow-hidden">
        <img 
          src={designer.projects[0]?.imageUrl || 'https://picsum.photos/600/400'} 
          alt={designer.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 text-xs font-bold flex items-center shadow-sm">
          <Star className="h-3 w-3 text-gold-500 mr-1 fill-current" />
          {designer.rating}
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-serif text-lg font-bold text-neutral-900">{designer.studioName}</h3>
            <p className="text-sm text-gray-500 font-medium">{designer.name}</p>
          </div>
          <img 
            src={designer.imageUrl} 
            alt={designer.name} 
            className="h-10 w-10 rounded-full object-cover border border-gray-200"
          />
        </div>
        
        <div className="mt-4 flex items-center text-xs text-gray-500">
          <MapPin className="h-3 w-3 mr-1" />
          {designer.location}
        </div>
        
        <div className="mt-2">
           <span className="inline-block bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-none uppercase tracking-wide">
             {designer.specialty}
           </span>
        </div>

        <div className="mt-6 pt-4 border-t border-gray-100">
          <Link 
            to={`/profile/${designer.id}`} 
            className="block w-full text-center border border-neutral-900 text-neutral-900 py-2 text-sm font-bold uppercase tracking-wider hover:bg-neutral-900 hover:text-white transition-colors"
          >
            View Profile
          </Link>
        </div>
      </div>
    </div>
  );
};