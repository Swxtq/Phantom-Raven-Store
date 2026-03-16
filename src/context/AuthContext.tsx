import React, { createContext, useState, useContext, useEffect } from 'react';
import toast from 'react-hot-toast';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signInWithPopup, 
  signOut, 
  User 
} from 'firebase/auth';
import { auth, googleProvider } from '../utils/firebaseConfig.ts';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string) => Promise<void>;
  googleSignIn: () => Promise<void>;
  logout: () => Promise<void>;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  login: async () => {},
  signup: async () => {},
  googleSignIn: async () => {},
  logout: async () => {},
  loading: true
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
      setLoading(false);

      // Show toast notification when user logs in
      if (currentUser) {
        toast.success(`Welcome, ${currentUser.email?.split('@')[0] || 'User'}!`, {
          position: 'top-right',
          duration: 3000,
          style: {
            background: 'rgba(30, 41, 59, 0.8)', // dark background
            color: '#ffffff',
            backdropFilter: 'blur(10px)'
          }
        });
      }
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      toast.error('Login failed. Please check your credentials.', {
        position: 'top-right',
        style: {
          background: 'rgba(239, 68, 68, 0.2)', // red background
          color: '#ffffff',
          backdropFilter: 'blur(10px)'
        }
      });
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const signup = async (email: string, password: string) => {
    setLoading(true);
    try {
      await createUserWithEmailAndPassword(auth, email, password);
    } catch (error) {
      toast.error('Signup failed. Please try again.', {
        position: 'top-right',
        style: {
          background: 'rgba(239, 68, 68, 0.2)', // red background
          color: '#ffffff',
          backdropFilter: 'blur(10px)'
        }
      });
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const googleSignIn = async () => {
    setLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      toast.error('Google Sign-In failed. Please try again.', {
        position: 'top-right',
        style: {
          background: 'rgba(239, 68, 68, 0.2)', // red background
          color: '#ffffff',
          backdropFilter: 'blur(10px)'
        }
      });
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await signOut(auth);
      toast.success('Logged out successfully', {
        position: 'top-right',
        duration: 3000,
        style: {
          background: 'rgba(30, 41, 59, 0.8)', // dark background
          color: '#ffffff',
          backdropFilter: 'blur(10px)'
        }
      });
    } catch (error) {
      toast.error('Logout failed. Please try again.', {
        position: 'top-right',
        style: {
          background: 'rgba(239, 68, 68, 0.2)', // red background
          color: '#ffffff',
          backdropFilter: 'blur(10px)'
        }
      });
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const value = {
    user,
    login,
    signup,
    googleSignIn,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};