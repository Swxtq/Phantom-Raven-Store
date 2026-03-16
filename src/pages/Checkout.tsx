import React from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext.tsx';
import { useNavigate } from 'react-router-dom';

const Checkout: React.FC = () => {
  const { cart, getTotalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    // Implement checkout logic (e.g., payment processing)
    alert('Checkout successful!');
    clearCart();
    navigate('/');
  };

  if (cart.length === 0) {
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
          <h1 className="text-3xl mb-4 text-white">Your Cart is Empty</h1>
          <button 
            onClick={() => navigate('/products')}
            className="bg-accent-primary text-white px-4 py-2 rounded hover:bg-accent-secondary"
          >
            Shop Now
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-50 to-dark-100 py-24">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6 text-white">Checkout</h1>
        <div className="mb-4">
          <h2 className="text-xl font-semibold text-white">Order Summary</h2>
          <ul>
            {cart.map(item => (
              <li key={item.id} className="flex justify-between text-white">
                <span>{item.name} (x{item.quantity})</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <div className="font-bold mt-2 text-white">
            Total: ${getTotalPrice().toFixed(2)}
          </div>
        </div>
        <button 
          onClick={handleCheckout}
          className="bg-accent-primary text-white px-4 py-2 rounded hover:bg-accent-secondary"
        >
          Complete Purchase
        </button>
      </div>
    </div>
  );
};

export default Checkout;