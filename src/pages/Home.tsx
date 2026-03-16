import React from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { categories, products } from '../data/products.ts';

const Home: React.FC = () => {
  const navigate = useNavigate();

  // Function to get top product for each category
  const getTopProductByCategory = (categoryId: string) => {
    return products
      .filter(product => product.category === categoryId)
      .sort((a, b) => b.rating - a.rating)[0];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-50 to-dark-100 text-white py-[14vh]">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="
            bg-dark-50 
            backdrop-blur-lg 
            rounded-2xl 
            border 
            border-white/10 
            shadow-glassmorphic 
            p-8 
            text-center
            mb-12
          "
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Welcome to 
            <span className="
              bg-clip-text 
              text-transparent 
              bg-gradient-to-r 
              from-accent-primary 
              to-accent-secondary
              ml-2
            ">
              Vision Gears
            </span>
          </h1>
          <p className="text-xl text-gray-300 mb-6">
            Unleash Your Gaming Potential with Top-Tier Gaming Gear
          </p>
          
          <Link 
            to="/products" 
            className="
              inline-block
              bg-accent-primary 
              text-white 
              px-6 
              py-3 
              rounded-lg 
              hover:bg-accent-secondary 
              transition-all 
              duration-300 
              transform 
              hover:scale-105
            "
          >
            Explore Gaming Gear
          </Link>
        </motion.div>

        {/* Categories Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8">
            Top Gaming Categories
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {categories.map((category, index) => {
              const topProduct = getTopProductByCategory(category.id);
              
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ 
                    duration: 0.3, 
                    delay: index * 0.1 
                  }}
                  onClick={() => navigate(`/category/${category.id}`)}
                  className={`
                    bg-dark-100
                    backdrop-blur-lg 
                    rounded-2xl 
                    border 
                    border-white/10 
                    shadow-glassmorphic 
                    overflow-hidden 
                    cursor-pointer
                    transform 
                    transition-all 
                    hover:scale-105
                    relative
                  `}
                >
                  {/* Category Header */}
                  <div className="p-4 flex justify-between items-center">
                    <div>
                      <span className="text-3xl mr-2">{category.icon}</span>
                      <h3 className="text-xl font-semibold inline-block">
                        {category.name}
                      </h3>
                    </div>
                  </div>

                  {/* Top Product Image */}
                  <div className="flex justify-center items-center p-4">
                    <img 
                      src={topProduct.image} 
                      alt={topProduct.name}
                      className="max-h-40 object-contain transform hover:scale-110 transition-transform"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="p-4 bg-dark-50/50 backdrop-blur-md">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-medium text-sm truncate">{topProduct.name}</p>
                        <p className="text-accent-primary font-bold">
                          ${topProduct.price.toFixed(2)}
                        </p>
                        <div className="flex items-center">
                          <span className="text-yellow-400 mr-1">★</span>
                          <span>{topProduct.rating.toFixed(1)}</span>
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/category/${category.id}`);
                        }}
                        className="
                          bg-accent-primary 
                          text-white 
                          px-3 
                          py-1 
                          rounded 
                          hover:bg-accent-secondary
                          transition-colors
                        "
                      >
                        Shop
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Featured Products Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8">
            Featured Products
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {products
              .sort((a, b) => b.rating - a.rating)
              .slice(0, 3)
              .map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ 
                    duration: 0.3, 
                    delay: index * 0.1 
                  }}
                  className="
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
                  "
                >
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-gray-300">{product.brand}</p>
                        <p className="text-accent-primary font-bold">
                          ${product.price.toFixed(2)}
                        </p>
                      </div>
                      <button
                        onClick={() => navigate(`/product/${product.id}`)}
                        className="
                          bg-accent-primary 
                          text-white 
                          px-3 
                          py-1 
                          rounded 
                          hover:bg-accent-secondary
                          transition-colors
                        "
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;