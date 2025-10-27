import { useState, useEffect } from 'react';
import { VendorLayout } from '@/components/Layout/VendorLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Star, MessageSquare, Send, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { getReviews, postReq } from '@/Api/ApiService';
import { Review } from '@/types';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const VendorReviews = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [filteredReviews, setFilteredReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [ratingFilter, setRatingFilter] = useState<string>('all');
  const [selectedReview, setSelectedReview] = useState<Review | null>(null);
  const [showResponseDialog, setShowResponseDialog] = useState(false);
  const [responseText, setResponseText] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchReviews();
  }, []);

  useEffect(() => {
    filterReviews();
  }, [reviews, ratingFilter]);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      // Get all reviews for vendor's products
      const data = await getReviews();
      setReviews(data);
    } catch (error) {
      console.error('Error fetching reviews:', error);
      toast.error('Failed to load reviews');
    } finally {
      setLoading(false);
    }
  };

  const filterReviews = () => {
    let filtered = reviews;

    if (ratingFilter !== 'all') {
      const rating = parseInt(ratingFilter);
      filtered = filtered.filter(review => review.rating === rating);
    }

    setFilteredReviews(filtered);
  };

  const handleRespondClick = (review: Review) => {
    setSelectedReview(review);
    setResponseText('');
    setShowResponseDialog(true);
  };

  const handleSubmitResponse = async () => {
    if (!selectedReview || !responseText.trim()) {
      toast.error('Please enter a response');
      return;
    }

    try {
      setSubmitting(true);
      await postReq('vendor-responses/', {
        review: selectedReview.id,
        comment: responseText
      });
      
      toast.success('Response submitted successfully');
      setShowResponseDialog(false);
      setResponseText('');
      setSelectedReview(null);
      fetchReviews(); // Refresh reviews
    } catch (error) {
      console.error('Error submitting response:', error);
      toast.error('Failed to submit response');
    } finally {
      setSubmitting(false);
    }
  };

  const getStarRating = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'fill-warning text-warning' : 'text-muted-foreground'}`}
      />
    ));
  };

  return (
    <VendorLayout title="Reviews" description="Manage customer reviews for your products">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Customer Reviews</h1>
            <p className="text-muted-foreground mt-1">View and respond to customer feedback</p>
          </div>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <label className="text-sm font-medium">Filter by Rating:</label>
              <Select value={ratingFilter} onValueChange={setRatingFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="All Ratings" />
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
          </CardContent>
        </Card>

        {/* Reviews List */}
        {loading ? (
          <div className="flex items-center justify-center min-h-[400px]">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : filteredReviews.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
              <MessageSquare className="w-16 h-16 text-muted-foreground" />
              <p className="text-muted-foreground">No reviews found</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredReviews.map((review) => {
              const customerName = review.customer?.name || review.customer?.email || 'Anonymous';
              const reviewDate = new Date(review.created_at || review.created_at || '').toLocaleDateString();
              const hasResponse = review.vendorResponse || review.vendorResponse;

              return (
                <Card key={review.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <Avatar className="w-10 h-10">
                        <AvatarFallback>{customerName.split(' ').map((n: string) => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <p className="font-semibold">{customerName}</p>
                          {(review.isVerifiedPurchase || review.isVerifiedPurchase) && (
                            <Badge variant="secondary" className="text-xs">
                              Verified Purchase
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-2 mb-2">
                          <div className="flex">
                            {getStarRating(review.rating)}
                          </div>
                          <span className="text-sm text-muted-foreground">{reviewDate}</span>
                        </div>
                        {review.title && (
                          <p className="font-semibold mb-1">{review.title}</p>
                        )}
                        <p className="text-muted-foreground mb-3">{review.comment}</p>
                        
                        {/* Review Images */}
                        {review.images && review.images.length > 0 && (
                          <div className="flex gap-2 mb-3">
                            {review.images.map((image, index) => (
                              <img
                                key={index}
                                src={image}
                                alt={`Review ${index + 1}`}
                                className="w-20 h-20 object-cover rounded-lg border"
                              />
                            ))}
                          </div>
                        )}

                        {/* Vendor Response */}
                        {hasResponse && (
                          <div className="mt-4 p-4 bg-muted rounded-lg">
                            <p className="text-sm font-semibold mb-2">Your Response:</p>
                            <p className="text-sm text-muted-foreground">
                              {hasResponse.comment}
                            </p>
                            <p className="text-xs text-muted-foreground mt-2">
                              {new Date(hasResponse.createdAt || hasResponse.createdAt || '').toLocaleDateString()}
                            </p>
                          </div>
                        )}

                        {/* Response Button */}
                        {!hasResponse && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleRespondClick(review)}
                            className="mt-3"
                          >
                            <MessageSquare className="w-4 h-4 mr-2" />
                            Respond to Review
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>

      {/* Response Dialog */}
      <Dialog open={showResponseDialog} onOpenChange={setShowResponseDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Respond to Review</DialogTitle>
            <DialogDescription>
              Write a professional response to this customer review. Your response will be visible to all customers.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            {selectedReview && (
              <div className="p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex">
                    {getStarRating(selectedReview.rating)}
                  </div>
                </div>
                <p className="text-sm">{selectedReview.comment}</p>
              </div>
            )}
            <Textarea
              placeholder="Write your response..."
              value={responseText}
              onChange={(e) => setResponseText(e.target.value)}
              rows={5}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowResponseDialog(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleSubmitResponse}
              disabled={submitting || !responseText.trim()}
            >
              {submitting ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Send className="w-4 h-4 mr-2" />}
              Submit Response
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </VendorLayout>
  );
};

export default VendorReviews;

