import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, User, MessageSquare, ShoppingBag, Settings, LogOut, Save, Upload, Plus, Trash2 } from 'lucide-react';

export const EditProfile: React.FC = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  // Mock initial data
  const [profile, setProfile] = useState({
    name: 'Elena Vance',
    studioName: 'Vance Interiors',
    specialty: 'Modern Minimalist',
    location: 'Toronto, ON',
    email: 'elena@vanceinteriors.ca',
    phone: '(416) 555-0192',
    website: 'www.vanceinteriors.ca',
    bio: 'Elena Vance is an award-winning interior designer known for her clean lines and warm minimalism. With over 10 years of experience in high-end residential projects across the GTA, she creates spaces that are both beautiful and functional.',
    imageUrl: 'https://picsum.photos/id/1005/200/200'
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      alert('Profile updated successfully!');
    }, 1000);
  };

  const handleSignOut = () => {
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex relative font-sans text-neutral-900">
      {/* Sidebar */}
      <aside className="w-64 bg-neutral-900 text-white hidden md:flex flex-col sticky top-0 h-screen z-10">
        <div className="p-6 border-b border-gray-800">
          <span className="font-serif text-2xl font-bold tracking-tighter">
             51<span className="text-gold-500">designer</span>
          </span>
          <div className="mt-2 text-xs text-gray-500 uppercase tracking-widest">Partner Portal</div>
        </div>
        
        <nav className="flex-1 px-4 space-y-2 mt-8">
          <button 
            onClick={() => navigate('/dashboard')}
            className="w-full flex items-center px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded text-sm font-medium transition-colors border-l-4 border-transparent"
          >
            <LayoutDashboard className="h-5 w-5 mr-3" />
            Dashboard Home
          </button>
          <button 
            className="w-full flex items-center px-4 py-3 bg-gold-500/10 text-gold-500 rounded text-sm font-medium border-l-4 border-gold-500"
          >
            <User className="h-5 w-5 mr-3" />
            Edit Profile
          </button>
          <button 
            onClick={() => navigate('/dashboard')}
            className="w-full flex items-center px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded text-sm font-medium transition-colors border-l-4 border-transparent"
          >
            <MessageSquare className="h-5 w-5 mr-3" />
            Inquiries
          </button>
           <button 
            className="w-full flex items-center px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded text-sm font-medium transition-colors border-l-4 border-transparent"
          >
            <ShoppingBag className="h-5 w-5 mr-3" />
            Millwork Orders
          </button>
          <button 
            className="w-full flex items-center px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded text-sm font-medium transition-colors border-l-4 border-transparent"
          >
            <Settings className="h-5 w-5 mr-3" />
            Settings
          </button>
        </nav>

        <div className="p-6 border-t border-gray-800">
          <button 
            onClick={handleSignOut}
            className="flex items-center text-gray-400 hover:text-white text-sm font-medium transition-colors w-full"
          >
            <LogOut className="h-5 w-5 mr-3" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="bg-white border-b border-gray-200 px-8 py-6 flex justify-between items-center sticky top-0 z-20 shadow-sm">
          <h1 className="text-2xl font-serif font-bold text-neutral-900">Edit Profile</h1>
          <button 
            onClick={handleSave}
            disabled={isLoading}
            className="flex items-center bg-neutral-900 text-white px-6 py-2 rounded font-bold hover:bg-neutral-800 transition-colors disabled:opacity-50"
          >
            {isLoading ? 'Saving...' : <><Save className="h-4 w-4 mr-2" /> Save Changes</>}
          </button>
        </div>

        <div className="p-8 max-w-5xl mx-auto">
          <form onSubmit={handleSave} className="space-y-8">
            
            {/* Basic Info Section */}
            <div className="bg-white p-8 rounded-lg border border-gray-200 shadow-sm">
              <h2 className="text-lg font-bold mb-6 pb-2 border-b border-gray-100">Basic Information</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-200 rounded-lg bg-gray-50">
                   <img src={profile.imageUrl} alt="Profile" className="w-32 h-32 rounded-full object-cover mb-4 shadow-sm" />
                   <button type="button" className="text-sm font-bold text-gold-500 hover:text-gold-600 flex items-center">
                     <Upload className="h-4 w-4 mr-2" /> Change Photo
                   </button>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Full Name</label>
                    <input 
                      type="text" 
                      value={profile.name}
                      onChange={(e) => setProfile({...profile, name: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded focus:ring-gold-500 focus:border-gold-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Studio Name</label>
                    <input 
                      type="text" 
                      value={profile.studioName}
                      onChange={(e) => setProfile({...profile, studioName: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded focus:ring-gold-500 focus:border-gold-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Specialty</label>
                  <select 
                    value={profile.specialty}
                    onChange={(e) => setProfile({...profile, specialty: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded focus:ring-gold-500 focus:border-gold-500"
                  >
                    <option>Modern Minimalist</option>
                    <option>Luxury Residential</option>
                    <option>Commercial</option>
                    <option>Hospitality</option>
                    <option>Sustainable Design</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Location</label>
                  <input 
                    type="text" 
                    value={profile.location}
                    onChange={(e) => setProfile({...profile, location: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded focus:ring-gold-500 focus:border-gold-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Email Address</label>
                  <input 
                    type="email" 
                    value={profile.email}
                    onChange={(e) => setProfile({...profile, email: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded focus:ring-gold-500 focus:border-gold-500"
                  />
                </div>

                <div>
                   <label className="block text-sm font-bold text-gray-700 mb-1">Website</label>
                   <input 
                     type="text" 
                     value={profile.website}
                     onChange={(e) => setProfile({...profile, website: e.target.value})}
                     className="w-full p-3 border border-gray-300 rounded focus:ring-gold-500 focus:border-gold-500"
                   />
                </div>
              </div>

              <div className="mt-6">
                <label className="block text-sm font-bold text-gray-700 mb-1">Bio</label>
                <textarea 
                  rows={4}
                  value={profile.bio}
                  onChange={(e) => setProfile({...profile, bio: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded focus:ring-gold-500 focus:border-gold-500"
                ></textarea>
                <p className="text-xs text-gray-500 mt-1">Brief description of your design philosophy and experience.</p>
              </div>
            </div>

            {/* Projects Section (Mock) */}
            <div className="bg-white p-8 rounded-lg border border-gray-200 shadow-sm">
              <div className="flex justify-between items-center mb-6 pb-2 border-b border-gray-100">
                <h2 className="text-lg font-bold">Portfolio Projects</h2>
                <button type="button" className="text-sm font-bold text-gold-500 hover:text-gold-600 flex items-center">
                  <Plus className="h-4 w-4 mr-1" /> Add Project
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="relative group rounded overflow-hidden border border-gray-200">
                   <img src="https://picsum.photos/id/12/800/600" alt="Project" className="w-full h-48 object-cover" />
                   <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
                     <button type="button" className="bg-white text-neutral-900 px-3 py-1 rounded text-xs font-bold">Edit</button>
                     <button type="button" className="bg-red-500 text-white px-3 py-1 rounded text-xs font-bold">Delete</button>
                   </div>
                   <div className="p-3 bg-white">
                     <div className="font-bold text-sm">Yorkville Penthouse</div>
                   </div>
                </div>
                <div className="relative group rounded overflow-hidden border border-gray-200">
                   <img src="https://picsum.photos/id/14/800/600" alt="Project" className="w-full h-48 object-cover" />
                   <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
                     <button type="button" className="bg-white text-neutral-900 px-3 py-1 rounded text-xs font-bold">Edit</button>
                     <button type="button" className="bg-red-500 text-white px-3 py-1 rounded text-xs font-bold">Delete</button>
                   </div>
                   <div className="p-3 bg-white">
                     <div className="font-bold text-sm">Muskoka Cottage</div>
                   </div>
                </div>
                <div className="border-2 border-dashed border-gray-200 rounded h-full min-h-[200px] flex flex-col items-center justify-center text-gray-400 hover:bg-gray-50 hover:text-gold-500 cursor-pointer transition-colors">
                  <Plus className="h-8 w-8 mb-2" />
                  <span className="font-bold text-sm">Add New Project</span>
                </div>
              </div>
            </div>

          </form>
        </div>
      </main>
    </div>
  );
};
