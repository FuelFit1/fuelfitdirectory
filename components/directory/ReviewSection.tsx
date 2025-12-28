'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from '@/components/shared/GlassCard';
import { Button } from '@/components/shared/Button';
import { Star, ThumbsUp } from 'lucide-react';
import { useAuth } from '@/components/auth/AuthProvider';
import { SignInModal } from '@/components/auth/SignInModal';
import { addDoc, collection, query, where, getDocs, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { format } from 'date-fns';

interface Review {
  id: string;
  listingId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: Timestamp;
  helpfulCount: number;
}

interface ReviewSectionProps {
  listingId: string;
  listingName: string;
}

export function ReviewSection({ listingId, listingName }: ReviewSectionProps) {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [showSignIn, setShowSignIn] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);

  // Review form state
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchReviews();
  }, [listingId]);

  async function fetchReviews() {
    try {
      const q = query(
        collection(db, 'reviews'),
        where('listingId', '==', listingId)
      );
      const snapshot = await getDocs(q);
      const reviewData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Review[];

      setReviews(reviewData.sort((a, b) => b.createdAt.seconds - a.createdAt.seconds));
    } catch (error) {
      console.error('Failed to fetch reviews:', error);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmitReview(e: React.FormEvent) {
    e.preventDefault();

    if (!user) {
      setShowSignIn(true);
      return;
    }

    setSubmitting(true);

    try {
      await addDoc(collection(db, 'reviews'), {
        listingId,
        userId: user.uid,
        userName: user.displayName || 'Anonymous',
        rating,
        comment,
        createdAt: Timestamp.now(),
        helpfulCount: 0,
      });

      // Refresh reviews
      await fetchReviews();
      setShowReviewForm(false);
      setComment('');
      setRating(5);
    } catch (error) {
      console.error('Failed to submit review:', error);
      alert('Failed to submit review. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  const averageRating = reviews.length > 0
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    : 0;

  return (
    <div>
      {/* Review Summary */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-6">
          Reviews & Ratings
        </h2>

        <GlassCard className="p-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* Average Rating */}
            <div className="text-center">
              <div className="text-6xl font-bold text-premium-gold mb-2">
                {averageRating.toFixed(1)}
              </div>
              <div className="flex items-center gap-1 mb-2 justify-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={24}
                    className={
                      star <= Math.round(averageRating)
                        ? 'fill-premium-gold text-premium-gold'
                        : 'text-gray-600'
                    }
                  />
                ))}
              </div>
              <p className="text-gray-400">
                Based on {reviews.length} review{reviews.length !== 1 ? 's' : ''}
              </p>
            </div>

            {/* Rating Distribution */}
            <div className="flex-1 w-full">
              {[5, 4, 3, 2, 1].map((stars) => {
                const count = reviews.filter((r) => r.rating === stars).length;
                const percentage = reviews.length > 0 ? (count / reviews.length) * 100 : 0;

                return (
                  <div key={stars} className="flex items-center gap-3 mb-2">
                    <span className="text-sm text-gray-400 w-8">{stars}★</span>
                    <div className="flex-1 h-2 bg-deep-space-light rounded-full overflow-hidden">
                      <div
                        className="h-full bg-premium-gold rounded-full transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <span className="text-sm text-gray-400 w-8">{count}</span>
                  </div>
                );
              })}
            </div>

            {/* Write Review Button */}
            <div>
              <Button
                onClick={() => setShowReviewForm(!showReviewForm)}
                variant="primary"
              >
                Write a Review
              </Button>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Review Form */}
      {showReviewForm && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mb-8"
        >
          <GlassCard className="p-6">
            <h3 className="text-xl font-bold text-white mb-4">
              Write Your Review for {listingName}
            </h3>

            <form onSubmit={handleSubmitReview}>
              {/* Star Rating */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Rating
                </label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="transition-transform hover:scale-110"
                    >
                      <Star
                        size={32}
                        className={
                          star <= rating
                            ? 'fill-premium-gold text-premium-gold'
                            : 'text-gray-600'
                        }
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Comment */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Your Review
                </label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  required
                  rows={4}
                  placeholder="Share your experience..."
                  className="w-full px-4 py-3 bg-deep-space/50 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-life-cyan transition-all resize-none"
                />
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <Button type="submit" variant="primary" isLoading={submitting}>
                  Submit Review
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setShowReviewForm(false)}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </GlassCard>
        </motion.div>
      )}

      {/* Reviews List */}
      <div className="space-y-4">
        {loading ? (
          [1, 2, 3].map((i) => (
            <GlassCard key={i} className="p-6 animate-pulse">
              <div className="h-24 bg-deep-space-light rounded" />
            </GlassCard>
          ))
        ) : reviews.length === 0 ? (
          <GlassCard className="p-12 text-center">
            <div className="text-6xl mb-4">⭐</div>
            <h3 className="text-xl font-bold text-white mb-2">No Reviews Yet</h3>
            <p className="text-gray-400">Be the first to review {listingName}!</p>
          </GlassCard>
        ) : (
          reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <GlassCard className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className="font-semibold text-white">{review.userName}</span>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            size={16}
                            className={
                              star <= review.rating
                                ? 'fill-premium-gold text-premium-gold'
                                : 'text-gray-600'
                            }
                          />
                        ))}
                      </div>
                    </div>
                    <span className="text-sm text-gray-400">
                      {format(review.createdAt.toDate(), 'MMMM d, yyyy')}
                    </span>
                  </div>
                </div>

                <p className="text-gray-300 mb-4 leading-relaxed">{review.comment}</p>

                <button className="flex items-center gap-2 text-sm text-gray-400 hover:text-life-cyan transition-colors">
                  <ThumbsUp size={14} />
                  Helpful ({review.helpfulCount})
                </button>
              </GlassCard>
            </motion.div>
          ))
        )}
      </div>

      <SignInModal isOpen={showSignIn} onClose={() => setShowSignIn(false)} />
    </div>
  );
}
