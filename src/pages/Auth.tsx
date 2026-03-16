import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Lock, 
  User, 
  GoalIcon 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.tsx';
import { useNavigate } from 'react-router-dom';

// Validation Schemas
const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters')
});

const signupSchema = loginSchema.extend({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"]
});

type LoginFormData = z.infer<typeof loginSchema>;
type SignupFormData = z.infer<typeof signupSchema>;

const AuthPage: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { login, signup, googleSignIn } = useAuth();
  const navigate = useNavigate();

  const {
    register: registerLogin,
    handleSubmit: handleLoginSubmit,
    formState: { errors: loginErrors }
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema)
  });

  const {
    register: registerSignup,
    handleSubmit: handleSignupSubmit,
    formState: { errors: signupErrors }
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema)
  });

  const onLogin = async (data: LoginFormData) => {
    try {
      await login(data.email, data.password);
      navigate('/');
    } catch (err) {
      setError('Invalid login credentials');
    }
  };

  const onSignup = async (data: SignupFormData) => {
    try {
      await signup(data.email, data.password);
      navigate('/');
    } catch (err) {
      setError('Signup failed');
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      await googleSignIn();
      navigate('/');
    } catch (err) {
      setError('Google Sign-In failed');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-50 to-dark-100 flex items-center justify-center px-4">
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
          w-full 
          max-w-md 
          p-8
        "
      >
        <div className="flex items-center justify-center mb-6">
          <img 
            src="https://scontent-fra3-1.xx.fbcdn.net/v/t39.30808-1/326266322_655443743001764_8963773142110235527_n.jpg?stp=dst-jpg_s200x200_tt6&_nc_cat=108&ccb=1-7&_nc_sid=2d3e12&_nc_ohc=co5Gid8WabEQ7kNvgGlFQT3&_nc_zt=24&_nc_ht=scontent-fra3-1.xx&_nc_gid=AUs8kk73NExPpnINcFZL3Lc&oh=00_AYDwnISR0EO7J9YFzwKLW-TGgywk_QrlKCqz7JJD9kjqqg&oe=6778200B" 
            alt="Phantom Raven Logo" 
            className="h-20 w-20 object-contain rounded-full mb-4"
          />
          <h2 className="text-3xl font-bold text-center mb-2 text-white ml-4">
            {isLogin ? 'Login' : 'Sign Up'}
          </h2>
        </div>

        {error && (
          <div className="bg-red-500/20 text-red-300 p-3 rounded mb-4 text-center">
            {error}
          </div>
        )}

        {isLogin ? (
          <form onSubmit={handleLoginSubmit(onLogin)}>
            <div className="mb-4 relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="email" 
                placeholder="Email" 
                {...registerLogin('email')}
                className="
                  w-full 
                  pl-10 
                  p-3 
                  bg-dark-100 
                  rounded-xl 
                  border 
                  border-white/10 
                  text-white 
                  placeholder-gray-400 
                  focus:ring-2 
                  focus:ring-accent-primary
                "
              />
              {loginErrors.email && <span className="text-red-500 text-sm">{loginErrors.email.message}</span>}
            </div>
            <div className="mb-4 relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="password" 
                placeholder="Password" 
                {...registerLogin('password')}
                className="
                  w-full 
                  pl-10 
                  p-3 
                  bg-dark-100 
                  rounded-xl 
                  border 
                  border-white/10 
                  text-white 
                  placeholder-gray-400 
                  focus:ring-2 
                  focus:ring-accent-primary
                "
              />
              {loginErrors.password && <span className="text-red-500 text-sm">{loginErrors.password.message}</span>}
            </div>
            <button 
              type="submit" 
              className="
                w-full 
                bg-accent-primary 
                text-white 
                py-3 
                rounded-lg 
                hover:bg-accent-secondary 
                transition-all
                mb-4
              "
            >
              Login
            </button>
          </form>
        ) : (
          <form onSubmit={handleSignupSubmit(onSignup)}>
            <div className="mb-4 relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Name" 
                {...registerSignup('name')}
                className="
                  w-full 
                  pl-10 
                  p-3 
                  bg-dark-100 
                  rounded-xl 
                  border 
                  border-white/10 
                  text-white 
                  placeholder-gray-400 
                  focus:ring-2 
                  focus:ring-accent-primary
                "
              />
              {signupErrors.name && <span className="text-red-500 text-sm">{signupErrors.name.message}</span>}
            </div>
            <div className="mb-4 relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="email" 
                placeholder="Email" 
                {...registerSignup('email')}
                className="
                    w-full 
                    pl-10 
                    p-3 
                    bg-dark-100 
                    rounded-xl 
                    border 
                    border-white/10 
                    text-white 
                    placeholder-gray-400 
                    focus:ring-2 
                    focus:ring-accent-primary
                "
                />
              {signupErrors.email && <span className="text-red-500 text-sm">{signupErrors.email.message}</span>}
            </div>
            <div className="mb-4 relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="password" 
                placeholder="Password" 
                {...registerSignup('password')}
                className="
                  w-full 
                  pl-10 
                  p-3 
                  bg-dark-100 
                  rounded-xl 
                  border 
                  border-white/10 
                  text-white 
                  placeholder-gray-400 
                  focus:ring-2 
                  focus:ring-accent-primary
                "
              />
              {signupErrors.password && <span className="text-red-500 text-sm">{signupErrors.password.message}</span>}
            </div>
            <div className="mb-4 relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="password" 
                placeholder="Confirm Password" 
                {...registerSignup('confirmPassword')}
                className="
                  w-full 
                  pl-10 
                  p-3 
                  bg-dark-100 
                  rounded-xl 
                  border 
                  border-white/10 
                  text-white 
                  placeholder-gray-400 
                  focus:ring-2 
                  focus:ring-accent-primary
                "
              />
              {signupErrors.confirmPassword && <span className="text-red-500 text-sm">{signupErrors.confirmPassword.message}</span>}
            </div>
            <button 
              type="submit" 
              className="
                w-full 
                bg-accent-primary 
                text-white 
                py-3 
                rounded-lg 
                hover:bg-accent-secondary 
                transition-all
                mb-4
              "
            >
              Sign Up
            </button>
          </form>
        )}

        {/* Google Sign-In Button */}
        <div className="mt-4 text-center">
          <button 
            onClick={handleGoogleSignIn} 
            className="
              w-full 
              bg-white 
              text-dark-100 
              py-2 
              rounded-lg 
              flex 
              items-center 
              justify-center space-x-2 
              hover:bg-gray-200 
              transition-all
            "
          >
            <GoalIcon className="w-5 h-5" />
            <span>Sign in with Google</span>
          </button>
        </div>

        <div className="mt-4 text-center">
          <button 
            onClick={() => setIsLogin(!isLogin)} 
            className="
              text-accent-primary 
              hover:underline 
              transition-all
            "
          >
            {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Login"}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default AuthPage;