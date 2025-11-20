
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, MapPin, Globe, Mail, Award, Calculator } from 'lucide-react';

export const DesignerProfile: React.FC = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState<'portfolio' | 'about' | 'reviews'>('portfolio');

  // Mock data
  const designer = {
    id: id || '1',
    name: 'Elena Vance',
    studioName: 'Vance Interiors',
    specialty: 'Modern Minimalist',
    location: 'Toronto, ON',
    rating: 4.9,
    reviewCount: 24,
    imageUrl: 'https://picsum.photos/id/1005/200/200',
    bio: 'Elena Vance is an award-winning interior designer known for her clean lines and warm minimalism. With over 10 years of experience in high-end residential projects across the GTA, she creates spaces that are both beautiful and functional.',
    website: 'www.vanceinteriors.ca',
    education: 'OCAD University, B.Des. Environmental Design',
    certifications: ['ARIDO Registered', 'NCIDQ Certified'],
    projects: [
      { id: '1', title: 'Yorkville Penthouse', imageUrl: 'https://picsum.photos/id/12/800/600' },
      { id: '2', title: 'Muskoka Cottage', imageUrl: 'https://picsum.photos/id/14/800/600' },
      { id: '3', title: 'King West Loft', imageUrl: 'https://picsum.photos/id/16/800/600' },
      { id: '4', title: 'Forest Hill Kitchen', imageUrl: 'https://picsum.photos/id/18/800/600' },
    ]
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header / Cover */}
      <div className="bg-neutral-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-end justify-between">
          <div>
            <div className="flex items-center space-x-2 text-gold-500 mb-2">
              <Star className="h-5 w-5 fill-current" />
              <span className="font-bold">{designer.rating} ({designer.reviewCount} reviews)</span>
            </div>
            <h1 className="font-serif text-5xl font-bold mb-2">{designer.studioName}</h1>
            <p className="text-xl text-gray-400">{designer.specialty} Design</p>
          </div>
          <div className="mt-6 md:mt-0 flex flex-col sm:flex-row gap-4">
             <Link 
               to={`/quote/${designer.id}`}
               className="bg-white text-neutral-900 px-8 py-3 font-bold uppercase tracking-widest hover:bg-gray-200 transition-colors shadow-lg flex items-center justify-center"
             >
               <Calculator className="h-4 w-4 mr-2" /> Get Quote
             </Link>
             <button className="bg-gold-500 text-white px-8 py-3 font-bold uppercase tracking-widest hover:bg-gold-600 transition-colors shadow-lg">
               Contact Designer
             </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Main Content */}
          <div className="lg:w-2/3">
            {/* Tabs */}
            <div className="flex border-b border-gray-200 mb-8">
              {['portfolio', 'about', 'reviews'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`pb-4 px-6 text-sm font-bold uppercase tracking-wide transition-colors ${
                    activeTab === tab 
                    ? 'border-b-2 border-neutral-900 text-neutral-900' 
                    : 'text-gray-400 hover:text-gray-600'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {activeTab === 'portfolio' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {designer.projects.map((project) => (
                  <div key={project.id} className="group cursor-pointer">
                    <div className="overflow-hidden mb-3">
                      <img 
                        src={project.imageUrl} 
                        alt={project.title} 
                        className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <h3 className="font-serif text-lg font-bold">{project.title}</h3>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'about' && (
              <div className="prose max-w-none text-gray-600 leading-relaxed">
                <h3 className="font-serif text-2xl text-neutral-900 font-bold mb-4">About {designer.studioName}</h3>
                <p className="mb-6">{designer.bio}</p>
                
                <div className="bg-gray-50 p-6 mt-8">
                   <h4 className="font-bold text-neutral-900 mb-4 flex items-center"><Award className="h-5 w-5 mr-2 text-gold-500" /> Credentials</h4>
                   <ul className="space-y-2">
                     <li><strong>Education:</strong> {designer.education}</li>
                     <li><strong>Certifications:</strong> {designer.certifications.join(', ')}</li>
                   </ul>
                </div>
              </div>
            )}
            
             {activeTab === 'reviews' && (
               <div className="space-y-6">
                 <div className="border-b border-gray-100 pb-6">
                    <div className="flex items-center mb-2">
                       <div className="flex text-gold-500">
                         {[1,2,3,4,5].map(i => <Star key={i} className="h-4 w-4 fill-current" />)}
                       </div>
                       <span className="ml-2 font-bold text-sm">Amazing Transformation</span>
                    </div>
                    <p className="text-gray-600 italic">"Elena completely transformed our Rosedale home. Her attention to detail is unmatched."</p>
                    <p className="text-xs text-gray-400 mt-2">- James P., Oct 2023</p>
                 </div>
                 <div className="border-b border-gray-100 pb-6">
                    <div className="flex items-center mb-2">
                       <div className="flex text-gold-500">
                         {[1,2,3,4,5].map(i => <Star key={i} className="h-4 w-4 fill-current" />)}
                       </div>
                       <span className="ml-2 font-bold text-sm">Professional & Creative</span>
                    </div>
                    <p className="text-gray-600 italic">"A pleasure to work with. The millwork integration was seamless."</p>
                    <p className="text-xs text-gray-400 mt-2">- Sarah L., Aug 2023</p>
                 </div>
               </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:w-1/3">
            <div className="bg-gray-50 p-8 sticky top-24">
              <div className="text-center mb-6">
                <img 
                  src={designer.imageUrl} 
                  alt={designer.name} 
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-white shadow-sm"
                />
                <h2 className="font-serif text-xl font-bold">{designer.name}</h2>
                <p className="text-sm text-gray-500">{designer.studioName}</p>
              </div>

              <div className="space-y-4 text-sm text-gray-600 mb-8">
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-3 text-gold-500" />
                  {designer.location}
                </div>
                <div className="flex items-center">
                  <Globe className="h-4 w-4 mr-3 text-gold-500" />
                  <a href={`https://${designer.website}`} className="hover:text-neutral-900 transition-colors">{designer.website}</a>
                </div>
                <div className="flex items-center">
                  <Mail className="h-4 w-4 mr-3 text-gold-500" />
                  <span className="text-gray-400">Contact for email</span>
                </div>
              </div>
              
              <Link 
                to={`/quote/${designer.id}`}
                className="block w-full text-center bg-white border-2 border-neutral-900 text-neutral-900 py-3 mb-4 font-bold uppercase tracking-wide hover:bg-neutral-900 hover:text-white transition-colors flex items-center justify-center"
              >
                <Calculator className="h-4 w-4 mr-2" /> Instant Quote
              </Link>

              <form className="space-y-4">
                <h3 className="font-bold text-neutral-900 mb-2">Send a Message</h3>
                <input type="text" placeholder="Your Name" className="w-full px-4 py-2 border border-gray-200 focus:outline-none focus:border-gold-500 bg-white" />
                <input type="email" placeholder="Your Email" className="w-full px-4 py-2 border border-gray-200 focus:outline-none focus:border-gold-500 bg-white" />
                <textarea placeholder="Tell us about your project..." rows={4} className="w-full px-4 py-2 border border-gray-200 focus:outline-none focus:border-gold-500 bg-white"></textarea>
                <button className="w-full bg-neutral-900 text-white py-3 font-bold uppercase tracking-wide hover:bg-neutral-800 transition-colors">
                  Send Inquiry
                </button>
              </form>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
