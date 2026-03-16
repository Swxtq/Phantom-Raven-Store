import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.tsx';
import { useAuth } from '../context/AuthContext.tsx';
import { House, ShoppingCart, LogIn, LogOut, User } from "lucide-react";

const Navigation: React.FC = () => {
  const { getTotalItems } = useCart();
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Home', path: '/', icon: <House/> },
    { name: 'Products', path: '/products', icon: '🛍️' },
    { name: '', path: '/cart', icon: <ShoppingCart/> }
  ];

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Logout failed', error);
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50">
      <div className="container mx-auto px-4">
        <div 
          className="
            relative 
            mt-4 
            bg-dark-50 
            backdrop-blur-lg 
            rounded-2xl 
            border 
            border-white/10 
            shadow-glassmorphic
            overflow-hidden
          "
        >
          <div className="flex justify-between items-center p-4">
            {/* Logo and Brand */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center space-x-3"
            >
              {/* Logo */}
              <img 
                src="https://scontent-fra3-1.xx.fbcdn.net/v/t39.30808-1/326266322_655443743001764_8963773142110235527_n.jpg?stp=dst-jpg_s200x200_tt6&_nc_cat=108&ccb=1-7&_nc_sid=2d3e12&_nc_ohc=co5Gid8WabEQ7kNvgGlFQT3&_nc_zt=24&_nc_ht=scontent-fra3-1.xx&_nc_gid=AUs8kk73NExPpnINcFZL3Lc&oh=00_AYDwnISR0EO7J9YFzwKLW-TGgywk_QrlKCqz7JJD9kjqqg&oe=6778200B" 
                alt="Phantom Raven Logo" 
                className="h-12 w-12 object-contain rounded-full"
              />
              
              {/* Brand Text */}
              <span className="
                text-2xl 
                font-bold 
                text-white 
                bg-clip-text 
                bg-gradient-to-r 
                from-accent-primary 
                to-accent-secondary
              ">
                Vision Gears
              </span>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-4 items-center">
              {navLinks.map((link) => (
                <motion.div
                  key={link.path}
                  whileHover={{ scale: 1.05 }}
                  className="
                    bg-dark-100 
                    backdrop-blur-md 
                    rounded-xl 
                    px-4 
                    py-2 
                    text-white/80 
                    hover:text-white 
                    transition-all
                  "
                >
                  <Link to={link.path} className="flex items-center space-x-2">
                    <span>{link.icon}</span>
                    <span>{link.name}</span>
                    {link.name === 'Cart' && (
                      <span className="
                        bg-accent-primary 
                        text-white 
                        rounded-full 
                        px-2 
                        text-xs
                        ml-2
                      ">
                        {getTotalItems()}
                      </span>
                    )}
                  </Link>
                </motion.div>
              ))}

              {/* Authentication Links */}
              {user ? (
                <>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="
                      bg-dark-100 
                      backdrop-blur-md 
                      rounded-xl 
                      px-4 
                      py-2 
                      text-white/80 
                      hover:text-white 
                      transition-all
                      flex 
                      items-center 
                      space-x-2
                    "
                  >
                    <User className="w-5 h-5" />
                    <span>{user.email?.split('@')[0]}</span>
                  </motion.div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    onClick={handleLogout}
                    className="
                      bg-red-500/20 
                      backdrop-blur-md 
                      rounded-xl 
                      px-4 
                      py-2 
                      text-red-400 
                      hover:text-white 
                      transition-all
                      flex 
                      items-center 
                      space-x-2
                    "
                  >
                    <LogOut className="w-5 h-5" />
                    <span>Logout</span>
                  </motion.button>
                </>
              ) : (
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="
                    bg-dark-100 
                    backdrop-blur-md 
                    rounded-xl 
                    px-4 
                    py-2 
                    text-white/80 
                    hover:text-white 
                    transition-all
                  "
                >
                  <Link to="/auth" className="flex items-center space-x-2">
                    <LogIn className="w-5 h-5" />
                    <span>Login</span>
                  </Link>
                </motion.div>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="
                  text-white 
                  bg-dark-100 
                  backdrop-blur-md 
                  p-2 
                  rounded-lg
                "
              >
                {isMenuOpen ? '✕' : '☰'}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="
                md:hidden 
                bg-dark-100 
                backdrop-blur-lg 
                rounded-2xl 
                mt-2 
                overflow-hidden
              "
            >
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className="
                    block 
                    px-4 
                    py-3 
                    text-white/80 
                    hover:bg-dark-50 
                    hover:text-white 
                    transition-all
                    flex
                     items-center
                    space-x-2
                  "
                >
                  {link.icon} <span>{link.name}</span>
                </Link>
              ))}
              {user ? (
                <>
                  <div className="block px-4 py-3 text-white/80">
                    <User  className="inline w-5 h-5 mr-2" />
                    <span>{user.email?.split('@')[0]}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="
                      block 
                      w-full 
                      text-left 
                      px-4 
                      py-3 
                      text-red-400 
                      hover:bg-red-500/20 
                      transition-all
                    "
                  >
                    <LogOut className="inline w-5 h-5 mr-2" />
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  to="/auth"
                  onClick={() => setIsMenuOpen(false)}
                  className="
                    block 
                    px-4 
                    py-3 
                    text-white/80 
                    hover:bg-dark-50 
                    hover:text-white 
                    transition-all
                    flex
                    items-center
                    space-x-2
                  "
                >
                  <LogIn className="w-5 h-5" />
                  <span>Login</span>
                </Link>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navigation;