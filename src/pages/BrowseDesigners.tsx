import React, { useState } from 'react';
import { DesignerCard } from '../components/DesignerCard';
import { Filter, Search } from 'lucide-react';

const mockDesigners = [
  {
    id: '1',
    name: 'Elena Vance',
    studioName: 'Vance Interiors',
    specialty: 'Modern Minimalist',
    location: 'Toronto, ON',
    rating: 4.9,
    reviewCount: 24,
    imageUrl: 'https://picsum.photos/id/1005/100/100',
    bio: '',
    projects: [{ id: 'p1', title: 'Loft', description: '', imageUrl: 'https://picsum.photos/id/42/800/600' }]
  },
  {
    id: '2',
    name: 'Marcus Chen',
    studioName: 'Chen Design Group',
    specialty: 'Boutique Hotel',
    location: 'Oakville, ON',
    rating: 5.0,
    reviewCount: 18,
    imageUrl: 'https://picsum.photos/id/1012/100/100',
    bio: '',
    projects: [{ id: 'p2', title: 'Lobby', description: '', imageUrl: 'https://picsum.photos/id/20/800/600' }]
  },
  {
    id: '3',
    name: 'Sarah Jenkins',
    studioName: 'Haven & Home',
    specialty: 'Luxury Residential',
    location: 'Burlington, ON',
    rating: 4.8,
    reviewCount: 32,
    imageUrl: 'https://picsum.photos/id/1027/100/100',
    bio: '',
    projects: [{ id: 'p3', title: 'Living Room', description: '', imageUrl: 'https://picsum.photos/id/30/800/600' }]
  },
  {
    id: '4',
    name: 'David Ross',
    studioName: 'Ross Architecture',
    specialty: 'Commercial',
    location: 'Hamilton, ON',
    rating: 4.7,
    reviewCount: 15,
    imageUrl: 'https://picsum.photos/id/103/100/100',
    bio: '',
    projects: [{ id: 'p4', title: 'Office', description: '', imageUrl: 'https://picsum.photos/id/4/800/600' }]
  },
];

export const BrowseDesigners: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDesigners = mockDesigners.filter(d => 
    d.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    d.studioName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-bold text-neutral-900 mb-4">Find Your Designer</h1>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input 
                type="text"
                placeholder="Search by name, studio, or city..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 focus:outline-none focus:border-gold-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:w-1/4">
            <div className="bg-white p-6 border border-gray-200 sticky top-24">
              <div className="flex items-center mb-6">
                <Filter className="h-5 w-5 mr-2 text-gold-500" />
                <h3 className="font-bold text-lg">Filters</h3>
              </div>
              
              <div className="mb-6">
                <h4 className="font-semibold mb-3 text-sm uppercase tracking-wide">Specialty</h4>
                <div className="space-y-2">
                  {['Residential', 'Commercial', 'Hospitality', 'Sustainable', 'Modern'].map(type => (
                    <label key={type} className="flex items-center space-x-2 cursor-pointer">
                      <input type="checkbox" className="rounded border-gray-300 text-gold-500 focus:ring-gold-500" />
                      <span className="text-gray-600 text-sm">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                 <h4 className="font-semibold mb-3 text-sm uppercase tracking-wide">Budget Range</h4>
                 <input type="range" min="1" max="5" className="w-full accent-gold-500" />
                 <div className="flex justify-between text-xs text-gray-500 mt-1">
                   <span>$</span>
                   <span>$$$$$</span>
                 </div>
              </div>

              <button className="w-full bg-neutral-900 text-white py-2 font-bold text-sm hover:bg-neutral-800 transition-colors">
                Apply Filters
              </button>
            </div>
          </aside>

          {/* Grid Results */}
          <main className="lg:w-3/4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
              {filteredDesigners.map(d => (
                <DesignerCard key={d.id} designer={d} />
              ))}
            </div>
            {filteredDesigners.length === 0 && (
              <div className="text-center py-20">
                <p className="text-gray-500">No designers found matching your search.</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};