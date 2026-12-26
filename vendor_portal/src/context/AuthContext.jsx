import { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, googleProvider } from '../firebase';
import { signInWithPopup } from 'firebase/auth';

const AuthContext = createContext();

export const useAuth = () => {
         return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
         const [user, setUser] = useState(null);
         const [loading, setLoading] = useState(true);

         useEffect(() => {
                  const initAuth = () => {
                           try {
                                    // Check for stored user
                                    const storedUser = localStorage.getItem('user');
                                    if (storedUser) {
                                             const parsedUser = JSON.parse(storedUser);
                                             if (parsedUser && typeof parsedUser === 'object') {
                                                      setUser(parsedUser);
                                             }
                                    }
                           } catch (error) {
                                    console.error('Error initializing auth state from localStorage:', error);
                                    // If localStorage is corrupted, clear it to prevent infinite crashes
                                    localStorage.removeItem('user');
                           } finally {
                                    setLoading(false);
                           }
                  };

                  initAuth();
         }, []);

         // Allow overriding via VITE_API_BASE_URL (for local dev) or use the deployed Render backend by default
         const API_BASE = import.meta.env.VITE_API_BASE_URL || 'https://functionwale.onrender.com';

         const signup = async (userData) => {
                  try {
                           const response = await fetch(`${API_BASE}/api/auth/signup`, {
                                    method: 'POST',
                                    headers: {
                                             'Content-Type': 'application/json',
                                    },
                                    body: JSON.stringify(userData),
                           });

                           const data = await response.json();

                           if (!response.ok) {
                                    throw new Error(data.message || 'Signup failed');
                           }

                           setUser(data);
                           localStorage.setItem('user', JSON.stringify(data));
                           return data;
                  } catch (error) {
                           console.error('Signup Error:', error);
                           throw error;
                  }
         };

         const login = async (email, password) => {
                  try {
                           const response = await fetch(`${API_BASE}/api/auth/login`, {
                                    method: 'POST',
                                    headers: {
                                             'Content-Type': 'application/json',
                                    },
                                    body: JSON.stringify({ email, password }),
                           });

                           const data = await response.json();

                           if (!response.ok) {
                                    throw new Error(data.message || 'Login failed');
                           }

                           setUser(data);
                           localStorage.setItem('user', JSON.stringify(data));
                           return data;
                  } catch (error) {
                           console.error('Login Error:', error);
                           throw error;
                  }
         };

         const logout = () => {
                  setUser(null);
                  localStorage.removeItem('user');
         };

         const loginWithGoogle = async () => {
                  try {
                           const result = await signInWithPopup(auth, googleProvider);
                           const firebaseUser = result.user;

                           const idToken = await firebaseUser.getIdToken();

                           const response = await fetch(`${API_BASE}/api/auth/google`, {
                                    method: 'POST',
                                    headers: {
                                             'Content-Type': 'application/json',
                                    },
                                    body: JSON.stringify({
                                             idToken,
                                             email: firebaseUser.email,
                                             ownerName: firebaseUser.displayName || 'Vendor'
                                    }),
                           });

                           const data = await response.json();

                           if (!response.ok) {
                                    throw new Error(data.message || 'Google login failed');
                           }

                           if (data.needsSignup) {
                                    // Let the Login component handle the redirect since context doesn't have useNavigate directly accessible reliably here if we're not inside a component
                                    return { needsSignup: true, ...data };
                           } else {
                                    setUser(data);
                                    localStorage.setItem('user', JSON.stringify(data));
                                    return data;
                           }
                  } catch (error) {
                           console.error('Google Login Error:', error);
                           throw error;
                  }
         };

         const value = {
                  user,
                  setUser,
                  login,
                  loginWithGoogle,
                  signup,
                  logout,
                  loading,
                  API_BASE
         };

         return (
                  <AuthContext.Provider value={value}>
                           {loading ? (
                                    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
                                             <div className="w-12 h-12 border-4 border-rose-200 border-t-rose-500 rounded-full animate-spin mb-4"></div>
                                             <p className="text-slate-600 font-bold animate-pulse">Initializing Portal...</p>
                                    </div>
                           ) : (
                                    children
                           )}
                  </AuthContext.Provider>
         );
};
