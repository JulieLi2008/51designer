import React, { useState } from 'react';
import { Check, Briefcase, DollarSign, Layout, Upload, CreditCard } from 'lucide-react';
import { Link } from 'react-router-dom';

export const DesignerLanding: React.FC = () => {
  const [step, setStep] = useState(1);

  const handleNext = () => setStep(step + 1);

  const renderStep = () => {
    switch(step) {
      case 1: 
        return (
          <div className="space-y-4 animate-fade-in">
             <h3 className="text-xl font-bold mb-4">1. Create Your Account</h3>
             <div>
               <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
               <input type="text" className="w-full p-3 border border-gray-300 focus:ring-gold-500 focus:border-gold-500" placeholder="Jane Doe" />
             </div>
             <div>
               <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
               <input type="email" className="w-full p-3 border border-gray-300 focus:ring-gold-500 focus:border-gold-500" placeholder="jane@design.com" />
             </div>
             <div>
               <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
               <input type="password" className="w-full p-3 border border-gray-300 focus:ring-gold-500 focus:border-gold-500" placeholder="••••••••" />
             </div>
             <button onClick={handleNext} className="w-full bg-neutral-900 text-white py-3 mt-4 font-bold uppercase">Next Step</button>
          </div>
        );
      case 2:
        return (
          <div className="space-y-4 animate-fade-in">
            <h3 className="text-xl font-bold mb-4">2. Professional Background</h3>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Education</label>
              <input type="text" className="w-full p-3 border border-gray-300 focus:ring-gold-500 focus:border-gold-500" placeholder="University / Degree" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Certifications (e.g., NCIDQ)</label>
              <input type="text" className="w-full p-3 border border-gray-300 focus:ring-gold-500 focus:border-gold-500" placeholder="Certifications" />
            </div>
            <div>
               <label className="block text-sm font-medium text-gray-700 mb-1">Upload Resume/CV</label>
               <div className="border-2 border-dashed border-gray-300 p-6 text-center cursor-pointer hover:bg-gray-50 transition-colors">
                 <Upload className="h-6 w-6 mx-auto text-gray-400 mb-2" />
                 <span className="text-sm text-gray-500">Click to upload or drag and drop</span>
               </div>
            </div>
            <button onClick={handleNext} className="w-full bg-neutral-900 text-white py-3 mt-4 font-bold uppercase">Next Step</button>
          </div>
        );
      case 3:
        return (
          <div className="space-y-4 animate-fade-in">
             <h3 className="text-xl font-bold mb-4">3. Studio Details</h3>
             <div>
               <label className="block text-sm font-medium text-gray-700 mb-1">Studio Name</label>
               <input type="text" className="w-full p-3 border border-gray-300 focus:ring-gold-500 focus:border-gold-500" placeholder="Jane Doe Interiors" />
             </div>
             <div>
               <label className="block text-sm font-medium text-gray-700 mb-1">Years in Business</label>
               <input type="number" className="w-full p-3 border border-gray-300 focus:ring-gold-500 focus:border-gold-500" placeholder="e.g., 5" />
             </div>
             <div>
               <label className="block text-sm font-medium text-gray-700 mb-1">Specialty</label>
               <select className="w-full p-3 border border-gray-300 focus:ring-gold-500 focus:border-gold-500">
                  <option>Residential</option>
                  <option>Commercial</option>
                  <option>Hospitality</option>
               </select>
             </div>
             <div>
               <label className="block text-sm font-medium text-gray-700 mb-1">Design Philosophy</label>
               <textarea className="w-full p-3 border border-gray-300 focus:ring-gold-500 focus:border-gold-500" rows={3} placeholder="Briefly describe your style..."></textarea>
             </div>
             <button onClick={handleNext} className="w-full bg-neutral-900 text-white py-3 mt-4 font-bold uppercase">Next Step</button>
          </div>
        );
      case 4:
        return (
          <div className="space-y-4 animate-fade-in">
             <h3 className="text-xl font-bold mb-4">4. Portfolio Upload</h3>
             <p className="text-sm text-gray-600 mb-4">Upload at least 5 images of your best work to build your gallery.</p>
             
             <div className="grid grid-cols-3 gap-4 mb-4">
               {[1,2,3,4,5,6].map(i => (
                 <div key={i} className="aspect-square bg-gray-100 border border-gray-200 flex items-center justify-center rounded cursor-pointer hover:bg-gray-200">
                   <span className="text-gray-400 text-2xl">+</span>
                 </div>
               ))}
             </div>
             
             <div className="flex items-start space-x-2 text-xs text-gray-500">
               <Check className="h-4 w-4 text-green-500" />
               <span>I confirm that I own the rights to these images.</span>
             </div>

             <button onClick={handleNext} className="w-full bg-neutral-900 text-white py-3 mt-4 font-bold uppercase">Next Step</button>
          </div>
        );
      case 5:
        return (
           <div className="space-y-4 animate-fade-in">
             <h3 className="text-xl font-bold mb-4">5. Membership Payment</h3>
             <div className="bg-gray-50 p-4 border border-gray-200 mb-4">
               <div className="flex justify-between items-center mb-2">
                 <span className="font-bold">Monthly Subscription</span>
                 <span className="font-bold text-gold-500">$100.00</span>
               </div>
               <p className="text-xs text-gray-500">Billed monthly. Cancel anytime.</p>
             </div>

             <div>
               <label className="block text-sm font-medium text-gray-700 mb-1">Card Information</label>
               <div className="relative">
                 <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                 <input type="text" className="w-full pl-10 p-3 border border-gray-300 focus:ring-gold-500 focus:border-gold-500" placeholder="0000 0000 0000 0000" />
               </div>
             </div>
             <div className="grid grid-cols-2 gap-4">
               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
                 <input type="text" className="w-full p-3 border border-gray-300 focus:ring-gold-500 focus:border-gold-500" placeholder="MM/YY" />
               </div>
               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">CVC</label>
                 <input type="text" className="w-full p-3 border border-gray-300 focus:ring-gold-500 focus:border-gold-500" placeholder="123" />
               </div>
             </div>

             <button onClick={handleNext} className="w-full bg-gold-500 text-white py-3 mt-4 font-bold uppercase hover:bg-gold-600 transition-colors">Complete Application</button>
           </div>
        );
      case 6:
        return (
          <div className="space-y-4 animate-fade-in text-center">
             <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
               <Check className="h-8 w-8 text-green-600" />
             </div>
             <h3 className="text-xl font-bold mb-2">Application Received</h3>
             <p className="text-gray-600 mb-6">Thank you for applying to 51designer! Our team will review your portfolio and background. You will receive an email within 3-5 business days.</p>
             <Link to="/" className="inline-block bg-gray-200 text-gray-800 px-6 py-3 font-bold uppercase text-sm hover:bg-gray-300 transition-colors">Return Home</Link>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Left Side - Content */}
      <div className="lg:w-1/2 bg-neutral-900 text-white p-12 lg:p-24 flex flex-col justify-center">
         <div className="max-w-lg">
           <h1 className="font-serif text-4xl lg:text-5xl font-bold mb-6">Grow Your Studio with <span className="text-gold-500">51designer</span></h1>
           <p className="text-xl text-gray-400 mb-12 font-light">Join an elite network of professionals. Access premium clients, powerful tools, and integrated manufacturing.</p>
           
           <div className="space-y-8">
              <div className="flex">
                <div className="bg-white/10 p-3 rounded h-fit mr-4">
                  <Briefcase className="h-6 w-6 text-gold-500" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Qualified Leads</h3>
                  <p className="text-gray-400 text-sm">We vet clients so you don't have to. Get inquiries from homeowners serious about design.</p>
                </div>
              </div>
              <div className="flex">
                <div className="bg-white/10 p-3 rounded h-fit mr-4">
                  <Layout className="h-6 w-6 text-gold-500" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Professional Showcase</h3>
                  <p className="text-gray-400 text-sm">A beautiful, SEO-optimized profile that acts as your digital storefront.</p>
                </div>
              </div>
              <div className="flex">
                <div className="bg-white/10 p-3 rounded h-fit mr-4">
                  <DollarSign className="h-6 w-6 text-gold-500" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Simple Pricing</h3>
                  <p className="text-gray-400 text-sm">Flat monthly fee of $100. No hidden commissions on your design fees.</p>
                </div>
              </div>
           </div>
         </div>
      </div>

      {/* Right Side - Form */}
      <div className="lg:w-1/2 bg-white p-12 lg:p-24 flex flex-col justify-center items-center">
         <div className="w-full max-w-md">
           <div className="mb-8 flex items-center justify-between">
             <h2 className="font-serif text-2xl font-bold text-neutral-900">Designer Application</h2>
             <div className="text-sm text-gray-400">Step {step} of 5</div>
           </div>
           
           <div className="h-2 bg-gray-100 w-full mb-8 rounded-full overflow-hidden">
             <div className="h-full bg-gold-500 transition-all duration-500" style={{ width: `${Math.min((step / 5) * 100, 100)}%`}}></div>
           </div>

           {renderStep()}
         </div>
      </div>
    </div>
  );
};