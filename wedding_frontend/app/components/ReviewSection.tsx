"use client";

import React, { useState, useEffect } from 'react';
import { useCustomerAuth } from '../context/AuthContext';
import { Star, Loader2, User as UserIcon } from 'lucide-react';

interface Review {
         _id: string;
         customerName: string;
         rating: number;
         comment: string;
         createdAt: string;
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'https://functionwale.onrender.com';

export default function ReviewSection({ vendorId, vendorName }: { vendorId: string; vendorName: string }) {
         const { user, loginWithGoogle } = useCustomerAuth();
         const [reviews, setReviews] = useState<Review[]>([]);
         const [loadingReviews, setLoadingReviews] = useState(true);

         // Form State
         const [rating, setRating] = useState(5);
         const [comment, setComment] = useState('');
         const [isSubmitting, setIsSubmitting] = useState(false);
         const [submitSuccess, setSubmitSuccess] = useState(false);
         const [error, setError] = useState('');

         useEffect(() => {
                  fetchReviews();
         }, [vendorId]);

         const fetchReviews = async () => {
                  try {
                           setLoadingReviews(true);
                           const res = await fetch(`${API_BASE}/api/reviews/vendor/${vendorId}`);
                           if (res.ok) {
                                    const data = await res.json();
                                    setReviews(data);
                           }
                  } catch (err) {
                           console.error("Failed to fetch reviews:", err);
                  } finally {
                           setLoadingReviews(false);
                  }
         };

         const handleSubmit = async (e: React.FormEvent) => {
                  e.preventDefault();
                  if (!user) return;

                  setIsSubmitting(true);
                  setError('');

                  try {
                           const res = await fetch(`${API_BASE}/api/reviews`, {
                                    method: 'POST',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify({
                                             vendorId,
                                             rating,
                                             comment,
                                             customerName: user.displayName || 'Customer',
                                             customerEmail: user.email,
                                    }),
                           });

                           if (res.ok) {
                                    setSubmitSuccess(true);
                                    setComment('');
                                    setRating(5);
                                    // We don't fetch reviews here because the new review is isApproved: false
                                    // Meaning it won't show up anyway until admin approves.
                           } else {
                                    const data = await res.json();
                                    setError(data.message || 'Failed to submit review.');
                           }
                  } catch (err) {
                           setError('An error occurred while submitting.');
                  } finally {
                           setIsSubmitting(false);
                  }
         };

         return (
                  <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 mt-12">
                           <h3 className="text-2xl font-bold text-slate-800 mb-8">Customer Reviews</h3>

                           {/* Write a Review Section */}
                           <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 mb-10">
                                    <h4 className="text-lg font-semibold text-slate-700 mb-4">Write a Review for {vendorName}</h4>

                                    {!user ? (
                                             <div>
                                                      <p className="text-slate-600 mb-4 text-sm">Please sign in to share your experience with other couples.</p>
                                                      <button
                                                               onClick={loginWithGoogle}
                                                               className="flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-lg bg-white text-slate-700 hover:bg-slate-50 font-medium transition-colors"
                                                      >
                                                               <svg className="w-5 h-5" viewBox="0 0 48 48">
                                                                        <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z" />
                                                                        <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z" />
                                                                        <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z" />
                                                                        <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z" />
                                                               </svg>
                                                               Login with Google to review
                                                      </button>
                                             </div>
                                    ) : submitSuccess ? (
                                             <div className="bg-green-50 text-green-700 border border-green-200 p-4 rounded-lg flex items-start gap-3">
                                                      <div className="mt-0.5"><Star className="fill-green-600 text-green-600 h-5 w-5" /></div>
                                                      <div>
                                                               <p className="font-semibold">Thank you for your review!</p>
                                                               <p className="text-sm mt-1">Your review has been submitted and is pending admin approval. It will appear here shortly if approved.</p>
                                                      </div>
                                                      <button
                                                               className="ml-auto text-sm text-green-800 underline"
                                                               onClick={() => setSubmitSuccess(false)}
                                                      >
                                                               Write another
                                                      </button>
                                             </div>
                                    ) : (
                                             <form onSubmit={handleSubmit} className="space-y-4">
                                                      <div>
                                                               <label className="block text-sm font-medium text-slate-700 mb-1">Rating</label>
                                                               <div className="flex gap-2">
                                                                        {[1, 2, 3, 4, 5].map((star) => (
                                                                                 <button
                                                                                          key={star}
                                                                                          type="button"
                                                                                          onClick={() => setRating(star)}
                                                                                          className="focus:outline-none transition-transform hover:scale-110"
                                                                                 >
                                                                                          <Star
                                                                                                   className={`h-8 w-8 ${star <= rating ? 'fill-yellow-400 text-yellow-500' : 'text-slate-300'}`}
                                                                                          />
                                                                                 </button>
                                                                        ))}
                                                               </div>
                                                      </div>

                                                      <div>
                                                               <label className="block text-sm font-medium text-slate-700 mb-1">Comment</label>
                                                               <textarea
                                                                        required
                                                                        rows={4}
                                                                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition-shadow"
                                                                        placeholder="Tell us about your experience..."
                                                                        value={comment}
                                                                        onChange={(e) => setComment(e.target.value)}
                                                               />
                                                      </div>

                                                      {error && <p className="text-red-600 text-sm">{error}</p>}

                                                      <button
                                                               type="submit"
                                                               disabled={isSubmitting}
                                                               className="bg-slate-900 text-white px-6 py-2.5 rounded-lg hover:bg-slate-800 font-medium transition-colors flex items-center justify-center min-w-[140px]"
                                                      >
                                                               {isSubmitting ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Submit Review'}
                                                      </button>
                                             </form>
                                    )}
                           </div>

                           {/* Reviews List */}
                           <div>
                                    {loadingReviews ? (
                                             <div className="flex justify-center p-8">
                                                      <Loader2 className="h-8 w-8 text-rose-500 animate-spin" />
                                             </div>
                                    ) : reviews.length === 0 ? (
                                             <div className="text-center py-12 px-4 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50">
                                                      <Star className="h-12 w-12 text-slate-300 mx-auto mb-3" />
                                                      <p className="text-slate-600 font-medium">🌟 No reviews yet.</p>
                                                      <p className="text-slate-500 text-sm mt-1">Be the first to review {vendorName}!</p>
                                             </div>
                                    ) : (
                                             <div className="space-y-6">
                                                      {reviews.map((review) => (
                                                               <div key={review._id} className="border-b border-slate-100 last:border-0 pb-6 last:pb-0">
                                                                        <div className="flex items-center gap-4 mb-3">
                                                                                 <div className="h-10 w-10 bg-rose-100 rounded-full flex items-center justify-center text-rose-600 shrink-0">
                                                                                          <UserIcon size={20} />
                                                                                 </div>
                                                                                 <div>
                                                                                          <h5 className="font-semibold text-slate-800">{review.customerName}</h5>
                                                                                          <div className="flex items-center gap-2 mt-0.5">
                                                                                                   <div className="flex">
                                                                                                            {[1, 2, 3, 4, 5].map((star) => (
                                                                                                                     <Star
                                                                                                                              key={star}
                                                                                                                              className={`h-3 w-3 ${star <= review.rating ? 'fill-yellow-400 text-yellow-500' : 'text-slate-200'}`}
                                                                                                                     />
                                                                                                            ))}
                                                                                                   </div>
                                                                                                   <span className="text-xs text-slate-500">
                                                                                                            {new Date(review.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}
                                                                                                   </span>
                                                                                          </div>
                                                                                 </div>
                                                                        </div>
                                                                        <p className="text-slate-600 pl-14">{review.comment}</p>
                                                               </div>
                                                      ))}
                                             </div>
                                    )}
                           </div>
                  </div>
         );
}
