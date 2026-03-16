import React from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext.tsx';
import { useNavigate } from 'react-router-dom';

const Cart: React.FC = () => {
  const { 
    cart, 
    removeFromCart, 
    updateQuantity, 
    getTotalPrice,
    clearCart 
  } = useCart();
  const navigate = useNavigate();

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
          <h1 className="text-3xl mb-4">Your Cart is Empty</h1>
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
        <h1 className="text-3xl font-bold mb-6 text-white">Your Cart</h1>
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse border border-gray-200">
            <thead>
              <tr>
                <th className="border border-gray-200 p-4 text-white">Product</th>
                <th className="border border-gray-200 p-4 text-white">Price</th>
                <th className="border border-gray-200 p-4 text-white">Quantity</th>
                <th className="border border-gray-200 p-4 text-white">Total</th>
                <th className="border border-gray-200 p-4 text-white">Actions</th>
              </tr>
            </thead>
            <tbody>
              {cart.map(item => (
                <tr key={item.id} className="bg-dark-100 backdrop-blur-lg rounded-lg">
                  <td className="border border-gray-200 p-4 text-white">{item.name}</td>
                  <td className="border border-gray-200 p-4 text-white">${item.price.toFixed(2)}</td>
                  <td className="border border-gray-200 p-4">
                    <input 
                      type="number" 
                      value={item.quantity} 
                      min="1" 
                      onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
                      className="w-16 border rounded"
                    />
                  </td>
                  <td className="border border-gray-200 p-4 text-white">${(item.price * item.quantity).toFixed(2)}</td>
                  <td className="border border-gray-200 p-4">
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 hover:underline"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex justify-between items-center mt-6">
          <button 
            onClick={clearCart}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Clear Cart
          </button>
          <div className="text-2xl font -bold text-white">
            Total: ${getTotalPrice().toFixed(2)}
          </div>
        </div>
        <div className="mt-6">
          <button 
            onClick={() => navigate('/checkout')}
            className="bg-accent-primary text-white px-4 py-2 rounded hover:bg-accent-secondary"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;