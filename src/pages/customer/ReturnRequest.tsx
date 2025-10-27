import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { TopNav } from '@/components/common/TopNav';
import { BottomNav } from '@/components/common/BottomNav';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { ArrowLeft, Upload, X, CheckCircle, Package } from 'lucide-react';
import { useResponsive } from '@/hooks/useResponsive';
import { toast } from 'sonner';
import { z } from 'zod';
import { getOrder, createReturnRequest } from '@/Api/ApiService';
import { Order } from '@/types';

const returnSchema = z.object({
  reason: z.string().min(1, { message: "Please select a reason" }),
  condition: z.string().min(1, { message: "Please select item condition" }),
  description: z.string().trim().min(20, { message: "Please provide at least 20 characters" }).max(1000, { message: "Description too long" }),
  refundMethod: z.string().min(1, { message: "Please select refund method" }),
});

const ReturnRequest = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { isMobile } = useResponsive();
  const [step, setStep] = useState(1);
  const [images, setImages] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    reason: '',
    condition: '',
    description: '',
    refundMethod: 'original',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      if (!orderId) return;

      try {
        setLoading(true);
        const data = await getOrder(orderId);
        setOrder(data);
      } catch (err) {
        console.error('Error fetching order:', err);
        toast.error('Failed to load order details');
        navigate('/orders');
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId, navigate]);

  const handleImageUpload = () => {
    if (images.length >= 5) {
      toast.error('Maximum 5 images allowed');
      return;
    }
    toast.info('Image upload functionality coming soon');
    // Simulate image upload
    setImages([...images, `/placeholder.svg?${Date.now()}`]);
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    if (!orderId) return;

    setErrors({});
    setIsSubmitting(true);

    try {
      const validatedData = returnSchema.parse(formData);

      await createReturnRequest({
        order: orderId,
        reason: validatedData.description,
        items: order?.items.map(item => ({
          product: item.product,
          quantity: item.quantity
        })) || [],
        images
      });

      toast.success('Return request submitted successfully!');
      setStep(3);
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors: Record<string, string> = {};
        error.errors.forEach(err => {
          if (err.path[0]) {
            fieldErrors[err.path[0] as string] = err.message;
          }
        });
        setErrors(fieldErrors);
        toast.error('Please fix the errors in the form');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (step === 3) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <TopNav />
        <main className={`flex-1 flex items-center justify-center px-4 ${isMobile ? 'pb-20' : ''}`}>
          <Card className="max-w-2xl w-full">
            <CardContent className="p-8 text-center">
              <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10 text-success" />
              </div>
              <h2 className="text-3xl font-bold mb-3">Return Request Submitted!</h2>
              <p className="text-muted-foreground mb-2">Your return request has been submitted successfully.</p>
              <p className="text-muted-foreground mb-6">Return Request ID: <strong>RET-{Date.now()}</strong></p>

              <div className="bg-muted p-4 rounded-lg mb-6 text-left">
                <h3 className="font-semibold mb-2">What happens next?</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• We'll review your request within 24 hours</li>
                  <li>• Once approved, you'll receive a prepaid return label via email</li>
                  <li>• Pack the item securely and attach the label</li>
                  <li>• Drop it off at any carrier location</li>
                  <li>• Refund will be processed once we receive and inspect the item</li>
                </ul>
              </div>

              <div className="flex gap-3 justify-center">
                <Button variant="outline" onClick={() => navigate('/orders')}>
                  View Orders
                </Button>
                <Button variant="gradient" onClick={() => navigate('/')}>
                  Go to Home
                </Button>
              </div>
            </CardContent>
          </Card>
        </main>
        {isMobile && <BottomNav />}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <TopNav />

      <main className={`container mx-auto px-4 py-6 ${isMobile ? 'pb-20' : ''}`}>
        <Button
          variant="ghost"
          onClick={() => navigate(`/orders/${orderId}`)}
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Order
        </Button>

        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-6">Return Request</h1>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              {step === 1 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Return Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Return Reason */}
                    <div className="space-y-2">
                      <Label htmlFor="reason">Reason for Return *</Label>
                      <Select value={formData.reason} onValueChange={(value) => setFormData({ ...formData, reason: value })}>
                        <SelectTrigger className={errors.reason ? 'border-destructive' : ''}>
                          <SelectValue placeholder="Select a reason" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="defective">Defective or doesn't work</SelectItem>
                          <SelectItem value="wrong-item">Received wrong item</SelectItem>
                          <SelectItem value="not-as-described">Not as described</SelectItem>
                          <SelectItem value="damaged">Arrived damaged</SelectItem>
                          <SelectItem value="size-fit">Wrong size or doesn't fit</SelectItem>
                          <SelectItem value="changed-mind">Changed my mind</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      {errors.reason && <p className="text-sm text-destructive">{errors.reason}</p>}
                    </div>

                    {/* Item Condition */}
                    <div className="space-y-2">
                      <Label>Item Condition *</Label>
                      <RadioGroup value={formData.condition} onValueChange={(value) => setFormData({ ...formData, condition: value })}>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="unopened" id="unopened" />
                          <Label htmlFor="unopened" className="font-normal cursor-pointer">
                            Unopened - Item is still sealed in original packaging
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="opened-unused" id="opened-unused" />
                          <Label htmlFor="opened-unused" className="font-normal cursor-pointer">
                            Opened but unused - All tags and packaging intact
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="used" id="used" />
                          <Label htmlFor="used" className="font-normal cursor-pointer">
                            Used - Item has been used
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="defective" id="defective" />
                          <Label htmlFor="defective" className="font-normal cursor-pointer">
                            Defective or damaged
                          </Label>
                        </div>
                      </RadioGroup>
                      {errors.condition && <p className="text-sm text-destructive">{errors.condition}</p>}
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                      <Label htmlFor="description">Detailed Description *</Label>
                      <Textarea
                        id="description"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        rows={5}
                        placeholder="Please describe the issue in detail..."
                        className={errors.description ? 'border-destructive' : ''}
                      />
                      <p className="text-xs text-muted-foreground">
                        {formData.description.length}/1000 characters
                      </p>
                      {errors.description && <p className="text-sm text-destructive">{errors.description}</p>}
                    </div>

                    {/* Image Upload */}
                    <div className="space-y-2">
                      <Label>Upload Images (Optional)</Label>
                      <p className="text-sm text-muted-foreground mb-3">
                        Add up to 5 images showing the item condition or issue
                      </p>
                      <div className="grid grid-cols-3 md:grid-cols-5 gap-4">
                        {images.map((image, index) => (
                          <div key={index} className="relative group aspect-square">
                            <img src={image} alt={`Upload ${index + 1}`} className="w-full h-full object-cover rounded-lg border" />
                            <button
                              type="button"
                              onClick={() => removeImage(index)}
                              className="absolute top-1 right-1 w-6 h-6 rounded-full bg-destructive text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                        {images.length < 5 && (
                          <button
                            type="button"
                            onClick={handleImageUpload}
                            className="aspect-square border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center hover:border-primary transition-colors"
                          >
                            <Upload className="w-6 h-6 text-muted-foreground mb-1" />
                            <span className="text-xs text-muted-foreground">Upload</span>
                          </button>
                        )}
                      </div>
                    </div>

                    <Button variant="gradient" onClick={() => setStep(2)} className="w-full">
                      Continue to Refund Options
                    </Button>
                  </CardContent>
                </Card>
              )}

              {step === 2 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Refund Method</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <Label>How would you like to receive your refund? *</Label>
                      <RadioGroup value={formData.refundMethod} onValueChange={(value) => setFormData({ ...formData, refundMethod: value })}>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg">
                          <RadioGroupItem value="original" id="original" />
                          <Label htmlFor="original" className="font-normal cursor-pointer flex-1">
                            <div>
                              <p className="font-semibold">Original Payment Method</p>
                              <p className="text-sm text-muted-foreground">Refund to your Visa ending in 4242</p>
                              <p className="text-xs text-muted-foreground mt-1">Processing time: 5-10 business days</p>
                            </div>
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg">
                          <RadioGroupItem value="store-credit" id="store-credit" />
                          <Label htmlFor="store-credit" className="font-normal cursor-pointer flex-1">
                            <div>
                              <p className="font-semibold">Store Credit</p>
                              <p className="text-sm text-muted-foreground">Get 10% bonus credit for future purchases</p>
                              <p className="text-xs text-muted-foreground mt-1">Processing time: Instant once approved</p>
                            </div>
                          </Label>
                        </div>
                      </RadioGroup>
                      {errors.refundMethod && <p className="text-sm text-destructive">{errors.refundMethod}</p>}
                    </div>

                    <div className="bg-muted p-4 rounded-lg">
                      <h4 className="font-semibold mb-2">Return Shipping</h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        {formData.reason === 'defective' || formData.reason === 'wrong-item' || formData.reason === 'damaged'
                          ? '✓ Free return shipping (prepaid label will be provided)'
                          : '• Return shipping: $7.99 (deducted from refund)'}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Original shipping charges are non-refundable unless the item was defective or incorrect.
                      </p>
                    </div>

                    <div className="flex gap-3">
                      <Button variant="outline" onClick={() => setStep(1)} className="flex-1">
                        Back
                      </Button>
                      <Button variant="gradient" onClick={handleSubmit} disabled={isSubmitting} className="flex-1">
                        {isSubmitting ? 'Submitting...' : 'Submit Return Request'}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Order Summary Sidebar */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Order Number</p>
                    <p className="font-semibold">{order?.order_number}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Order Date</p>
                    <p className="font-semibold">{order?.created_at ? new Date(order.created_at).toLocaleDateString() : 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Order Total</p>
                    <p className="font-semibold">${order?.total.toFixed(2)}</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="w-5 h-5" />
                    Items to Return
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {order?.items.map((item) => (
                    <div key={item.id} className="flex gap-3">
                      <img src={item.product_image} alt={item.product_name} className="w-16 h-16 rounded object-cover" />
                      <div className="flex-1">
                        <p className="font-semibold text-sm">{item.product_name}</p>
                        <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                        <p className="text-sm font-semibold">${item.price.toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Need Help?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">
                    Have questions about returns?
                  </p>
                  <a href="/refund-policy" target="_blank">
                    <Button variant="outline" size="sm" className="w-full mb-2">
                      View Return Policy
                    </Button>
                  </a>
                  <a href="/contact">
                    <Button variant="outline" size="sm" className="w-full">
                      Contact Support
                    </Button>
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      {isMobile && <BottomNav />}
    </div>
  );
};

export default ReturnRequest;
