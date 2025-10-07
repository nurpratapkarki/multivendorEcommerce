import { TopNav } from '@/components/common/TopNav';
import Footer from '@/components/common/Footer/Footer';
import { BottomNav } from '@/components/common/BottomNav';
import { useResponsive } from '@/hooks/useResponsive';
import { Card, CardContent } from '@/components/ui/card';
import { RefreshCw, Package, CreditCard, Clock } from 'lucide-react';

const RefundPolicy = () => {
  const { isMobile } = useResponsive();

  const processSteps = [
    {
      icon: Package,
      title: 'Initiate Return',
      description: 'Request a return from your order history within 30 days'
    },
    {
      icon: RefreshCw,
      title: 'Ship Item Back',
      description: 'Pack the item securely and ship using provided label'
    },
    {
      icon: Clock,
      title: 'Processing',
      description: 'We inspect the item within 3-5 business days'
    },
    {
      icon: CreditCard,
      title: 'Refund Issued',
      description: 'Refund processed to your original payment method'
    }
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <TopNav />
      
      <main className={`flex-1 ${isMobile ? 'pb-20' : ''}`}>
        <section className="bg-gradient-primary text-white py-12">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold text-center">Refund & Return Policy</h1>
            <p className="text-center mt-2 opacity-90">30-day money-back guarantee</p>
          </div>
        </section>

        <div className="container mx-auto px-4 py-12">
          {/* Return Process */}
          <div className="grid md:grid-cols-4 gap-6 mb-12 max-w-5xl mx-auto">
            {processSteps.map((step, index) => (
              <Card key={index}>
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center mx-auto mb-4">
                    <step.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center mx-auto mb-3 text-sm font-bold">
                    {index + 1}
                  </div>
                  <h3 className="font-bold mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Detailed Policy */}
          <Card className="max-w-4xl mx-auto">
            <CardContent className="p-8 prose prose-neutral dark:prose-invert max-w-none">
              <h2>Return Policy</h2>
              
              <h3>30-Day Return Window</h3>
              <p>
                We offer a 30-day return policy on most items. To be eligible for a return, your item must be:
              </p>
              <ul>
                <li>In the same condition as received</li>
                <li>Unworn or unused with all tags attached</li>
                <li>In original packaging</li>
                <li>Accompanied by proof of purchase</li>
              </ul>

              <h3>Non-Returnable Items</h3>
              <p>Certain items cannot be returned:</p>
              <ul>
                <li>Gift cards</li>
                <li>Downloadable software and digital products</li>
                <li>Perishable goods (food, flowers)</li>
                <li>Personal care items (cosmetics, underwear)</li>
                <li>Custom or personalized items</li>
                <li>Hazardous materials</li>
                <li>Sale or clearance items (unless defective)</li>
              </ul>

              <h3>How to Initiate a Return</h3>
              <ol>
                <li>Log into your account and go to Order History</li>
                <li>Select the order and click "Return Items"</li>
                <li>Choose the items you want to return and select a reason</li>
                <li>Print the prepaid return shipping label</li>
                <li>Pack the items securely with all accessories</li>
                <li>Attach the label and drop off at any carrier location</li>
              </ol>

              <h3>Return Shipping</h3>
              <p>
                <strong>Defective or Wrong Items:</strong> We provide a prepaid return label at no cost to you.
              </p>
              <p>
                <strong>Change of Mind:</strong> Return shipping costs are the customer's responsibility. 
                You can use our discounted return label ($7.99) or ship via your preferred carrier.
              </p>

              <h3>Refund Processing</h3>
              <p>
                Once we receive and inspect your return:
              </p>
              <ul>
                <li>Approved returns are processed within 3-5 business days</li>
                <li>Refunds are issued to your original payment method</li>
                <li>Allow 5-10 business days for the refund to appear in your account</li>
                <li>Original shipping charges are non-refundable (except for defective items)</li>
              </ul>

              <h3>Partial Refunds</h3>
              <p>
                Partial refunds may be granted for:
              </p>
              <ul>
                <li>Items returned after 30 days but within 60 days (50% refund)</li>
                <li>Items with obvious signs of use</li>
                <li>Items not in original condition or missing parts not due to our error</li>
                <li>Items returned without all original packaging materials</li>
              </ul>

              <h3>Exchanges</h3>
              <p>
                We do not offer direct exchanges. If you need a different size, color, or item:
              </p>
              <ol>
                <li>Return the original item for a refund</li>
                <li>Place a new order for the replacement item</li>
              </ol>
              <p>
                This ensures you get your replacement item as quickly as possible.
              </p>

              <h3>Defective or Damaged Items</h3>
              <p>
                If you receive a defective or damaged item:
              </p>
              <ul>
                <li>Contact us within 48 hours of delivery</li>
                <li>Provide photos of the damage</li>
                <li>We'll send a replacement or issue a full refund</li>
                <li>No need to return the defective item unless requested</li>
              </ul>

              <h3>Wrong Item Received</h3>
              <p>
                If you receive the wrong item:
              </p>
              <ul>
                <li>Contact us immediately with your order number</li>
                <li>We'll send the correct item at no charge</li>
                <li>We'll provide a prepaid label to return the wrong item</li>
              </ul>

              <h3>Late or Missing Refunds</h3>
              <p>
                If you haven't received your refund after 10 business days:
              </p>
              <ul>
                <li>Check your bank account again</li>
                <li>Contact your credit card company (processing may take time)</li>
                <li>Contact your bank</li>
                <li>If still not resolved, contact us at refunds@markethub.com</li>
              </ul>

              <h3>Restocking Fees</h3>
              <p>
                We do not charge restocking fees on most returns. However, a 15% restocking fee 
                may apply to:
              </p>
              <ul>
                <li>Large appliances and electronics</li>
                <li>Items over $500</li>
                <li>Special order items</li>
              </ul>

              <h3>International Returns</h3>
              <p>
                International customers are responsible for return shipping costs. We recommend using 
                a trackable shipping service. Customs fees are non-refundable.
              </p>

              <h3>Vendor-Specific Policies</h3>
              <p>
                Some vendors may have their own return policies. These will be clearly stated on the 
                product page. In such cases, the vendor's policy takes precedence.
              </p>

              <h3>Contact Us</h3>
              <p>
                For return or refund questions:
              </p>
              <ul>
                <li>Email: returns@markethub.com</li>
                <li>Phone: +1 (800) 555-0123</li>
                <li>Hours: Monday-Friday, 9 AM - 6 PM PST</li>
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

export default RefundPolicy;
