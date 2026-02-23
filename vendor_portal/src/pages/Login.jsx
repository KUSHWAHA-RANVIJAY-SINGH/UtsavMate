import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { Lock, Mail } from 'lucide-react';

const Login = () => {
         const [email, setEmail] = useState('');
         const [password, setPassword] = useState('');
         const [error, setError] = useState('');
         const [loading, setLoading] = useState(false);
         const { login, loginWithGoogle } = useAuth();
         const navigate = useNavigate();

         const handleSubmit = async (e) => {
                  e.preventDefault();
                  setError('');
                  setLoading(true);

                  try {
                           const user = await login(email, password);
                           toast.success('Login Successful!');
                           if (user.role === 'admin') {
                                    navigate('/admin/dashboard');
                           } else {
                                    navigate('/vendor/dashboard');
                           }
                  } catch (err) {
                           toast.error(err.message || 'Failed to log in');
                  } finally {
                           setLoading(false);
                  }
         };

         const handleGoogleLogin = async () => {
                  setError('');
                  setLoading(true);

                  try {
                           const result = await loginWithGoogle();
                           if (result.needsSignup) {
                                    // Redirect to signup prefilled with data
                                    navigate('/signup', {
                                             state: { email: result.email, ownerName: result.ownerName }
                                    });
                           } else if (result.role === 'admin') {
                                    toast.success('Login Successful!');
                                    navigate('/admin/dashboard');
                           } else {
                                    toast.success('Login Successful!');
                                    navigate('/vendor/dashboard');
                           }
                  } catch (err) {
                           toast.error(err.message || 'Failed to log in with Google');
                  } finally {
                           setLoading(false);
                  }
         };

         return (
                  <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
                           <div className="bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden">
                                    <div className="p-8">
                                             <div className="text-center mb-8">
                                                      <img src="/logo.png" alt="UtsavMate" className="h-12 w-auto mx-auto mb-4" />
                                                      <h1 className="text-3xl font-bold text-slate-900">Sign In</h1>
                                                      <p className="text-slate-600 mt-2">Access your portal</p>
                                             </div>

                                             {error && (
                                                      <div className="bg-red-50 text-red-600 p-3 rounded-md mb-6 text-sm">
                                                               {error}
                                                      </div>
                                             )}

                                             <form onSubmit={handleSubmit} className="space-y-6">
                                                      <div>
                                                               <label className="block text-sm font-medium text-slate-700 mb-2">
                                                                        Email Address
                                                               </label>
                                                               <div className="relative">
                                                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                                                 <Mail className="h-5 w-5 text-slate-400" />
                                                                        </div>
                                                                        <input
                                                                                 type="email"
                                                                                 required
                                                                                 className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                                                 placeholder="you@example.com"
                                                                                 value={email}
                                                                                 onChange={(e) => setEmail(e.target.value)}
                                                                        />
                                                               </div>
                                                      </div>

                                                      <div>
                                                               <label className="block text-sm font-medium text-slate-700 mb-2">
                                                                        Password
                                                               </label>
                                                               <div className="relative">
                                                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                                                 <Lock className="h-5 w-5 text-slate-400" />
                                                                        </div>
                                                                        <input
                                                                                 type="password"
                                                                                 required
                                                                                 className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                                                 placeholder="••••••••"
                                                                                 value={password}
                                                                                 onChange={(e) => setPassword(e.target.value)}
                                                                        />
                                                               </div>
                                                      </div>

                                                      <button
                                                               type="submit"
                                                               disabled={loading}
                                                               className="w-full bg-slate-900 text-white py-2 px-4 rounded-md hover:bg-slate-800 transition-colors duration-200 flex items-center justify-center"
                                                      >
                                                               {loading ? 'Signing in...' : 'Sign In'}
                                                      </button>
                                             </form>
                                             <div className="mt-6 flex items-center justify-between">
                                                      <span className="border-b w-1/5 lg:w-1/4"></span>
                                                      <span className="text-xs text-center text-slate-500 uppercase">or</span>
                                                      <span className="border-b w-1/5 lg:w-1/4"></span>
                                             </div>
                                             <button
                                                      type="button"
                                                      onClick={handleGoogleLogin}
                                                      disabled={loading}
                                                      className="mt-6 w-full flex items-center justify-center gap-3 px-4 py-2 border border-slate-300 rounded-md bg-white text-slate-700 hover:bg-slate-50 transition-colors focus:ring-2 focus:ring-slate-200"
                                             >
                                                      <svg className="w-5 h-5" viewBox="0 0 48 48">
                                                               <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z" />
                                                               <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z" />
                                                               <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z" />
                                                               <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z" />
                                                      </svg>
                                                      Sign in with Google
                                             </button>
                                    </div>
                                    <div className="bg-slate-50 px-8 py-4 border-t border-slate-200 text-center">
                                             <p className="text-sm text-slate-600">
                                                      Forgot your password?{' '}
                                                      <a href="#" className="text-blue-600 hover:text-blue-500 font-medium">
                                                               Contact support
                                                      </a>
                                             </p>
                                             <p className="text-sm text-slate-600 mt-3">
                                                      New to UtsavMate?{' '}
                                                      <Link to="/signup" className="text-blue-600 hover:text-blue-500 font-medium">
                                                               Create an account
                                                      </Link>
                                             </p>
                                    </div>
                           </div>
                  </div>
         );
};

export default Login;
