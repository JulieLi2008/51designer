
import React, { useState, useMemo } from 'react';
import { Search, Filter, ShoppingCart, Check, Plus, X, Package, Layers } from 'lucide-react';
import { CATALOG_DATA } from '../data/catalogData';
import { Product } from '../types';

// Categories matching the portal
const COMBO_CATEGORIES = [
  'Color Partical', 
  'Grace MDF', 
  'Grace Solid', 
  'High Gloss', 
  'Painting-MDF', 
  'Painting-Solid', 
  'Solid Stain', 
  'Thermofoil', 
  'Vanity'
];

export const ProductCatalog: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('');
  const [selectedCombo, setSelectedCombo] = useState<string>('');
  
  // Cart/Quote Selection State
  const [selectedItems, setSelectedItems] = useState<Product[]>([]);
  const [isSelectionOpen, setIsSelectionOpen] = useState(false);

  // Derive Categories
  const categories = useMemo(() => {
    const cats = Array.from(new Set(CATALOG_DATA.map(p => p.category)));
    return ['All', ...cats];
  }, []);

  // Derive Subcategories based on selected category
  const subcategories = useMemo(() => {
    if (selectedCategory === 'All' || !selectedCategory) return [];
    return Array.from(new Set(CATALOG_DATA
      .filter(p => p.category === selectedCategory && p.subcategory)
      .map(p => p.subcategory!)
    ));
  }, [selectedCategory]);

  // Filter Products
  const filteredProducts = useMemo(() => {
    return CATALOG_DATA.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            product.sku.toLowerCase().includes(searchTerm.toLowerCase());
      
      // Standard Category Filter
      let matchesCategory = true;
      if (selectedCategory !== 'All' && selectedCategory) {
        matchesCategory = product.category === selectedCategory;
      }

      // Subcategory Filter
      const matchesSubcategory = !selectedSubcategory || product.subcategory === selectedSubcategory;
      
      // Combo Filter (Fuzzy Match)
      let matchesCombo = true;
      if (selectedCombo) {
        // Normalize strings for comparison (e.g., "Color Partical" -> "color partic")
        const comboKey = selectedCombo.toLowerCase().replace('partical', 'particle').replace('-', ' ');
        const prodSub = (product.subcategory || '').toLowerCase();
        const prodName = product.name.toLowerCase();
        
        // Basic keyword matching strategy
        if (selectedCombo === 'Color Partical') {
            matchesCombo = prodSub.includes('particle') && !prodSub.includes('white'); // Example logic
        } else if (selectedCombo === 'High Gloss') {
            matchesCombo = prodSub.includes('high gloss') || prodSub.includes('highgloss');
        } else {
            const keywords = comboKey.split(' ');
            matchesCombo = keywords.every(k => prodSub.includes(k) || prodName.includes(k));
        }
      }
      
      return matchesSearch && matchesCategory && matchesSubcategory && matchesCombo;
    });
  }, [searchTerm, selectedCategory, selectedSubcategory, selectedCombo]);

  // Handlers
  const handleCategorySelect = (cat: string) => {
    setSelectedCategory(cat);
    setSelectedSubcategory('');
    setSelectedCombo(''); // Clear combo when selecting specific category
  };

  const handleComboSelect = (combo: string) => {
    if (selectedCombo === combo) {
      setSelectedCombo('');
    } else {
      setSelectedCombo(combo);
      setSelectedCategory('All'); // Reset main category to All to search across types
      setSelectedSubcategory('');
    }
  };

  const toggleSelection = (product: Product) => {
    if (selectedItems.some(item => item.id === product.id)) {
      setSelectedItems(selectedItems.filter(item => item.id !== product.id));
    } else {
      setSelectedItems([...selectedItems, product]);
      setIsSelectionOpen(true);
    }
  };

  const totalEstimate = selectedItems.reduce((sum, item) => sum + (item.price || 0), 0);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Page Header */}
      <div className="bg-white border-b border-gray-200 sticky top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <h1 className="text-2xl font-serif font-bold text-neutral-900">Product Catalog</h1>
            
            <div className="w-full md:w-1/2 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input 
                type="text"
                placeholder="Search by name, SKU, or keyword..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <button 
              onClick={() => setIsSelectionOpen(!isSelectionOpen)}
              className="relative bg-neutral-900 text-white px-4 py-2 rounded-lg font-medium hover:bg-neutral-800 transition-colors flex items-center"
            >
              <Package className="h-5 w-5 mr-2" />
              Quote Selection
              {selectedItems.length > 0 && (
                <span className="ml-2 bg-gold-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  {selectedItems.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col lg:flex-row gap-8 w-full">
        
        {/* Sidebar Filters */}
        <aside className="lg:w-64 flex-shrink-0">
          <div className="bg-white p-6 rounded-lg border border-gray-200 sticky top-40 max-h-[80vh] overflow-y-auto scrollbar-thin">
            
            {/* Standard Categories */}
            <div className="mb-8">
              <div className="flex items-center mb-4 font-bold text-gray-900">
                <Filter className="h-5 w-5 mr-2 text-gold-500" />
                Categories
              </div>
              <div className="space-y-1">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => handleCategorySelect(cat)}
                    className={`w-full text-left px-3 py-2 rounded text-sm font-medium transition-colors ${selectedCategory === cat && !selectedCombo ? 'bg-gold-50 text-gold-700 border-l-4 border-gold-500' : 'text-gray-600 hover:bg-gray-50'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Combo Categories */}
            <div className="mb-8 border-t border-gray-100 pt-6">
              <div className="flex items-center mb-4 font-bold text-gray-900">
                <Layers className="h-5 w-5 mr-2 text-gold-500" />
                Combo Categories
              </div>
              <div className="space-y-1">
                 {COMBO_CATEGORIES.map(combo => (
                   <button
                     key={combo}
                     onClick={() => handleComboSelect(combo)}
                     className={`w-full text-left px-3 py-2 rounded text-sm font-medium transition-colors ${selectedCombo === combo ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-500' : 'text-gray-600 hover:bg-gray-50'}`}
                   >
                     {combo}
                   </button>
                 ))}
              </div>
            </div>

            {/* Subcategories (Contextual) */}
            {subcategories.length > 0 && !selectedCombo && (
              <div className="border-t border-gray-100 pt-6">
                <div className="font-bold text-gray-900 text-sm mb-3">Subcategories</div>
                <div className="space-y-1">
                  <button
                      onClick={() => setSelectedSubcategory('')}
                      className={`w-full text-left px-3 py-1.5 rounded text-xs transition-colors ${!selectedSubcategory ? 'font-bold text-neutral-900' : 'text-gray-500'}`}
                    >
                      All {selectedCategory}
                  </button>
                  {subcategories.map(sub => (
                    <button
                      key={sub}
                      onClick={() => setSelectedSubcategory(sub)}
                      className={`w-full text-left px-3 py-1.5 rounded text-xs transition-colors ${selectedSubcategory === sub ? 'bg-gray-100 font-bold text-neutral-900' : 'text-gray-500 hover:text-gray-900'}`}
                    >
                      {sub}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* Product Grid */}
        <main className="flex-1">
          {selectedCombo && (
            <div className="mb-4 flex items-center justify-between bg-blue-50 text-blue-700 px-4 py-3 rounded border border-blue-100">
              <span className="font-bold text-sm">Filtering by Combo: {selectedCombo}</span>
              <button onClick={() => setSelectedCombo('')} className="text-xs underline hover:text-blue-900">Clear Filter</button>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => {
               const isSelected = selectedItems.some(item => item.id === product.id);
               return (
                <div key={product.id} className={`bg-white border rounded-lg overflow-hidden hover:shadow-lg transition-shadow group ${isSelected ? 'border-gold-500 ring-1 ring-gold-500' : 'border-gray-200'}`}>
                  <div className="relative h-48 bg-gray-100 overflow-hidden">
                    <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    {product.price !== null && (
                      <div className="absolute top-2 right-2 bg-black/70 text-white text-xs font-bold px-2 py-1 rounded backdrop-blur-sm">
                        ${product.price.toFixed(2)}
                      </div>
                    )}
                    {isSelected && (
                      <div className="absolute inset-0 bg-gold-500/20 flex items-center justify-center backdrop-blur-[1px]">
                        <div className="bg-white rounded-full p-2 shadow-md">
                          <Check className="h-6 w-6 text-gold-500" />
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <div className="text-xs text-gray-500 mb-1">{product.sku}</div>
                    <h3 className="font-bold text-neutral-900 text-sm mb-2 line-clamp-2 h-10">{product.name}</h3>
                    <div className="flex justify-between items-center mt-3">
                       <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded line-clamp-1 max-w-[60%]">{product.subcategory || product.category}</span>
                       <button 
                         onClick={() => toggleSelection(product)}
                         className={`p-2 rounded-full transition-colors ${isSelected ? 'bg-red-50 text-red-500 hover:bg-red-100' : 'bg-neutral-900 text-white hover:bg-gold-500'}`}
                         title={isSelected ? "Remove" : "Add to Quote"}
                       >
                         {isSelected ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                       </button>
                    </div>
                  </div>
                </div>
               );
            })}
          </div>
          
          {filteredProducts.length === 0 && (
            <div className="text-center py-20 bg-white rounded-lg border border-gray-200">
              <Package className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900">No products found</h3>
              <p className="text-gray-500">Try adjusting your search or filters.</p>
            </div>
          )}
        </main>
      </div>

      {/* Selection Drawer (Right Side) */}
      {isSelectionOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
           <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={() => setIsSelectionOpen(false)}></div>
           <div className="relative w-full max-w-md bg-white shadow-2xl flex flex-col h-full animate-slide-in-right">
              <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
                <h2 className="font-serif font-bold text-lg flex items-center">
                  <ShoppingCart className="h-5 w-5 mr-2 text-gold-500" /> Quote Selection
                </h2>
                <button onClick={() => setIsSelectionOpen(false)} className="text-gray-500 hover:text-neutral-900">
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {selectedItems.length === 0 ? (
                  <div className="text-center py-10 text-gray-500">
                    No items selected. <br/> Browse the catalog to add products.
                  </div>
                ) : (
                  selectedItems.map(item => (
                    <div key={item.id} className="flex items-start gap-3 border-b border-gray-100 pb-3 last:border-0">
                       <img src={item.imageUrl} alt={item.name} className="w-16 h-16 object-cover rounded border border-gray-200" />
                       <div className="flex-1">
                         <div className="text-sm font-bold text-neutral-900 line-clamp-1">{item.name}</div>
                         <div className="text-xs text-gray-500 mb-1">{item.sku}</div>
                         <div className="text-sm font-medium text-gold-600">{item.price ? `$${item.price.toFixed(2)}` : 'Price TBD'}</div>
                       </div>
                       <button onClick={() => toggleSelection(item)} className="text-gray-400 hover:text-red-500">
                         <X className="h-4 w-4" />
                       </button>
                    </div>
                  ))
                )}
              </div>

              <div className="p-4 border-t border-gray-200 bg-gray-50">
                 <div className="flex justify-between items-center mb-4">
                   <span className="font-medium text-gray-600">Estimated Total:</span>
                   <span className="font-bold text-xl text-neutral-900">${totalEstimate.toFixed(2)}</span>
                 </div>
                 <button className="w-full bg-neutral-900 text-white py-3 rounded font-bold uppercase tracking-wide hover:bg-gold-500 transition-colors">
                   Create Quote Request
                 </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};
    