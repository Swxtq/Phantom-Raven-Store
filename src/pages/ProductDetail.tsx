import React from 'react';
import { motion } from 'framer-motion';
import { useParams } from 'react-router-dom';
import { products } from '../data/products.ts';
import { useCart } from '../context/CartContext.tsx';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = products.find(p => p.id === Number(id));
  const { addToCart } = useCart();

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-dark-50 to-dark-100 flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="
            bg-dark-50 
            backdrop-blur-lg 
            rounded-2xl 
            border 
            border-white/10 
            shadow-glassmorphic 
            p-8 
            text-center
          "
        >
          <h1 className="text-2xl text-white">Product not found</h1>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-50 to-dark-100 py-24">
      <div className="container mx-auto px-4">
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
            overflow-hidden 
            grid 
            md:grid-cols-2 
            gap-8
          "
        >
          <div>
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover filter brightness-90"
            />
          </div>
          <div className="p-8 text-white">
            <h1 className ="text-3xl font-bold mb-4">{product.name} {product.rating}<span className="text-yellow-400 mr-1">★</span></h1>
            <p className="mb-4">{product.description}</p>
                        <span className="text-2xl font-bold">${product.price.toFixed(2)}</span>
            <button 
              onClick={() => addToCart(product)}
              className="
                bg-accent-primary 
                text-white 
                px-6 
                py-3 
                rounded-lg 
                hover:bg-accent-secondary 
                transition-all 
                duration-300 
                mt-4
              "
            >
              Add to Cart
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProductDetail;