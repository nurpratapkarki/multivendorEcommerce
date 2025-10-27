import { useState, useEffect } from 'react';
import { TopNav } from '@/components/common/TopNav';
import { BottomNav } from '@/components/common/BottomNav';
import { useResponsive } from '@/hooks/useResponsive';
import { useBackendCart } from '@/hooks/useBackendCart'; // Changed from useCart
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { CreditCard, Truck, MapPin, CheckCircle, Banknote, Smartphone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useAuth } from '@/hooks/useAuth';
import { createOrder, getAddresses, getShippingMethods } from '@/Api/ApiService';
import { Address, ShippingMethod } from '@/types';

const Checkout = () => {
  const { isMobile } = useResponsive();
  const navigate = useNavigate();
  const { user, isAuthenticated, loading: authLoading } = useAuth();
  const { items, getTotal, clearCart, loading: cartLoading } = useBackendCart(); // Add loading
  const [step, setStep] = useState<'shipping' | 'payment' | 'review'>('shipping');
  const [paymentMethod, setPaymentMethod] = useState('cash_on_delivery');
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [shippingMethods, setShippingMethods] = useState<ShippingMethod[]>([]);
  const [selectedAddress, setSelectedAddress] = useState<string>('');
  const [selectedShipping, setSelectedShipping] = useState<string>('');
  const [loading, setLoading] = useState(false);

  // Redirect to cart if cart is empty (only after auth and cart are loaded)
  useEffect(() => {
    if (!authLoading && !cartLoading && items.length === 0) {
      toast.error('Your cart is empty');
      navigate('/checkout');
    }
  }, [items.length, navigate, authLoading, cartLoading]);

  // Fetch addresses and shipping methods
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [addressData, shippingData] = await Promise.all([
          getAddresses(),
          getShippingMethods()
        ]);
        setAddresses(addressData);
        setShippingMethods(shippingData);

        // Auto-select default address
        const defaultAddr = addressData.find(a => a.is_default || a.isDefault);
        if (defaultAddr) setSelectedAddress(defaultAddr.id);

        // Auto-select first shipping method
        if (shippingData.length > 0) setSelectedShipping(shippingData[0].id);
      } catch (err) {
        console.error('Error fetching checkout data:', err);
      }
    };

    if (isAuthenticated) {
      fetchData();
    }
  }, [isAuthenticated]);

  const total = Number(getTotal());
  const selectedShippingMethod = shippingMethods.find(s => s.id === selectedShipping);
  const shipping = selectedShippingMethod ? parseFloat(selectedShippingMethod.cost.toString()) : 0;
  const tax = total * 0.1;
  const finalTotal = total + shipping + tax;

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      toast.error('Please select a shipping address');
      return;
    }

    // Find the selected address object
    const addressObj = addresses.find(a => a.id === selectedAddress);
    if (!addressObj) {
      toast.error('Selected address not found');
      return;
    }

    // Validate address has required fields
    if (!addressObj.street || !addressObj.city || !addressObj.state || !addressObj.zip_code || !addressObj.country) {
      toast.error('Selected address is incomplete. Please update your address.');
      return;
    }

    try {
      setLoading(true);

      // Create order for each vendor (group items by vendor)
      const vendorGroups = items.reduce((acc, item) => {
        const vendorId = item.product.vendor_id || item.product.vendorId || 'default';
        if (!acc[vendorId]) acc[vendorId] = [];
        acc[vendorId].push(item);
        return acc;
      }, {} as Record<string, typeof items>);

      // Prepare shipping address object for backend
      const shippingAddressData = {
        full_name: addressObj.full_name || addressObj.fullName || '',
        phone: addressObj.phone || '',
        street: addressObj.street || '',
        street2: addressObj.street2 || '',
        city: addressObj.city || '',
        state: addressObj.state || '',
        zip_code: addressObj.zip_code || addressObj.zipCode || '',
        country: addressObj.country || '',
      };

      const orderPromises = Object.entries(vendorGroups).map(([vendorId, vendorItems]) => {
        const vendorSubtotal = vendorItems.reduce((sum, item) => sum + (Number(item.product.price) * item.quantity), 0);
        const vendorShipping = shipping / Object.keys(vendorGroups).length; // Split shipping evenly
        const vendorTax = vendorSubtotal * 0.1; // 10% tax

        return createOrder({
          customer: user?.id || '',
          vendor: vendorId,
          items_data: vendorItems.map(item => ({
            product: item.product.id,
            quantity: item.quantity,
            price: Number(item.product.price),
            variants: item.selectedVariants || {}
          })),
          shipping_address: JSON.stringify(shippingAddressData),
          payment_method: paymentMethod,
          shipping: vendorShipping,
          tax: vendorTax,
          discount: 0
        });
      });

      await Promise.all(orderPromises);

      toast.success('Order placed successfully!', {
        description: 'Thank you for your purchase',
      });
      clearCart();
      navigate('/orders');
    } catch (err: any) {
      console.error('Error placing order:', err);
      const errorMessage = err?.message || 'Failed to place order. Please try again.';
      toast.error('Failed to place order', {
        description: errorMessage
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <TopNav />

      <main className={`container mx-auto px-4 py-6 ${isMobile ? 'pb-20' : ''}`}>
        <h1 className="text-3xl font-bold mb-6">Checkout</h1>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8 gap-4">
          <div className={`flex items-center gap-2 ${step === 'shipping' ? 'text-primary' : 'text-muted-foreground'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step === 'shipping' ? 'bg-primary text-primary-foreground' : 'bg-muted'
              }`}>
              1
            </div>
            <span className="hidden sm:inline">Shipping</span>
          </div>
          <div className="w-12 h-0.5 bg-border" />
          <div className={`flex items-center gap-2 ${step === 'payment' ? 'text-primary' : 'text-muted-foreground'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step === 'payment' ? 'bg-primary text-primary-foreground' : 'bg-muted'
              }`}>
              2
            </div>
            <span className="hidden sm:inline">Payment</span>
          </div>
          <div className="w-12 h-0.5 bg-border" />
          <div className={`flex items-center gap-2 ${step === 'review' ? 'text-primary' : 'text-muted-foreground'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step === 'review' ? 'bg-primary text-primary-foreground' : 'bg-muted'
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
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-6 h-6 text-primary" />
                    <h2 className="text-xl font-bold">Shipping Address</h2>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => navigate('/addresses')}>
                    Add New
                  </Button>
                </div>

                {addresses.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground mb-4">No saved addresses found</p>
                    <Button variant="gradient" onClick={() => navigate('/addresses')}>
                      Add Address
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <RadioGroup value={selectedAddress} onValueChange={setSelectedAddress}>
                      {addresses.map((address) => (
                        <div
                          key={address.id}
                          className={`flex items-start space-x-3 border rounded-lg p-4 transition-colors cursor-pointer ${selectedAddress === address.id ? 'border-primary bg-primary/5' : 'border-border'
                            }`}
                        >
                          <RadioGroupItem value={address.id} id={address.id} className="mt-1" />
                          <Label htmlFor={address.id} className="flex-1 cursor-pointer">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-semibold">
                                {address.full_name || address.fullName || 'No Name'}
                              </span>
                              {(address.is_default || address.isDefault) && (
                                <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded">
                                  Default
                                </span>
                              )}
                              {address.label && (
                                <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded">
                                  {address.label}
                                </span>
                              )}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              <p>{address.street}</p>
                              {address.street2 && <p>{address.street2}</p>}
                              <p>
                                {address.city}, {address.state} {address.zip_code || address.zipCode}
                              </p>
                              <p>{address.country}</p>
                              <p className="mt-1">Phone: {address.phone}</p>
                            </div>
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>

                    <Button
                      variant="gradient"
                      size="lg"
                      className="w-full"
                      onClick={() => setStep('payment')}
                      disabled={!selectedAddress}
                    >
                      Continue to Payment
                    </Button>
                  </div>
                )}
              </div>
            )}

            {step === 'payment' && (
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center gap-3 mb-6">
                  <CreditCard className="w-6 h-6 text-primary" />
                  <h2 className="text-xl font-bold">Payment Method</h2>
                </div>

                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-3 mb-6">
                  {/* Cash on Delivery */}
                  <div className={`flex items-center space-x-3 border rounded-lg p-4 transition-colors cursor-pointer ${paymentMethod === 'cash_on_delivery' ? 'border-primary bg-primary/5' : 'border-border'
                    }`}>
                    <RadioGroupItem value="cash_on_delivery" id="cash_on_delivery" />
                    <Label htmlFor="cash_on_delivery" className="flex-1 cursor-pointer">
                      <div className="font-semibold">Cash on Delivery</div>
                      <div className="text-xs text-muted-foreground">Pay when you receive</div>
                    </Label>
                    <Banknote className="w-5 h-5 text-muted-foreground" />
                  </div>

                  {/* Credit/Debit Card - Coming Soon */}
                  <div className="flex items-center space-x-3 border rounded-lg p-4 opacity-50 cursor-not-allowed">
                    <RadioGroupItem value="card" id="card" disabled />
                    <Label htmlFor="card" className="flex-1">
                      <div className="font-semibold">Credit/Debit Card</div>
                      <div className="text-xs text-muted-foreground">Coming Soon</div>
                    </Label>
                    <CreditCard className="w-5 h-5 text-muted-foreground" />
                  </div>

                  {/* UPI Payment - Coming Soon */}
                  <div className="flex items-center space-x-3 border rounded-lg p-4 opacity-50 cursor-not-allowed">
                    <RadioGroupItem value="upi" id="upi" disabled />
                    <Label htmlFor="upi" className="flex-1">
                      <div className="font-semibold">UPI Payment</div>
                      <div className="text-xs text-muted-foreground">Coming Soon</div>
                    </Label>
                    <Smartphone className="w-5 h-5 text-muted-foreground" />
                  </div>
                </RadioGroup>

                {/* Payment Method Info */}
                {paymentMethod === 'cash_on_delivery' && (
                  <div className="bg-muted rounded-lg p-4 mb-6">
                    <div className="flex items-start gap-3">
                      <Banknote className="w-5 h-5 text-primary mt-0.5" />
                      <div className="space-y-2">
                        <p className="font-semibold">Cash on Delivery</p>
                        <p className="text-sm text-muted-foreground">
                          Pay with cash when your order is delivered to your doorstep. Please keep exact change if possible.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex gap-3">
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
                        src={item.product.image || '/placeholder-product.jpg'}
                        alt={item.product.name}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <p className="font-semibold">{item.product.name}</p>
                        <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-bold">${(Number(item.product.price) * item.quantity).toFixed(2)}</p>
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
