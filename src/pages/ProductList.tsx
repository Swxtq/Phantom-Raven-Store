import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { products, categories } from '../data/products.ts';
import { useCart } from '../context/CartContext.tsx';
import { Product } from '../types/types.ts';
import { 
  LayoutGrid, 
  ListIcon, 
  Filter 
} from 'lucide-react';

const ProductList: React.FC = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  // State for filtering and sorting
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [sortBy, setSortBy] = useState<'relevance' | 'price-low' | 'price-high' | 'rating'>('relevance');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Get unique brands from products
  const availableBrands = useMemo(() => {
    return [...new Set(products.map(product => product.brand))];
  }, []);

  // Filtering logic
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = selectedCategories.length === 0 || 
        selectedCategories.includes(product.category);
      
      const matchesBrand = selectedBrands.length === 0 || 
        selectedBrands.includes(product.brand);
      
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];

      return matchesSearch && matchesCategory && matchesBrand && matchesPrice;
    });
  }, [searchTerm, selectedCategories, selectedBrands, priceRange]);

  // Sorting logic
  const sortedProducts = useMemo(() => {
    return [...filteredProducts].sort((a, b) => {
      switch(sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        default:
          return 0;
      }
    });
  }, [filteredProducts, sortBy]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-50 to-dark-100 text-white py-[14vh]">
      <div className="container mx-auto px-4">
        {/* Search and Filters Container */}
        <div className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search Input */}
          <div className="col-span-2 relative">
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="
                w-full 
                p-3 
                bg-dark-50 
                backdrop-blur-lg 
                rounded-xl 
                border 
                border-white/10 
                text-white 
                placeholder-gray-400 
                focus:ring-2 
                focus:ring-accent-primary
                pr-12
              "
            />
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="
                absolute 
                right-2 
                top-1/2 
                -translate-y-1/2 
                p-2 
                rounded-lg 
                hover:bg-dark-100
                transition-colors
              "
            >
              <Filter className="w-6 h-6 text-gray-300" />
            </button>
          </div>

          {/* Sorting Dropdown */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="
              w-full 
              p-3 
              bg-dark-50 
              backdrop-blur-lg 
              rounded-xl 
              border 
              border-white/10 
              text-white
            "
          >
            <option value="relevance">Sort by Relevance</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        {/* Expanded Filters */}
        <AnimatePresence>
          {isFilterOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="
                bg-dark-50 
                backdrop-blur-lg 
                rounded-xl 
                border 
                border-white/10 
                p-6 
                mb-6 
                grid 
                md:grid-cols-3 
                gap-6
              "
            >
              {/* Category Filters */}
              <div>
                <h4 className="font-semibold mb-4 text-lg">Categories</h4>
                {categories.map(category => (
                  <div key={category.id} className="flex items-center mb-2">
                    <input 
                      type="checkbox" 
                      id={category.id}
                      checked={selectedCategories.includes(category.id)}
                      onChange={() => {
                        setSelectedCategories(prev => 
                          prev.includes(category.id)
                            ? prev.filter(c => c !== category.id)
                            : [...prev, category.id]
                        );
                      }}
                      className="mr-2 bg-dark-100 border-gray-600 rounded"
                    />
                    <label htmlFor={category.id}>{category.name}</label>
                  </div>
                ))}
              </div>

              {/* Brand Filters */}
              <div>
                <h4 className="font-semibold mb-4 text-lg">Brands</h4>
                {availableBrands.map(brand => (
                  <div key={brand} className="flex items-center mb-2">
                    <input 
                      type="checkbox" 
                      id={brand}
                      checked={selectedBrands.includes(brand)}
                      onChange={() => {
                        setSelectedBrands(prev => 
                          prev.includes(brand)
                            ? prev.filter(b => b !== brand)
                            : [...prev, brand]
                        );
                      }}
                      className="mr-2 bg-dark-100 border-gray-600 rounded"
                    />
                    <label htmlFor={brand}>{brand}</label>
                  </div>
                ))}
              </div>

              {/* Price Range Filter */}
              <div>
                <h4 className="font-semibold mb-4 text-lg">Price Range</h4>
                <div className="flex items-center space-x-2">
                  <input 
                    type="number" 
                    placeholder="Min"
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                    className="
                      w-full 
                      bg-dark-100 
                      rounded 
                      p-2  border 
                      border-gray-600 
                      text-white
                    "
                  />
                  <input 
                    type="number" 
                    placeholder="Max"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                    className="
                      w-full 
                      bg-dark-100 
                      rounded 
                      p-2 
                      border 
                      border-gray-600 
                      text-white
                    "
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Products Display */}
        <div 
          className={
            viewMode === 'grid' 
              ? 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6' 
              : 'space-y-6'
          }
        >
          {sortedProducts.map((product, index) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ 
                duration: 0.3, 
                delay: index * 0.1 
              }}
              className={`
                bg-dark-50 
                backdrop-blur-lg 
                rounded-2xl 
                border 
                border-white/10 
                shadow-glassmorphic 
                overflow-hidden 
                transform 
                transition-all 
                hover:scale-105
                ${viewMode === 'list' 
                  ? 'flex items-center' 
                  : 'flex flex-col'}
              `}
            >
              <img 
                src={product.image} 
                alt={product.name} 
                className={
                  viewMode === 'grid' 
                    ? 'w-full h-64 object-cover filter brightness-90' 
                    : 'w-32 h-32 object-cover filter brightness-90 mr-4'
                }
              />
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="text-xl font-bold text-white mb-2">{product.name}</h2>
                  <p className="text-gray-300 mb-4">{product.description}</p>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-white">
                    ${product.price.toFixed(2)}
                  </span>
                  <button 
                    onClick={() => addToCart(product)}
                    className="
                      bg-accent-primary 
                      text-white 
                      px-4 
                      py-2 
                      rounded-lg 
                      hover:bg-accent-secondary 
                      transition-all
                    "
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductList;