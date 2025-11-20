
import React, { useState, useEffect, useRef } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { LayoutDashboard, User, MessageSquare, ShoppingBag, Settings, LogOut, Eye, MousePointer, TrendingUp, Activity, X, Mail, Phone, CheckCircle, Bell, Calendar, ArrowRight, Search, CheckSquare, Square, Calculator, Download, FileText, Printer, FileStack } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { DashboardInquiry, Quote } from '../types';

// Mock Data
const data = [
  { name: 'Mon', views: 40, clicks: 24 },
  { name: 'Tue', views: 30, clicks: 13 },
  { name: 'Wed', views: 20, clicks: 9 },
  { name: 'Thu', views: 27, clicks: 39 },
  { name: 'Fri', views: 18, clicks: 48 },
  { name: 'Sat', views: 23, clicks: 38 },
  { name: 'Sun', views: 34, clicks: 43 },
];

const initialInquiries: DashboardInquiry[] = [
  { 
    id: 1, 
    clientName: 'Sarah Williams', 
    name: 'Sarah Williams', // Keep legacy name field for compatibility if needed
    email: 'sarah.w@example.com',
    phone: '(416) 555-0123',
    message: 'Interested in a full home renovation for my 1920s craftsman in Rosedale.', 
    date: '2 hours ago', 
    status: 'New' 
  },
  { 
    id: 2, 
    clientName: 'Michael Brown',
    name: 'Michael Brown',
    email: 'm.brown@test.com',
    phone: '(647) 555-0987',
    message: 'Looking for custom millwork for my kitchen in Oakville.', 
    date: '1 day ago', 
    status: 'Contacted' 
  },
];

const MOCK_QUOTES: Quote[] = [
  { id: 'Q-1023', clientName: 'Jennifer Lopez', designerId: '1', date: '2023-10-24', total: 15400, status: 'Draft', itemsCount: 12 },
  { id: 'Q-1024', clientName: 'David Kim', designerId: '1', date: '2023-10-25', total: 8750, status: 'Submitted', itemsCount: 8 },
  { id: 'Q-1025', clientName: 'Robert Chen', designerId: '1', date: '2023-10-26', total: 22100, status: 'In Production', itemsCount: 24 },
];

const potentialLeadNames = [
  "James Wilson", "Linda Martinez", "Robert Chen", "Patricia O'Neil", "David Kim", "Jennifer Lopez", "Arthur Morgan", "Sadie Adler"
];

const potentialMessages = [
  "Hi, I love your portfolio. Are you available for a consultation?",
  "We are looking to renovate our master bathroom and closet.",
  "Do you work with commercial clients? We have an office space in Midtown.",
  "I'm interested in custom millwork for a library room.",
  "Can you send me your rate card for a full home design?"
];

// Component to animate numbers when they change
const AnimatedMetric = ({ value }: { value: number }) => {
  const [highlight, setHighlight] = useState(false);
  const prevValue = useRef(value);

  useEffect(() => {
    if (value > prevValue.current) {
      setHighlight(true);
      const timer = setTimeout(() => setHighlight(false), 800); // Highlight for 800ms
      prevValue.current = value;
      return () => clearTimeout(timer);
    }
  }, [value]);

  return (
    <span className={`text-3xl font-bold tabular-nums transition-all duration-500 ${highlight ? 'text-green-600 scale-110 inline-block' : 'text-neutral-900'}`}>
      {value.toLocaleString()}
    </span>
  );
};

export const DesignerDashboard: React.FC = () => {
  const navigate = useNavigate();
  
  // View State
  const [activeView, setActiveView] = useState<'dashboard' | 'quotes' | 'inquiries'>('dashboard');

  // State for real-time metrics
  const [metrics, setMetrics] = useState({
    views: 1248,
    clicks: 482,
    leads: 15
  });

  // State for inquiries and modal
  const [inquiries, setInquiries] = useState<DashboardInquiry[]>(initialInquiries);
  const [selectedInquiry, setSelectedInquiry] = useState<DashboardInquiry | null>(null);
  const [inquirySearchTerm, setInquirySearchTerm] = useState('');
  
  // State for Quotes
  const [quotes, setQuotes] = useState<Quote[]>(MOCK_QUOTES);

  // State for bulk selection
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  
  // State for toast notification
  const [toast, setToast] = useState<{show: boolean, message: string}>({ show: false, message: '' });

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      const viewIncrease = Math.random() > 0.3 ? Math.floor(Math.random() * 3) + 1 : 0;
      const clickIncrease = Math.random() > 0.6 ? Math.floor(Math.random() * 2) + 1 : 0;
      const isNewLead = Math.random() > 0.95; // Reduced freq for demo
      
      setMetrics(prev => ({
        views: prev.views + viewIncrease,
        clicks: prev.clicks + clickIncrease,
        leads: prev.leads + (isNewLead ? 1 : 0)
      }));

      if (isNewLead) {
        const name = potentialLeadNames[Math.floor(Math.random() * potentialLeadNames.length)];
        const message = potentialMessages[Math.floor(Math.random() * potentialMessages.length)];
        
        const newInquiry: DashboardInquiry = {
          id: Date.now(),
          clientName: name,
          name: name,
          email: `${name.toLowerCase().replace(' ', '.')}@example.com`,
          phone: '(416) 555-' + Math.floor(1000 + Math.random() * 9000),
          message: message,
          date: 'Just now',
          status: 'New'
        };

        setInquiries(prev => [newInquiry, ...prev]);
        setToast({ show: true, message: `New inquiry from ${name}` });
        setTimeout(() => {
          setToast(prev => ({ ...prev, show: false }));
        }, 5000);
      }
    }, 2500); 

    return () => clearInterval(interval);
  }, []);

  const handleStatusUpdate = (id: number, newStatus: 'New' | 'Contacted' | 'In Progress') => {
    setInquiries(prev => prev.map(inq => 
      inq.id === id ? { ...inq, status: newStatus } : inq
    ));
    
    if (selectedInquiry && selectedInquiry.id === id) {
      setSelectedInquiry({ ...selectedInquiry, status: newStatus });
    }

    setToast({ show: true, message: `Inquiry status updated to ${newStatus}` });
    setTimeout(() => setToast(prev => ({ ...prev, show: false })), 3000);
  };

  const handleBulkStatusUpdate = (newStatus: 'New' | 'Contacted' | 'In Progress') => {
    if (selectedIds.length === 0) return;

    setInquiries(prev => prev.map(inq => 
      selectedIds.includes(inq.id as number) ? { ...inq, status: newStatus } : inq
    ));

    if (selectedInquiry && selectedIds.includes(selectedInquiry.id as number)) {
      setSelectedInquiry({ ...selectedInquiry, status: newStatus });
    }

    setToast({ show: true, message: `Updated ${selectedIds.length} inquiries to ${newStatus}` });
    setTimeout(() => setToast(prev => ({ ...prev, show: false })), 3000);
    setSelectedIds([]);
  };

  const handleSignOut = () => {
    navigate('/home');
  };

  const filteredInquiries = inquiries.filter(inq => 
    (inq.name || inq.clientName).toLowerCase().includes(inquirySearchTerm.toLowerCase()) ||
    (inq.email || '').toLowerCase().includes(inquirySearchTerm.toLowerCase()) ||
    (inq.phone || '').includes(inquirySearchTerm)
  );

  const displayedInquiries = inquirySearchTerm ? filteredInquiries : inquiries.slice(0, 10);

  const toggleSelection = (id: number) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === displayedInquiries.length && displayedInquiries.length > 0) {
      setSelectedIds([]);
    } else {
      setSelectedIds(displayedInquiries.map(i => i.id as number));
    }
  };

  const isAllSelected = displayedInquiries.length > 0 && selectedIds.length === displayedInquiries.length;
  const isIndeterminate = selectedIds.length > 0 && selectedIds.length < displayedInquiries.length;

  // Render functions for different views
  const renderDashboard = () => (
      <>
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                    <div className="bg-blue-50 p-3 rounded-lg"><Eye className="h-6 w-6 text-blue-600" /></div>
                    <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded">+12%</span>
                </div>
                <h3 className="text-gray-500 text-sm font-medium">Profile Views</h3>
                <AnimatedMetric value={metrics.views} />
            </div>
            <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                    <div className="bg-purple-50 p-3 rounded-lg"><MousePointer className="h-6 w-6 text-purple-600" /></div>
                    <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded">+5%</span>
                </div>
                <h3 className="text-gray-500 text-sm font-medium">Website Clicks</h3>
                <AnimatedMetric value={metrics.clicks} />
            </div>
            <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                    <div className="bg-gold-50 p-3 rounded-lg"><MessageSquare className="h-6 w-6 text-gold-600" /></div>
                    <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded">+25%</span>
                </div>
                <h3 className="text-gray-500 text-sm font-medium">New Inquiries</h3>
                <AnimatedMetric value={metrics.leads} />
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Chart */}
            <div className="lg:col-span-2 bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                <h3 className="font-serif text-lg font-bold mb-6">Traffic Overview</h3>
                <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                            <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                            <Tooltip cursor={{ fill: '#f9fafb' }} contentStyle={{ backgroundColor: '#1a1a1a', color: '#fff', border: 'none' }} />
                            <Bar dataKey="views" fill="#D4AF37" radius={[4, 4, 0, 0]} barSize={40} />
                            <Bar dataKey="clicks" fill="#e5e7eb" radius={[4, 4, 0, 0]} barSize={40} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Inquiries */}
            <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm flex flex-col h-full">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="font-serif text-lg font-bold">Recent Inquiries</h3>
                </div>

                <div className="relative mb-4">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <input type="text" placeholder="Search..." className="w-full pl-9 pr-8 py-2 border border-gray-200 rounded text-sm focus:outline-none focus:border-gold-500" value={inquirySearchTerm} onChange={(e) => setInquirySearchTerm(e.target.value)} />
                    {inquirySearchTerm && <button onClick={() => setInquirySearchTerm('')} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"><X className="h-3 w-3" /></button>}
                </div>

                <div className={`flex items-center justify-between mb-3 py-2 px-2 rounded transition-colors ${selectedIds.length > 0 ? 'bg-gold-50' : 'bg-transparent'}`}>
                    <div className="flex items-center">
                        <button onClick={toggleSelectAll} className="text-gray-400 hover:text-gold-500 focus:outline-none mr-2">
                            {isAllSelected ? <CheckSquare className="h-5 w-5 text-gold-500" /> : isIndeterminate ? <Square className="h-5 w-5 text-gray-400" /> : <Square className="h-5 w-5" />}
                        </button>
                        <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">{selectedIds.length > 0 ? `${selectedIds.length} Selected` : 'Select All'}</span>
                    </div>
                    {selectedIds.length > 0 && (
                        <div className="flex space-x-2">
                            <button onClick={() => handleBulkStatusUpdate('Contacted')} className="p-1 text-gray-500 hover:text-green-600 bg-white rounded shadow-sm border border-gray-100"><CheckCircle className="h-4 w-4" /></button>
                            <button onClick={() => handleBulkStatusUpdate('In Progress')} className="p-1 text-gray-500 hover:text-blue-600 bg-white rounded shadow-sm border border-gray-100"><Activity className="h-4 w-4" /></button>
                        </div>
                    )}
                </div>

                <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1 scrollbar-thin flex-1">
                    {displayedInquiries.map((inquiry) => (
                        <div key={inquiry.id} className={`p-4 border rounded transition-colors group relative ${selectedIds.includes(inquiry.id as number) ? 'bg-gold-50/30 border-gold-200' : 'bg-white border-gray-100 hover:bg-gray-50'}`}>
                            <div className="flex items-start gap-3">
                                <button onClick={(e) => { e.stopPropagation(); toggleSelection(inquiry.id as number); }} className="mt-1 text-gray-300 hover:text-gold-500 flex-shrink-0">
                                    {selectedIds.includes(inquiry.id as number) ? <CheckSquare className="h-5 w-5 text-gold-500" /> : <Square className="h-5 w-5" />}
                                </button>
                                <div className="flex-1 cursor-pointer" onClick={() => setSelectedInquiry(inquiry)}>
                                    <div className="flex justify-between items-start mb-1">
                                        <span className="font-bold text-sm">{inquiry.clientName || inquiry.name}</span>
                                        <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${inquiry.status === 'New' ? 'bg-gold-100 text-gold-700' : inquiry.status === 'In Progress' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>{inquiry.status}</span>
                                    </div>
                                    <p className="text-gray-500 text-xs line-clamp-2 mb-2">{inquiry.message}</p>
                                    <div className="flex justify-between items-center">
                                        <span className="text-gray-400 text-[10px]">{inquiry.date}</span>
                                        {inquiry.quoteDetails && <span className="text-[10px] bg-neutral-900 text-white px-1.5 rounded flex items-center"><Calculator className="h-2 w-2 mr-1" /> Quote</span>}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </>
  );

  const renderQuotes = () => (
    <div className="bg-white p-8 rounded-lg border border-gray-200 shadow-sm">
       <div className="flex justify-between items-center mb-6">
         <h2 className="font-serif text-xl font-bold">Manage Quotes</h2>
         <button className="bg-neutral-900 text-white px-4 py-2 rounded text-sm font-bold flex items-center">
           <Download className="h-4 w-4 mr-2" /> Export All
         </button>
       </div>
       
       <div className="overflow-x-auto">
         <table className="w-full text-sm text-left">
           <thead className="text-xs text-gray-500 uppercase bg-gray-50 border-b border-gray-200">
             <tr>
               <th className="px-6 py-3">Quote ID</th>
               <th className="px-6 py-3">Client</th>
               <th className="px-6 py-3">Date</th>
               <th className="px-6 py-3">Items</th>
               <th className="px-6 py-3">Total</th>
               <th className="px-6 py-3">Status</th>
               <th className="px-6 py-3">Actions</th>
             </tr>
           </thead>
           <tbody>
             {quotes.map((quote) => (
               <tr key={quote.id} className="border-b border-gray-100 hover:bg-gray-50">
                 <td className="px-6 py-4 font-bold text-neutral-900">{quote.id}</td>
                 <td className="px-6 py-4">{quote.clientName}</td>
                 <td className="px-6 py-4 text-gray-500">{quote.date}</td>
                 <td className="px-6 py-4">{quote.itemsCount}</td>
                 <td className="px-6 py-4 font-medium text-green-600">${quote.total.toLocaleString()}</td>
                 <td className="px-6 py-4">
                   <span className={`px-2 py-1 rounded-full text-xs font-bold uppercase 
                      ${quote.status === 'Draft' ? 'bg-gray-100 text-gray-600' : 
                        quote.status === 'Submitted' ? 'bg-gold-100 text-gold-700' : 
                        quote.status === 'In Production' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                     {quote.status}
                   </span>
                 </td>
                 <td className="px-6 py-4 flex space-x-2">
                   <button className="text-blue-600 hover:text-blue-800 font-medium">View</button>
                   <button className="text-gray-400 hover:text-red-600"><X className="h-4 w-4" /></button>
                 </td>
               </tr>
             ))}
           </tbody>
         </table>
       </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex relative font-sans text-neutral-900">
      <aside className="w-64 bg-neutral-900 text-white hidden md:flex flex-col sticky top-0 h-screen z-10">
        <div className="p-6 border-b border-gray-800">
          <span className="font-serif text-2xl font-bold tracking-tighter">
             51<span className="text-gold-500">designer</span>
          </span>
          <div className="mt-2 text-xs text-gray-500 uppercase tracking-widest">Partner Portal</div>
        </div>
        <nav className="flex-1 px-4 space-y-2 mt-8">
          <button 
            onClick={() => setActiveView('dashboard')} 
            className={`w-full flex items-center px-4 py-3 rounded text-sm font-medium border-l-4 transition-colors ${activeView === 'dashboard' ? 'bg-gold-500/10 text-gold-500 border-gold-500' : 'text-gray-400 hover:text-white hover:bg-white/5 border-transparent'}`}
          >
            <LayoutDashboard className="h-5 w-5 mr-3" />
            Dashboard Home
          </button>
          <button 
            onClick={() => navigate('/dashboard/edit-profile')} 
            className="w-full flex items-center px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded text-sm font-medium transition-colors border-l-4 border-transparent"
          >
            <User className="h-5 w-5 mr-3" />
            Edit Profile
          </button>
          <button 
            onClick={() => setActiveView('quotes')} 
            className={`w-full flex items-center px-4 py-3 rounded text-sm font-medium border-l-4 transition-colors ${activeView === 'quotes' ? 'bg-gold-500/10 text-gold-500 border-gold-500' : 'text-gray-400 hover:text-white hover:bg-white/5 border-transparent'}`}
          >
            <FileStack className="h-5 w-5 mr-3" />
            Quotes
          </button>
          <button 
            onClick={() => setActiveView('dashboard')} // Reusing dashboard for inquiries demo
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
          <button onClick={handleSignOut} className="flex items-center text-gray-400 hover:text-white text-sm font-medium transition-colors w-full">
            <LogOut className="h-5 w-5 mr-3" /> Sign Out
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto">
        <div className="bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center sticky top-0 z-20 shadow-sm">
          <h1 className="text-xl font-serif font-bold text-neutral-900">
            {activeView === 'dashboard' ? 'Welcome back, Elena' : 'Quote Management'}
          </h1>
          <div className="flex items-center space-x-4">
            <div className="flex items-center text-green-600 text-sm font-medium bg-green-50 px-3 py-1 rounded-full">
              <span className="relative flex h-2 w-2 mr-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Live Dashboard Active
            </div>
            <button className="p-2 text-gray-400 hover:text-gold-500 transition-colors relative">
              <Bell className="h-6 w-6" />
              {toast.show && <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full"></span>}
            </button>
            <div className="h-8 w-8 bg-gold-100 rounded-full flex items-center justify-center text-gold-600 font-bold">EV</div>
          </div>
        </div>

        <div className="p-8 max-w-7xl mx-auto">
           {activeView === 'dashboard' && renderDashboard()}
           {activeView === 'quotes' && renderQuotes()}
        </div>
      </main>

      {selectedInquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
             <div className="p-6 border-b border-gray-100 flex justify-between items-start bg-gray-50">
               <div>
                 <div className="flex items-center gap-3 mb-2">
                   <h2 className="text-2xl font-serif font-bold">{selectedInquiry.clientName || selectedInquiry.name}</h2>
                   <span className={`text-xs px-2.5 py-1 rounded-full font-bold uppercase ${selectedInquiry.status === 'New' ? 'bg-gold-100 text-gold-700' : selectedInquiry.status === 'In Progress' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>{selectedInquiry.status}</span>
                 </div>
                 <p className="text-sm text-gray-500 flex items-center"><Calendar className="h-3.5 w-3.5 mr-1" /> {selectedInquiry.date}</p>
               </div>
               <button onClick={() => setSelectedInquiry(null)} className="text-gray-400 hover:text-neutral-900"><X className="h-6 w-6" /></button>
             </div>

             <div className="p-8 overflow-y-auto">
               <div className="grid grid-cols-2 gap-6 mb-8">
                 <div className="p-4 bg-gray-50 rounded border border-gray-100">
                   <div className="flex items-center mb-2 text-gray-500 text-xs font-bold uppercase"><Mail className="h-3.5 w-3.5 mr-2" /> Email</div>
                   <a href={`mailto:${selectedInquiry.email}`} className="text-neutral-900 font-medium hover:text-gold-500">{selectedInquiry.email}</a>
                 </div>
                 <div className="p-4 bg-gray-50 rounded border border-gray-100">
                   <div className="flex items-center mb-2 text-gray-500 text-xs font-bold uppercase"><Phone className="h-3.5 w-3.5 mr-2" /> Phone</div>
                   <a href={`tel:${selectedInquiry.phone}`} className="text-neutral-900 font-medium hover:text-gold-500">{selectedInquiry.phone}</a>
                 </div>
               </div>

               {selectedInquiry.quoteDetails && (
                 <div className="mb-6 bg-neutral-900 text-white p-6 rounded-lg">
                   <div className="flex justify-between items-center mb-4">
                      <h4 className="text-gold-500 font-bold uppercase tracking-widest text-xs flex items-center"><Calculator className="h-4 w-4 mr-2" /> Automated Quote Details</h4>
                      <div className="flex space-x-2">
                        <button className="text-xs bg-white/10 hover:bg-white/20 px-2 py-1 rounded text-white flex items-center transition-colors">
                            <Download className="h-3 w-3 mr-1" /> PDF
                        </button>
                      </div>
                   </div>
                   
                   <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                      <div>
                        <span className="text-gray-400 block">Category</span>
                        <span className="font-bold">{selectedInquiry.quoteDetails.category}</span>
                      </div>
                      <div>
                        <span className="text-gray-400 block">Estimated Cost</span>
                        <span className="font-bold text-lg text-gold-500">${selectedInquiry.quoteDetails.estimatedCost.toLocaleString()}</span>
                      </div>
                      <div>
                        <span className="text-gray-400 block">Style</span>
                        <span className="font-bold">{selectedInquiry.quoteDetails.style}</span>
                      </div>
                      <div>
                        <span className="text-gray-400 block">Material/Color</span>
                        <span className="font-bold">{selectedInquiry.quoteDetails.material} - {selectedInquiry.quoteDetails.color}</span>
                      </div>
                      <div className="col-span-2">
                        <span className="text-gray-400 block">Dimensions</span>
                        <span className="font-bold">{selectedInquiry.quoteDetails.dimensions.length}' L x {selectedInquiry.quoteDetails.dimensions.height}' H (Depth: {selectedInquiry.quoteDetails.dimensions.depth}")</span>
                      </div>
                   </div>

                   <div className="pt-4 border-t border-gray-800 flex gap-3">
                        <button className="flex-1 bg-gray-800 hover:bg-gray-700 text-white py-2.5 rounded text-xs font-bold uppercase tracking-wide transition-colors flex items-center justify-center group">
                            <FileText className="h-3 w-3 mr-2 text-gray-400 group-hover:text-white" /> View Full Breakdown
                        </button>
                        <button className="flex-1 bg-gold-500 hover:bg-gold-600 text-white py-2.5 rounded text-xs font-bold uppercase tracking-wide transition-colors flex items-center justify-center">
                            <Printer className="h-3 w-3 mr-2" /> Print Quote
                        </button>
                   </div>
                 </div>
               )}

               <div className="mb-6">
                 <h4 className="text-sm font-bold text-neutral-900 uppercase tracking-wide mb-3">Message</h4>
                 <div className="p-6 bg-white border border-gray-200 rounded-lg text-gray-700 leading-relaxed">{selectedInquiry.message}</div>
               </div>
             </div>

             <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-between items-center">
               <button onClick={() => setSelectedInquiry(null)} className="text-gray-500 font-bold hover:text-neutral-900 text-sm">Close Detail</button>
               <div className="flex space-x-3">
                 {selectedInquiry.status !== 'Contacted' && selectedInquiry.status !== 'In Progress' && (
                   <button onClick={() => handleStatusUpdate(selectedInquiry.id as number, 'Contacted')} className="px-4 py-2 bg-white border border-gray-300 text-neutral-900 font-bold rounded hover:bg-gray-50 transition-colors text-sm flex items-center"><CheckCircle className="h-4 w-4 mr-2 text-green-600" /> Mark as Contacted</button>
                 )}
                 {selectedInquiry.status !== 'In Progress' && (
                   <button onClick={() => handleStatusUpdate(selectedInquiry.id as number, 'In Progress')} className="px-4 py-2 bg-neutral-900 text-white font-bold rounded hover:bg-neutral-800 transition-colors text-sm flex items-center shadow-sm">Start Project</button>
                 )}
               </div>
             </div>
          </div>
        </div>
      )}

      {toast.show && (
        <div className="fixed bottom-8 right-8 z-50 animate-slide-up">
          <div className="bg-neutral-900 text-white px-6 py-4 rounded shadow-2xl flex items-center border-l-4 border-gold-500">
             <div className="mr-4"><MessageSquare className="h-6 w-6 text-gold-500" /></div>
             <div><h4 className="font-bold text-sm">Notification</h4><p className="text-xs text-gray-300 mt-1">{toast.message}</p></div>
             <button onClick={() => setToast(prev => ({ ...prev, show: false }))} className="ml-6 text-gray-400 hover:text-white"><X className="h-4 w-4" /></button>
          </div>
        </div>
      )}
    </div>
  );
};