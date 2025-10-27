import { useState, useMemo } from 'react';
import { Star, ThumbsUp, ThumbsDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { Review } from '@/types';
import { markReviewHelpful } from '@/Api/ApiService';

interface ProductReviewsProps {
  productId: string;
  averageRating: number;
  totalReviews: number;
  reviews: Review[];
}

export const ProductReviews = ({ productId, averageRating, totalReviews, reviews: initialReviews }: ProductReviewsProps) => {
  const [sortBy, setSortBy] = useState('helpful');
  const [filterRating, setFilterRating] = useState('all');
  const [reviews, setReviews] = useState<Review[]>(initialReviews);

  // Calculate rating distribution from actual reviews
  const ratingDistribution = useMemo(() => {
    const distribution = [
      { stars: 5, count: 0, percentage: 0 },
      { stars: 4, count: 0, percentage: 0 },
      { stars: 3, count: 0, percentage: 0 },
      { stars: 2, count: 0, percentage: 0 },
      { stars: 1, count: 0, percentage: 0 },
    ];

    reviews.forEach(review => {
      const index = 5 - review.rating;
      if (index >= 0 && index < 5) {
        distribution[index].count++;
      }
    });

    const total = reviews.length || 1;
    distribution.forEach(item => {
      item.percentage = Math.round((item.count / total) * 100);
    });

    return distribution;
  }, [reviews]);

  const handleVoteHelpful = async (reviewId: string, helpful: boolean) => {
    try {
      await markReviewHelpful(reviewId);
      // Update local state
      setReviews(reviews.map(r =>
        r.id === reviewId
          ? { ...r, helpful_count: (r.helpful_count || 0) + 1 }
          : r
      ));
      toast.success(helpful ? 'Marked as helpful' : 'Feedback recorded');
    } catch (error) {
      console.error('Error marking review as helpful:', error);
      toast.error('Failed to record feedback');
    }
  };

  return (
    <div className="space-y-6">
      {/* Rating Summary */}
      <div className="grid md:grid-cols-3 gap-6 p-6 bg-muted rounded-lg">
        <div className="flex flex-col items-center justify-center">
          <div className="text-6xl font-bold mb-2">{averageRating.toFixed(1)}</div>
          <div className="flex items-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-5 h-5 ${i < Math.floor(averageRating) ? 'fill-warning text-warning' : 'text-muted-foreground'
                  }`}
              />
            ))}
          </div>
          <p className="text-sm text-muted-foreground">{totalReviews} reviews</p>
        </div>

        <div className="md:col-span-2 space-y-2">
          {ratingDistribution.map((dist) => (
            <div key={dist.stars} className="flex items-center gap-3">
              <div className="flex items-center gap-1 w-16">
                <span className="text-sm font-medium">{dist.stars}</span>
                <Star className="w-4 h-4 fill-warning text-warning" />
              </div>
              <div className="flex-1 h-2 bg-muted-foreground/20 rounded-full overflow-hidden">
                <div
                  className="h-full bg-warning rounded-full"
                  style={{ width: `${dist.percentage}%` }}
                />
              </div>
              <span className="text-sm text-muted-foreground w-12 text-right">{dist.count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-full sm:w-[200px]">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="helpful">Most Helpful</SelectItem>
            <SelectItem value="recent">Most Recent</SelectItem>
            <SelectItem value="highest">Highest Rating</SelectItem>
            <SelectItem value="lowest">Lowest Rating</SelectItem>
          </SelectContent>
        </Select>

        <Select value={filterRating} onValueChange={setFilterRating}>
          <SelectTrigger className="w-full sm:w-[200px]">
            <SelectValue placeholder="Filter by rating" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Ratings</SelectItem>
            <SelectItem value="5">5 Stars</SelectItem>
            <SelectItem value="4">4 Stars</SelectItem>
            <SelectItem value="3">3 Stars</SelectItem>
            <SelectItem value="2">2 Stars</SelectItem>
            <SelectItem value="1">1 Star</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Reviews List */}
      <div className="space-y-6">
        {reviews.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No reviews yet. Be the first to review this product!</p>
          </div>
        ) : (
          reviews.map((review) => {
            const customerName = review.customer?.name || review.customer?.email || 'Anonymous';
            const reviewDate = new Date(review.createdAt || review.created_at || '').toLocaleDateString();

            return (
              <div key={review.id}>
                <div className="flex items-start gap-4">
                  <Avatar className="w-10 h-10">
                    <AvatarFallback>{customerName.split(' ').map((n: string) => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <p className="font-semibold">{customerName}</p>
                      {(review.isVerifiedPurchase || review.is_verified_purchase) && (
                        <Badge variant="secondary" className="text-xs">
                          Verified Purchase
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${i < review.rating ? 'fill-warning text-warning' : 'text-muted-foreground'
                              }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-muted-foreground">{reviewDate}</span>
                    </div>
                    {review.title && (
                      <p className="font-semibold mb-1">{review.title}</p>
                    )}
                    <p className="text-muted-foreground mb-3">{review.comment}</p>
                    {review.images && review.images.length > 0 && (
                      <div className="flex gap-2 mb-3">
                        {review.images.map((image, index) => (
                          <img
                            key={index}
                            src={image}
                            alt={`Review ${index + 1}`}
                            className="w-20 h-20 object-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity"
                          />
                        ))}
                      </div>
                    )}
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-muted-foreground">Was this helpful?</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleVoteHelpful(review.id, true)}
                        className="gap-1"
                      >
                        <ThumbsUp className="w-4 h-4" />
                        {review.helpfulCount || review.helpful_count || 0}
                      </Button>
                    </div>
                  </div>
                </div>
                <Separator className="mt-6" />
              </div>
            );
          })
        )}
      </div>

      {/* Load More */}
      <div className="flex justify-center">
        <Button variant="outline" size="lg">
          Load More Reviews
        </Button>
      </div>
    </div>
  );
};
