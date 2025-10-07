import { useState, useEffect } from 'react';
import { TopNav } from '@/components/common/TopNav';
import { BottomNav } from '@/components/common/BottomNav';
import { useResponsive } from '@/hooks/useResponsive';
import { useCart } from '@/hooks/useCart';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { CreditCard, Truck, MapPin, CheckCircle, Wallet, Banknote, Smartphone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useAuth } from '@/hooks/useAuth';

const Checkout = () => {
  const { isMobile } = useResponsive();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { items, getTotal, clearCart } = useCart();
  const [step, setStep] = useState<'shipping' | 'payment' | 'review'>('shipping');
  const [paymentMethod, setPaymentMethod] = useState('card');

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      toast.error('Please login to continue');
      navigate('/login', { state: { from: '/checkout' } });
    }
  }, [isAuthenticated, navigate]);

  // Redirect to cart if cart is empty
  useEffect(() => {
    if (items.length === 0) {
      toast.error('Your cart is empty');
      navigate('/cart');
    }
  }, [items.length, navigate]);

  const total = getTotal();
  const shipping = 0;
  const tax = total * 0.1;
  const finalTotal = total + shipping + tax;

  const handlePlaceOrder = () => {
    toast.success('Order placed successfully!', {
      description: 'Thank you for your purchase',
    });
    clearCart();
    navigate('/orders');
  };

  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      
      <main className={`container mx-auto px-4 py-6 ${isMobile ? 'pb-20' : ''}`}>
        <h1 className="text-3xl font-bold mb-6">Checkout</h1>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8 gap-4">
          <div className={`flex items-center gap-2 ${step === 'shipping' ? 'text-primary' : 'text-muted-foreground'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              step === 'shipping' ? 'bg-primary text-primary-foreground' : 'bg-muted'
            }`}>
              1
            </div>
            <span className="hidden sm:inline">Shipping</span>
          </div>
          <div className="w-12 h-0.5 bg-border" />
          <div className={`flex items-center gap-2 ${step === 'payment' ? 'text-primary' : 'text-muted-foreground'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              step === 'payment' ? 'bg-primary text-primary-foreground' : 'bg-muted'
            }`}>
              2
            </div>
            <span className="hidden sm:inline">Payment</span>
          </div>
          <div className="w-12 h-0.5 bg-border" />
          <div className={`flex items-center gap-2 ${step === 'review' ? 'text-primary' : 'text-muted-foreground'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              step === 'review' ? 'bg-primary text-primary-foreground' : 'bg-muted'
            }`}>
              3
            </div>
            <span className="hidden sm:inline">Review</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {step === 'shipping' && (
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center gap-3 mb-6">
                  <MapPin className="w-6 h-6 text-primary" />
                  <h2 className="text-xl font-bold">Shipping Address</h2>
                </div>

                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" placeholder="John" />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" placeholder="Doe" />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="address">Address</Label>
                    <Input id="address" placeholder="123 Main St" />
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="city">City</Label>
                      <Input id="city" placeholder="New York" />
                    </div>
                    <div>
                      <Label htmlFor="state">State</Label>
                      <Input id="state" placeholder="NY" />
                    </div>
                    <div>
                      <Label htmlFor="zip">ZIP Code</Label>
                      <Input id="zip" placeholder="10001" />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" placeholder="+1 234 567 8900" />
                  </div>

                  <Button variant="gradient" size="lg" className="w-full" onClick={() => setStep('payment')}>
                    Continue to Payment
                  </Button>
                </div>
              </div>
            )}

            {step === 'payment' && (
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center gap-3 mb-6">
                  <CreditCard className="w-6 h-6 text-primary" />
                  <h2 className="text-xl font-bold">Payment Method</h2>
                </div>

                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-3 mb-6">
                  {/* Credit/Debit Card */}
                  <div className={`flex items-center space-x-3 border rounded-lg p-4 transition-colors cursor-pointer ${
                    paymentMethod === 'card' ? 'border-primary bg-primary/5' : 'border-border'
                  }`}>
                    <RadioGroupItem value="card" id="card" />
                    <Label htmlFor="card" className="flex-1 cursor-pointer">
                      <div className="font-semibold">Credit/Debit Card</div>
                      <div className="text-xs text-muted-foreground">Visa, Mastercard, Amex</div>
                    </Label>
                    <CreditCard className="w-5 h-5 text-muted-foreground" />
                  </div>

                  {/* Cash on Delivery */}
                  <div className={`flex items-center space-x-3 border rounded-lg p-4 transition-colors cursor-pointer ${
                    paymentMethod === 'cod' ? 'border-primary bg-primary/5' : 'border-border'
                  }`}>
                    <RadioGroupItem value="cod" id="cod" />
                    <Label htmlFor="cod" className="flex-1 cursor-pointer">
                      <div className="font-semibold">Cash on Delivery</div>
                      <div className="text-xs text-muted-foreground">Pay when you receive</div>
                    </Label>
                    <Banknote className="w-5 h-5 text-muted-foreground" />
                  </div>

                  {/* UPI Payment */}
                  <div className={`flex items-center space-x-3 border rounded-lg p-4 transition-colors cursor-pointer ${
                    paymentMethod === 'upi' ? 'border-primary bg-primary/5' : 'border-border'
                  }`}>
                    <RadioGroupItem value="upi" id="upi" />
                    <Label htmlFor="upi" className="flex-1 cursor-pointer">
                      <div className="font-semibold">UPI Payment</div>
                      <div className="text-xs text-muted-foreground">Google Pay, PhonePe, Paytm</div>
                    </Label>
                    <Smartphone className="w-5 h-5 text-muted-foreground" />
                  </div>

                  {/* Net Banking */}
                  <div className={`flex items-center space-x-3 border rounded-lg p-4 transition-colors cursor-pointer ${
                    paymentMethod === 'netbanking' ? 'border-primary bg-primary/5' : 'border-border'
                  }`}>
                    <RadioGroupItem value="netbanking" id="netbanking" />
                    <Label htmlFor="netbanking" className="flex-1 cursor-pointer">
                      <div className="font-semibold">Net Banking</div>
                      <div className="text-xs text-muted-foreground">All major banks</div>
                    </Label>
                    <Wallet className="w-5 h-5 text-muted-foreground" />
                  </div>

                  {/* Digital Wallet */}
                  <div className={`flex items-center space-x-3 border rounded-lg p-4 transition-colors cursor-pointer ${
                    paymentMethod === 'wallet' ? 'border-primary bg-primary/5' : 'border-border'
                  }`}>
                    <RadioGroupItem value="wallet" id="wallet" />
                    <Label htmlFor="wallet" className="flex-1 cursor-pointer">
                      <div className="font-semibold">Digital Wallet</div>
                      <div className="text-xs text-muted-foreground">PayPal, Apple Pay, Google Pay</div>
                    </Label>
                    <Wallet className="w-5 h-5 text-muted-foreground" />
                  </div>
                </RadioGroup>

                {/* Payment Method Specific Forms */}
                {paymentMethod === 'card' && (
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="cardNumber">Card Number</Label>
                      <Input id="cardNumber" placeholder="1234 5678 9012 3456" maxLength={19} />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="expiry">Expiry Date</Label>
                        <Input id="expiry" placeholder="MM/YY" maxLength={5} />
                      </div>
                      <div>
                        <Label htmlFor="cvv">CVV</Label>
                        <Input id="cvv" placeholder="123" maxLength={4} type="password" />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="cardName">Name on Card</Label>
                      <Input id="cardName" placeholder="John Doe" />
                    </div>
                  </div>
                )}

                {paymentMethod === 'cod' && (
                  <div className="bg-muted rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <Banknote className="w-5 h-5 text-primary mt-0.5" />
                      <div className="space-y-2">
                        <p className="font-semibold">Cash on Delivery</p>
                        <p className="text-sm text-muted-foreground">
                          Pay with cash when your order is delivered to your doorstep. Please keep exact change if possible.
                        </p>
                        <p className="text-sm text-warning">
                          Additional ₹50 COD charges may apply
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === 'upi' && (
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="upiId">UPI ID</Label>
                      <Input id="upiId" placeholder="yourname@upi" />
                    </div>
                    <div className="bg-muted rounded-lg p-4 text-sm text-muted-foreground">
                      <p>You will receive a payment request on your UPI app after placing the order.</p>
                    </div>
                  </div>
                )}

                {paymentMethod === 'netbanking' && (
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="bank">Select Bank</Label>
                      <select 
                        id="bank" 
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                      >
                        <option value="">Choose your bank</option>
                        <option value="hdfc">HDFC Bank</option>
                        <option value="icici">ICICI Bank</option>
                        <option value="sbi">State Bank of India</option>
                        <option value="axis">Axis Bank</option>
                        <option value="kotak">Kotak Mahindra Bank</option>
                        <option value="other">Other Banks</option>
                      </select>
                    </div>
                    <div className="bg-muted rounded-lg p-4 text-sm text-muted-foreground">
                      <p>You will be redirected to your bank's secure payment gateway.</p>
                    </div>
                  </div>
                )}

                {paymentMethod === 'wallet' && (
                  <div className="space-y-4">
                    <div>
                      <Label>Select Wallet</Label>
                      <div className="grid grid-cols-2 gap-3 mt-2">
                        <Button variant="outline" className="h-auto py-4">
                          <div className="text-center">
                            <Wallet className="w-6 h-6 mx-auto mb-1" />
                            <div className="text-xs">PayPal</div>
                          </div>
                        </Button>
                        <Button variant="outline" className="h-auto py-4">
                          <div className="text-center">
                            <Smartphone className="w-6 h-6 mx-auto mb-1" />
                            <div className="text-xs">Apple Pay</div>
                          </div>
                        </Button>
                        <Button variant="outline" className="h-auto py-4">
                          <div className="text-center">
                            <Smartphone className="w-6 h-6 mx-auto mb-1" />
                            <div className="text-xs">Google Pay</div>
                          </div>
                        </Button>
                        <Button variant="outline" className="h-auto py-4">
                          <div className="text-center">
                            <Wallet className="w-6 h-6 mx-auto mb-1" />
                            <div className="text-xs">Paytm</div>
                          </div>
                        </Button>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex gap-3 mt-6">
                  <Button variant="outline" size="lg" onClick={() => setStep('shipping')}>
                    Back
                  </Button>
                  <Button variant="gradient" size="lg" className="flex-1" onClick={() => setStep('review')}>
                    Review Order
                  </Button>
                </div>
              </div>
            )}

            {step === 'review' && (
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center gap-3 mb-6">
                  <CheckCircle className="w-6 h-6 text-primary" />
                  <h2 className="text-xl font-bold">Review Your Order</h2>
                </div>

                <div className="space-y-4 mb-6">
                  {items.map((item) => (
                    <div key={item.product.id} className="flex gap-4 p-4 bg-muted rounded-lg">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <p className="font-semibold">{item.product.name}</p>
                        <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-bold">${(item.product.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>

                <div className="flex gap-3">
                  <Button variant="outline" size="lg" onClick={() => setStep('payment')}>
                    Back
                  </Button>
                  <Button variant="gradient" size="lg" className="flex-1" onClick={handlePlaceOrder}>
                    Place Order
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-lg p-6 sticky top-20">
              <h2 className="text-xl font-bold mb-4">Order Summary</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal ({items.length} items)</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span className="text-success font-medium">FREE</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="border-t border-border pt-3">
                  <div className="flex justify-between text-xl font-bold">
                    <span>Total</span>
                    <span>${finalTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 p-3 bg-success/10 rounded-lg text-success text-sm">
                <Truck className="w-4 h-4" />
                <span>Free shipping on this order</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {isMobile && <BottomNav />}
    </div>
  );
};

export default Checkout;
