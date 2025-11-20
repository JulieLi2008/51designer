import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Hammer, Users, Search, Star } from 'lucide-react';
import { DesignerCard } from '../components/DesignerCard';

const featuredDesigners = [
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
    projects: [{ id: 'p1', title: 'Loft', description: '', imageUrl: 'https://picsum.photos/id/10/800/600' }]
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
];

export const Home: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/id/48/1920/1080" 
            alt="Luxury Interior" 
            className="w-full h-full object-cover brightness-50"
          />
        </div>
        <div className="relative z-10 text-center max-w-4xl px-4">
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Where Visionary Design <br/> Meets Flawless Execution
          </h1>
          <p className="text-xl text-gray-200 mb-10 font-light">
            Discover elite interior designers in the GTA or join our exclusive platform to grow your business.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/browse" className="bg-white text-neutral-900 px-8 py-4 font-bold uppercase tracking-widest hover:bg-gray-100 transition-colors">
              Find a Designer
            </Link>
            <Link to="/landing" className="border-2 border-white text-white px-8 py-4 font-bold uppercase tracking-widest hover:bg-white hover:text-neutral-900 transition-colors">
              I am a Designer
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Designers */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-neutral-900 mb-4">Meet Our Curated Designers</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Hand-picked professionals delivering exceptional spaces across Ontario and beyond.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredDesigners.map(d => <DesignerCard key={d.id} designer={d} />)}
          </div>
          <div className="text-center mt-12">
             <Link to="/browse" className="inline-flex items-center text-gold-500 font-bold hover:text-gold-600">
                View All Designers <ArrowRight className="ml-2 h-5 w-5" />
             </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-neutral-900">Your Design Journey, Simplified</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center">
              <div className="bg-gray-50 p-6 rounded-full mb-6">
                <Search className="h-8 w-8 text-gold-500" />
              </div>
              <h3 className="text-xl font-bold mb-3">1. Discover</h3>
              <p className="text-gray-600 leading-relaxed">Browse portfolios from top-tier designers to find your perfect stylistic match.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-gray-50 p-6 rounded-full mb-6">
                <Users className="h-8 w-8 text-gold-500" />
              </div>
              <h3 className="text-xl font-bold mb-3">2. Connect</h3>
              <p className="text-gray-600 leading-relaxed">Engage directly with designers to discuss your vision, timeline, and budget.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-gray-50 p-6 rounded-full mb-6">
                <Hammer className="h-8 w-8 text-gold-500" />
              </div>
              <h3 className="text-xl font-bold mb-3">3. Create</h3>
              <p className="text-gray-600 leading-relaxed">Bring your project to life with our integrated high-end millwork services.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Designer CTA */}
      <section className="py-24 bg-neutral-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h2 className="font-serif text-4xl font-bold mb-6">Elevate Your Design Business</h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed max-w-md">
              Join a community dedicated to excellence. We provide the client leads, the tools, and the manufacturing support to help you thrive. Focus on design; we'll handle the rest.
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center"><CheckCircle className="h-5 w-5 text-gold-500 mr-3" /> Verified Client Leads</li>
              <li className="flex items-center"><CheckCircle className="h-5 w-5 text-gold-500 mr-3" /> Integrated Millwork Production</li>
              <li className="flex items-center"><CheckCircle className="h-5 w-5 text-gold-500 mr-3" /> Professional Portfolio Store</li>
            </ul>
            <Link to="/landing" className="bg-gold-500 text-white px-8 py-4 font-bold uppercase tracking-widest hover:bg-gold-600 transition-colors inline-block">
              Apply to Join
            </Link>
          </div>
          <div className="md:w-1/2 md:pl-12">
             <img src="https://picsum.photos/id/3/800/800" alt="Designer working" className="w-full h-auto rounded shadow-2xl opacity-90" />
          </div>
        </div>
      </section>

      {/* Millwork Integration */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center">
             <div className="md:w-1/2 pr-0 md:pr-12 mb-10 md:mb-0 order-2 md:order-1">
               <img src="https://picsum.photos/id/24/800/600" alt="Woodworking" className="w-full h-auto shadow-lg" />
             </div>
             <div className="md:w-1/2 order-1 md:order-2 mb-10 md:mb-0">
               <h4 className="text-gold-500 font-bold uppercase tracking-wider text-sm mb-2">Integrated Manufacturing</h4>
               <h2 className="font-serif text-3xl md:text-4xl font-bold text-neutral-900 mb-6">From Concept to Creation with 51 Millwork</h2>
               <p className="text-gray-600 mb-6 leading-relaxed">
                 Our platform is seamlessly integrated with our state-of-the-art millwork facility in Ontario. Offer your clients unparalleled quality and precision for custom cabinetry, furniture, and architectural elements without the headache of managing third-party vendors.
               </p>
               <button className="text-neutral-900 font-bold border-b-2 border-gold-500 pb-1 hover:text-gold-500 transition-colors">
                 Explore Our Capabilities
               </button>
             </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-neutral-900 mb-4">What Our Clients & Designers Are Saying</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 shadow-sm border border-gray-100">
              <div className="flex text-gold-500 mb-4">
                {[1,2,3,4,5].map(i => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="text-gray-600 italic mb-6">"Finding a designer who understood my vision for a sustainable home was effortless. The millwork quality is simply unmatched."</p>
              <div className="flex items-center">
                <img src="https://picsum.photos/id/64/100/100" alt="Client" className="h-10 w-10 rounded-full mr-3 object-cover" />
                <div>
                  <div className="font-bold text-sm">Jennifer M.</div>
                  <div className="text-xs text-gray-500">Homeowner, Etobicoke</div>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 shadow-sm border border-gray-100">
              <div className="flex text-gold-500 mb-4">
                {[1,2,3,4,5].map(i => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="text-gray-600 italic mb-6">"Since joining 51designer, my studio has doubled its client base. The integrated tools allow me to focus purely on creativity."</p>
              <div className="flex items-center">
                <img src="https://picsum.photos/id/91/100/100" alt="Designer" className="h-10 w-10 rounded-full mr-3 object-cover" />
                <div>
                  <div className="font-bold text-sm">David R.</div>
                  <div className="text-xs text-gray-500">Principal Designer</div>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 shadow-sm border border-gray-100">
              <div className="flex text-gold-500 mb-4">
                {[1,2,3,4,5].map(i => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="text-gray-600 italic mb-6">"The level of professionalism on this platform is refreshing. The vetting process ensures you are working with the best."</p>
              <div className="flex items-center">
                <img src="https://picsum.photos/id/65/100/100" alt="Client" className="h-10 w-10 rounded-full mr-3 object-cover" />
                <div>
                  <div className="font-bold text-sm">Michael T.</div>
                  <div className="text-xs text-gray-500">Developer, Yorkville</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};