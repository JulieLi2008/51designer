
import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Plus, Minus, Search, Calculator, Package, CheckCircle, Save, User } from 'lucide-react';
import { CATALOG_DATA } from '../data/catalogData';
import { Product, QuoteCartItem } from '../types';
import { useNavigate } from 'react-router-dom';

// Mock Designers for selection
const DESIGNERS = [
  { id: '1', name: 'Elena Vance (Vance Interiors)' },
  { id: '2', name: 'Marcus Chen (Chen Design Group)' },
  { id: '3', name: 'Sarah Jenkins (Haven & Home)' },
];

// Categories matching the screenshot
const COMBO_CATEGORIES = [
  'Color Partical', 'Grace MDF', 'Grace Solid', 'High Gloss', 
  'Painting-MDF', 'Painting-Solid', 'Solid Stain', 'Thermofoil', 'Vanity'
];

// Cabinet Styles Grouping
const CABINET_STYLES = [
  {
    group: 'Particle',
    items: [
      'WPS White Particle Door',
      'WPS Color Particle Door',
      'CHPS Color Particle Door'
    ]
  },
  {
    group: 'Thermofoil',
    items: [
      'WPS White Thermofoil Door',
      'WPS Color Thermofoil Door'
    ]
  },
  {
    group: 'Painting',
    items: [
      'WPS MDF Painting Door',
      'WPS Solid Painting Door',
      'CHPS Solid Painting Door',
      'CHPS MDF Painting Door',
      'PPS MDF Painting Door',
      'PPS Solid Painting Door'
    ]
  },
  {
    group: 'Grace',
    items: [
      'WPS MDF Grace Door',
      'CHPS MDF Grace Door',
      'PPS MDF Grace Door',
      'PPS Solid Grace Door'
    ]
  },
  {
    group: 'Highgloss',
    items: [
      'WPS Highgloss Door'
    ]
  }
];

// Mock Combo Data
const MOCK_COMBOS = [
  { 
    id: 'c1', 
    name: 'Mocha Cherry', 
    type: 'Color Partical', 
    image: 'https://images.unsplash.com/photo-1556912173-3db996ea0622?auto=format&fit=crop&w=600&q=80', 
    description: 'Warm, rich wood tones with modern hardware.',
    basePrice: 4500
  },
  { 
    id: 'c2', 
    name: 'Fifty Shades of Grey', 
    type: 'Color Partical', 
    image: 'https://images.unsplash.com/photo-1556909212-d5b604d0c90d?auto=format&fit=crop&w=600&q=80',
    description: 'Contemporary grey flat-panel cabinetry.',
    basePrice: 4800
  },
  { 
    id: 'c3', 
    name: 'Captiva Maple', 
    type: 'Color Partical', 
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=600&q=80',
    description: 'Light, airy maple finish for a natural look.',
    basePrice: 4600
  }
];

export const QuoteCalculator: React.FC = () => {
  const navigate = useNavigate();

  // Header State
  const [selectedDesigner, setSelectedDesigner] = useState('');

  // Client Info State
  const [clientInfo, setClientInfo] = useState({
    referral: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    province: 'ON',
    postalCode: '',
    homePhone: '',
    cellPhone: '',
    email: '',
    shippingSame: true,
    note: ''
  });

  // Selection State
  const [openSection, setOpenSection] = useState<string>('Client Info');
  const [activeComboTab, setActiveComboTab] = useState('Color Partical');
  const [selectedCombo, setSelectedCombo] = useState<string>('');
  const [selectedCabinetStyle, setSelectedCabinetStyle] = useState<string>('');
  
  // Catalog Filters
  const [cabinetSearch, setCabinetSearch] = useState('');

  // Cart State
  const [cartItems, setCartItems] = useState<QuoteCartItem[]>([]);
  const [discount, setDiscount] = useState('');
  const [pointsId, setPointsId] = useState('');
  const [redeemPoints, setRedeemPoints] = useState('');
  const [redeemAmount, setRedeemAmount] = useState('');

  // Helper to toggle sections
  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? '' : section);
  };

  // Add to Cart
  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  // Select functions
  const selectCombo = (comboId: string) => {
    setSelectedCombo(comboId);
  };

  const selectCabinetStyle = (style: string) => {
    setSelectedCabinetStyle(style);
    // Auto-open next logical section in a real app
  };

  // Remove/Update Cart
  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, quantity: Math.max(0, item.quantity + delta) };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const total = cartItems.reduce((sum, item) => sum + ((item.price || 0) * item.quantity), 0);
  const finalTotal = total - (Number(discount) || 0) - (Number(redeemAmount) || 0);

  // Filtered Data for Sections
  const cabinets = CATALOG_DATA.filter(p => p.category === 'Cabinets' && p.name.toLowerCase().includes(cabinetSearch.toLowerCase()));
  
  // Generic filter for other placeholders
  const getProductsByCategory = (cat: string) => CATALOG_DATA.filter(p => p.category === cat);

  const displayedCombos = MOCK_COMBOS.filter(c => c.type === activeComboTab);

  const handleSave = () => {
    if (!selectedDesigner) {
      alert('Please select a designer first.');
      return;
    }
    alert('Quote Saved! It has been sent to your selected designer.');
    navigate('/catalog');
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-sm text-gray-800">
      {/* Top Bar: Designer Selection */}
      <div className="bg-neutral-900 text-white px-6 py-4 shadow-md sticky top-0 z-20">
        <div className="flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto w-full">
           <div className="flex items-center mb-2 md:mb-0">
             <Calculator className="h-5 w-5 mr-2 text-gold-500" />
             <h1 className="text-lg font-bold">Create New Quote</h1>
           </div>
           <div className="flex items-center w-full md:w-auto">
             <span className="mr-3 text-gray-400 text-sm whitespace-nowrap">Select Designer:</span>
             <select 
               className="bg-white text-neutral-900 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-gold-500 w-full md:w-64 font-medium"
               value={selectedDesigner}
               onChange={(e) => setSelectedDesigner(e.target.value)}
             >
               <option value="">-- Choose a Designer --</option>
               {DESIGNERS.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
             </select>
           </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row h-full max-w-screen-2xl mx-auto">
        
        {/* Left Column: Main Form Area */}
        <div className="flex-1 p-4 lg:p-6 space-y-4 overflow-y-auto">
          
          {/* Section: Client Info */}
          <div className="bg-white border border-gray-300 rounded shadow-sm overflow-hidden">
             <div 
               className="bg-gray-50 px-4 py-3 border-b border-gray-200 flex justify-between items-center cursor-pointer hover:bg-gray-100 transition-colors"
               onClick={() => toggleSection('Client Info')}
             >
               <h2 className="font-bold text-gray-700 text-base">Client Info</h2>
               {openSection === 'Client Info' ? <ChevronUp className="h-4 w-4 text-gray-500" /> : <ChevronDown className="h-4 w-4 text-gray-500" />}
             </div>
             
             {openSection === 'Client Info' && (
               <div className="p-6">
                 <div className="mb-4">
                    <label className="block font-bold text-gray-700 mb-1 text-xs uppercase">Referral</label>
                    <input type="text" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-blue-500" placeholder="Referral" value={clientInfo.referral} onChange={e => setClientInfo({...clientInfo, referral: e.target.value})} />
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                    {/* Left Column Fields */}
                    <div className="space-y-4">
                      <div>
                        <label className="block font-bold text-gray-700 mb-1 text-xs uppercase">First Name</label>
                        <input type="text" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-blue-500" placeholder="First Name" value={clientInfo.firstName} onChange={e => setClientInfo({...clientInfo, firstName: e.target.value})} />
                      </div>
                      <div>
                        <label className="block font-bold text-gray-700 mb-1 text-xs uppercase">Last Name</label>
                        <input type="text" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-blue-500" placeholder="Last Name" value={clientInfo.lastName} onChange={e => setClientInfo({...clientInfo, lastName: e.target.value})} />
                      </div>
                      <div>
                        <label className="block font-bold text-gray-700 mb-1 text-xs uppercase">Home Phone</label>
                        <input type="text" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-blue-500" placeholder="Home Phone" value={clientInfo.homePhone} onChange={e => setClientInfo({...clientInfo, homePhone: e.target.value})} />
                      </div>
                      <div>
                        <label className="block font-bold text-gray-700 mb-1 text-xs uppercase">Cell Phone</label>
                        <input type="text" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-blue-500" placeholder="Cell Phone" value={clientInfo.cellPhone} onChange={e => setClientInfo({...clientInfo, cellPhone: e.target.value})} />
                      </div>
                    </div>

                    {/* Right Column Fields */}
                    <div className="space-y-4">
                      <div>
                        <label className="block font-bold text-gray-700 mb-1 text-xs uppercase">Address</label>
                        <input type="text" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-blue-500" placeholder="Address" value={clientInfo.address} onChange={e => setClientInfo({...clientInfo, address: e.target.value})} />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block font-bold text-gray-700 mb-1 text-xs uppercase">Province</label>
                            <input type="text" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-blue-500 bg-gray-50" placeholder="ON" value={clientInfo.province} readOnly />
                        </div>
                        <div>
                             <label className="block font-bold text-gray-700 mb-1 text-xs uppercase">City</label>
                            <input type="text" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-blue-500" placeholder="City" value={clientInfo.city} onChange={e => setClientInfo({...clientInfo, city: e.target.value})} />
                        </div>
                      </div>
                      <div>
                        <label className="block font-bold text-gray-700 mb-1 text-xs uppercase">Postal Code</label>
                        <input type="text" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-blue-500" placeholder="Postal Code" value={clientInfo.postalCode} onChange={e => setClientInfo({...clientInfo, postalCode: e.target.value})} />
                      </div>
                      <div>
                        <label className="block font-bold text-gray-700 mb-1 text-xs uppercase">Email</label>
                        <input type="email" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-blue-500" placeholder="Email" value={clientInfo.email} onChange={e => setClientInfo({...clientInfo, email: e.target.value})} />
                      </div>
                    </div>
                 </div>

                 <div className="mt-6 border-t border-gray-100 pt-4">
                   <div className="flex items-center gap-6 mb-4">
                     <span className="font-bold text-gray-700 text-xs uppercase">Shipping Address</span>
                     <div className="flex gap-4">
                         <label className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="shipping" checked={clientInfo.shippingSame} onChange={() => setClientInfo({...clientInfo, shippingSame: true})} className="text-blue-600" />
                        <span className="text-sm">Same as Client</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="shipping" checked={!clientInfo.shippingSame} onChange={() => setClientInfo({...clientInfo, shippingSame: false})} className="text-blue-600" />
                        <span className="text-sm">Different from Client</span>
                        </label>
                     </div>
                   </div>

                   <div>
                     <label className="block font-bold text-gray-700 mb-1 text-xs uppercase">Note/Prefered installation Date</label>
                     <input type="text" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-blue-500" placeholder="Notes..." value={clientInfo.note} onChange={e => setClientInfo({...clientInfo, note: e.target.value})} />
                   </div>

                   <button 
                      className="mt-6 bg-white border border-gray-300 text-gray-700 px-6 py-2 rounded font-medium text-sm hover:bg-gray-50 transition-colors"
                      onClick={() => toggleSection('Select Combo')}
                   >
                     Continue
                   </button>
                 </div>
               </div>
             )}
          </div>

          {/* Section: Select Combo */}
          <div className="bg-white border border-gray-300 rounded shadow-sm overflow-hidden">
             <div 
               className="bg-gray-50 px-4 py-3 border-b border-gray-200 flex justify-between items-center cursor-pointer hover:bg-gray-100 transition-colors"
               onClick={() => toggleSection('Select Combo')}
             >
               <h2 className="font-bold text-gray-700 text-base flex items-center">
                 Select Combo
                 {selectedCombo && <span className="ml-2 text-xs font-normal text-green-600 flex items-center bg-green-50 px-2 py-0.5 rounded-full"><CheckCircle className="h-3 w-3 mr-1" /> Selected</span>}
               </h2>
               {openSection === 'Select Combo' ? <ChevronUp className="h-4 w-4 text-gray-500" /> : <ChevronDown className="h-4 w-4 text-gray-500" />}
             </div>

             {openSection === 'Select Combo' && (
               <div className="p-4">
                 {/* Combo Tabs */}
                 <div className="flex flex-wrap border-b border-gray-200 mb-6 gap-1">
                   {COMBO_CATEGORIES.map(cat => (
                     <button 
                       key={cat}
                       className={`px-4 py-2 text-xs font-medium rounded-t-md transition-all ${activeComboTab === cat ? 'bg-white border border-gray-200 border-b-white text-blue-600 -mb-px z-10 shadow-sm' : 'bg-gray-50 text-gray-500 hover:text-gray-700 hover:bg-gray-100'}`}
                       onClick={() => setActiveComboTab(cat)}
                     >
                       {cat}
                     </button>
                   ))}
                 </div>
                 
                 {/* Combo Grid */}
                 <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {displayedCombos.length > 0 ? displayedCombos.map(combo => (
                      <div 
                        key={combo.id} 
                        className={`group border rounded-lg cursor-pointer overflow-hidden transition-all duration-200 ${selectedCombo === combo.id ? 'ring-2 ring-blue-500 shadow-md' : 'hover:shadow-lg border-gray-200'}`}
                        onClick={() => selectCombo(combo.id)}
                      >
                         <div className="h-48 overflow-hidden bg-gray-100 relative">
                           <img src={combo.image} alt={combo.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                           {selectedCombo === combo.id && (
                             <div className="absolute inset-0 bg-blue-900/20 flex items-center justify-center">
                               <div className="bg-white p-2 rounded-full shadow-lg">
                                 <CheckCircle className="h-6 w-6 text-blue-600" />
                               </div>
                             </div>
                           )}
                         </div>
                         <div className="p-4 bg-white text-center">
                           <h3 className="font-serif font-bold text-gray-900 text-lg mb-1">{combo.name}</h3>
                         </div>
                      </div>
                    )) : (
                      <div className="col-span-3 text-center py-12 bg-gray-50 rounded-lg border border-dashed border-gray-300 text-gray-400">
                        No combos available for this category yet.
                      </div>
                    )}
                 </div>
               </div>
             )}
          </div>

          {/* Section: Select Cabinet Style */}
          <div className="bg-white border border-gray-300 rounded shadow-sm overflow-hidden">
             <div 
               className="bg-gray-50 px-4 py-3 border-b border-gray-200 flex justify-between items-center cursor-pointer hover:bg-gray-100 transition-colors"
               onClick={() => toggleSection('Select Cabinet Style')}
             >
               <h2 className="font-bold text-gray-700 text-base flex items-center">
                   Select Cabinet Style
                   {selectedCabinetStyle && <span className="ml-2 text-xs font-normal text-green-600 flex items-center bg-green-50 px-2 py-0.5 rounded-full"><CheckCircle className="h-3 w-3 mr-1" /> {selectedCabinetStyle}</span>}
               </h2>
               {openSection === 'Select Cabinet Style' ? <ChevronUp className="h-4 w-4 text-gray-500" /> : <ChevronDown className="h-4 w-4 text-gray-500" />}
             </div>
             
             {openSection === 'Select Cabinet Style' && (
               <div className="p-4">
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {CABINET_STYLES.map(group => (
                        <div key={group.group} className="border border-gray-200 rounded p-4 bg-gray-50">
                            <h3 className="font-bold text-gray-900 border-b border-gray-200 pb-2 mb-3 uppercase text-xs">{group.group}</h3>
                            <ul className="space-y-2">
                                {group.items.map(item => (
                                    <li 
                                        key={item} 
                                        className={`text-sm cursor-pointer hover:text-blue-600 flex items-center ${selectedCabinetStyle === item ? 'text-blue-600 font-bold' : 'text-gray-600'}`}
                                        onClick={() => selectCabinetStyle(item)}
                                    >
                                        <div className={`w-3 h-3 rounded-full border mr-2 flex items-center justify-center ${selectedCabinetStyle === item ? 'border-blue-600' : 'border-gray-400'}`}>
                                            {selectedCabinetStyle === item && <div className="w-1.5 h-1.5 rounded-full bg-blue-600"></div>}
                                        </div>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                 </div>
               </div>
             )}
          </div>

          {/* Section: Select Cabinets (Grid) */}
          <div className="bg-white border border-gray-300 rounded shadow-sm overflow-hidden">
             <div 
               className="bg-gray-50 px-4 py-3 border-b border-gray-200 flex justify-between items-center cursor-pointer hover:bg-gray-100 transition-colors"
               onClick={() => toggleSection('Select Cabinets')}
             >
               <h2 className="font-bold text-gray-700 text-base">Select Cabinets</h2>
               {openSection === 'Select Cabinets' ? <ChevronUp className="h-4 w-4 text-gray-500" /> : <ChevronDown className="h-4 w-4 text-gray-500" />}
             </div>
             
             {openSection === 'Select Cabinets' && (
               <div className="p-4">
                 <div className="mb-4 relative">
                   <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                   <input 
                      type="text" 
                      className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500" 
                      placeholder="Search Cabinets (e.g. Base, Upper, Pantry)"
                      value={cabinetSearch}
                      onChange={(e) => setCabinetSearch(e.target.value)}
                   />
                 </div>
                 <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                   {cabinets.map(cab => (
                     <div key={cab.id} className="border rounded hover:shadow-md bg-white flex flex-col transition-shadow">
                        <div className="h-32 overflow-hidden p-2 flex items-center justify-center bg-white">
                          <img src={cab.imageUrl} alt={cab.name} className="max-h-full max-w-full object-contain" />
                        </div>
                        <div className="p-2 border-t border-gray-100 flex-1 flex flex-col justify-between bg-gray-50">
                          <div>
                            <div className="text-[10px] text-gray-500 uppercase tracking-wide">{cab.sku}</div>
                            <div className="font-bold text-sm leading-tight mb-2 text-gray-800">{cab.name}</div>
                          </div>
                          <div className="flex justify-between items-center mt-2">
                            <span className="font-bold text-blue-600">${cab.price}</span>
                            <button onClick={() => addToCart(cab)} className="bg-neutral-900 text-white p-1.5 rounded hover:bg-gold-500 transition-colors">
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                     </div>
                   ))}
                 </div>
               </div>
             )}
          </div>
          
          {/* Placeholder Sections for Full Form Completion */}
          {['Select Door Style', 'Select Door Color', 'Select Countertop', 'Select Accessory', 'Select Hardware', 'Select Service', 'Other Products'].map(section => (
              <div key={section} className="bg-white border border-gray-300 rounded shadow-sm overflow-hidden">
                <div 
                  className="bg-gray-50 px-4 py-3 border-b border-gray-200 flex justify-between items-center cursor-pointer hover:bg-gray-100 transition-colors"
                  onClick={() => toggleSection(section)}
                >
                  <h2 className="font-bold text-gray-700 text-base">{section}</h2>
                  {openSection === section ? <ChevronUp className="h-4 w-4 text-gray-500" /> : <ChevronDown className="h-4 w-4 text-gray-500" />}
                </div>
                {openSection === section && (
                   <div className="p-4 text-gray-400 italic text-center py-8">
                       Content for {section} will appear here based on previous selections.
                   </div>
                )}
              </div>
          ))}

        </div>

        {/* Right Column: Sidebar / Cart */}
        <div className="w-full lg:w-80 bg-white border-l border-gray-200 p-6 flex flex-col shadow-xl z-10 h-[calc(100vh-70px)] sticky top-[70px]">
           <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded shadow-sm mb-6 font-medium text-sm flex items-center justify-center">
             Cabinet items
           </button>

           <div className="flex-1 overflow-y-auto mb-6 max-h-[30vh] lg:max-h-none scrollbar-thin pr-2 border-b border-gray-100 pb-4">
             {cartItems.length > 0 ? (
               <div className="space-y-4">
                 {cartItems.map(item => (
                   <div key={item.id} className="flex justify-between items-start text-sm border-b border-gray-100 pb-2 last:border-0">
                     <div className="flex-1 pr-2">
                       <div className="font-bold text-gray-700 text-xs uppercase">{item.name}</div>
                       <div className="text-[10px] text-gray-500 mt-0.5">Qty: {item.quantity} x ${item.price}</div>
                     </div>
                     <div className="flex flex-col items-end">
                       <div className="font-bold mb-1 text-sm">${((item.price || 0) * item.quantity).toFixed(2)}</div>
                       <div className="flex items-center bg-gray-100 rounded scale-90 origin-right">
                         <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:text-red-500"><Minus className="h-3 w-3" /></button>
                         <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:text-green-500"><Plus className="h-3 w-3" /></button>
                       </div>
                     </div>
                   </div>
                 ))}
               </div>
             ) : (
               <div className="text-gray-400 text-center italic py-4 text-xs">No items selected</div>
             )}
           </div>

           <div className="space-y-4">
              <div className="flex justify-between items-center mb-2">
                 <span className="text-lg text-gray-700">Total:</span>
                 <span className="text-lg text-gray-900 font-normal">${finalTotal.toFixed(2)}</span>
              </div>

              <div className="relative">
                <input 
                  type="number" 
                  className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-blue-500" 
                  placeholder="Discount" 
                  value={discount}
                  onChange={e => setDiscount(e.target.value)}
                />
              </div>

              <div className="flex gap-2">
                <input 
                    type="text" 
                    className="flex-1 border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-blue-500" 
                    placeholder="Points Holder ID"
                    value={pointsId}
                    onChange={e => setPointsId(e.target.value)}
                />
                <button className="bg-gray-100 border border-gray-300 text-gray-600 px-2 py-2 text-xs hover:bg-gray-200 whitespace-nowrap">Check Balance</button>
              </div>

              <div className="space-y-2">
                <input 
                    type="text" 
                    className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-blue-500" 
                    placeholder="Redeem Points" 
                    value={redeemPoints}
                    onChange={e => setRedeemPoints(e.target.value)}
                />
                <input 
                    type="text" 
                    className="w-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:border-blue-500" 
                    placeholder="Redeem Amount" 
                    value={redeemAmount}
                    onChange={e => setRedeemAmount(e.target.value)}
                />
              </div>

              <button 
                onClick={handleSave}
                className="w-full bg-gray-200 border border-gray-300 text-gray-700 py-2 font-medium hover:bg-gray-300 transition-colors mt-4"
              >
                Save
              </button>
           </div>
        </div>

      </div>
    </div>
  );
};
