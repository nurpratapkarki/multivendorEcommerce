import { TopNav } from '@/components/common/TopNav';
import Footer from '@/components/common/Footer/Footer';
import { BottomNav } from '@/components/common/BottomNav';
import { useResponsive } from '@/hooks/useResponsive';
import { Card, CardContent } from '@/components/ui/card';
import { Truck, Package, Clock, MapPin } from 'lucide-react';

const ShippingPolicy = () => {
  const { isMobile } = useResponsive();

  const shippingMethods = [
    {
      icon: Truck,
      name: 'Standard Shipping',
      time: '5-7 business days',
      cost: '$5.99 or FREE on orders over $50'
    },
    {
      icon: Package,
      name: 'Express Shipping',
      time: '2-3 business days',
      cost: '$12.99'
    },
    {
      icon: Clock,
      name: 'Next Day Delivery',
      time: '1 business day',
      cost: '$24.99 (available in select areas)'
    }
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <TopNav />
      
      <main className={`flex-1 ${isMobile ? 'pb-20' : ''}`}>
        <section className="bg-gradient-primary text-white py-12">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold text-center">Shipping Policy</h1>
            <p className="text-center mt-2 opacity-90">Fast, reliable delivery to your door</p>
          </div>
        </section>

        <div className="container mx-auto px-4 py-12">
          {/* Shipping Methods */}
          <div className="grid md:grid-cols-3 gap-6 mb-12 max-w-5xl mx-auto">
            {shippingMethods.map((method, index) => (
              <Card key={index}>
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center mx-auto mb-4">
                    <method.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{method.name}</h3>
                  <p className="text-muted-foreground text-sm mb-2">{method.time}</p>
                  <p className="font-semibold">{method.cost}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Detailed Policy */}
          <Card className="max-w-4xl mx-auto">
            <CardContent className="p-8 prose prose-neutral dark:prose-invert max-w-none">
              <h2>Shipping Information</h2>
              
              <h3>Processing Time</h3>
              <p>
                Orders are typically processed within 1-2 business days. Processing time does not include 
                shipping time. Orders placed on weekends or holidays will be processed the next business day.
              </p>

              <h3>Shipping Destinations</h3>
              <p>We currently ship to:</p>
              <ul>
                <li>All 50 United States</li>
                <li>APO/FPO/DPO addresses</li>
                <li>Canada (additional fees may apply)</li>
                <li>Select international destinations</li>
              </ul>

              <h3>Shipping Carriers</h3>
              <p>We partner with trusted carriers including:</p>
              <ul>
                <li>USPS (United States Postal Service)</li>
                <li>UPS (United Parcel Service)</li>
                <li>FedEx</li>
                <li>DHL (for international shipments)</li>
              </ul>

              <h3>Order Tracking</h3>
              <p>
                Once your order ships, you'll receive a confirmation email with tracking information. 
                You can also track your order by logging into your account and visiting the Orders page.
              </p>

              <h3>Delivery Times</h3>
              <p>
                Delivery times are estimates and not guaranteed. Actual delivery may vary based on:
              </p>
              <ul>
                <li>Destination location</li>
                <li>Weather conditions</li>
                <li>Carrier delays</li>
                <li>Peak shopping seasons</li>
                <li>Customs clearance (for international orders)</li>
              </ul>

              <h3>International Shipping</h3>
              <p>For international orders:</p>
              <ul>
                <li>Delivery typically takes 7-21 business days</li>
                <li>Customers are responsible for customs duties and import taxes</li>
                <li>Shipping costs are calculated at checkout</li>
                <li>Some restrictions may apply to certain products or countries</li>
              </ul>

              <h3>P.O. Boxes</h3>
              <p>
                We can ship to P.O. Boxes via USPS. However, some larger items or expedited services 
                may not be available for P.O. Box addresses.
              </p>

              <h3>Address Accuracy</h3>
              <p>
                Please ensure your shipping address is accurate and complete. We are not responsible for 
                orders shipped to incorrect addresses provided by the customer. Address changes after 
                shipment may not be possible.
              </p>

              <h3>Lost or Stolen Packages</h3>
              <p>
                If your package shows as delivered but you haven't received it:
              </p>
              <ul>
                <li>Check with neighbors and household members</li>
                <li>Look around your property for safe spots</li>
                <li>Wait 24-48 hours (sometimes tracking updates early)</li>
                <li>Contact us if still not found - we'll work with the carrier to investigate</li>
              </ul>

              <h3>Damaged Packages</h3>
              <p>
                If your package arrives damaged:
              </p>
              <ul>
                <li>Take photos of the damaged packaging and items</li>
                <li>Contact us within 48 hours of delivery</li>
                <li>We'll work with you to resolve the issue</li>
              </ul>

              <h3>Shipping Restrictions</h3>
              <p>
                Some items cannot be shipped to certain locations due to legal restrictions. These may include:
              </p>
              <ul>
                <li>Hazardous materials</li>
                <li>Perishable items</li>
                <li>Items restricted by destination country</li>
                <li>Oversized or overweight items</li>
              </ul>

              <h3>Holiday Shipping</h3>
              <p>
                During peak holiday seasons, we recommend ordering early. Shipping times may be longer 
                due to increased carrier volume. Check our homepage for holiday shipping deadlines.
              </p>

              <h3>Contact Us</h3>
              <p>
                For shipping questions or concerns:
              </p>
              <ul>
                <li>Email: shipping@markethub.com</li>
                <li>Phone: +1 (800) 555-0123</li>
                <li>Live Chat: Available on our Contact page</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
      {isMobile && <BottomNav />}
    </div>
  );
};

export default ShippingPolicy;
