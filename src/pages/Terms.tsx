import { TopNav } from '@/components/common/TopNav';
import Footer from '@/components/common/Footer/Footer';
import { BottomNav } from '@/components/common/BottomNav';
import { useResponsive } from '@/hooks/useResponsive';
import { Card, CardContent } from '@/components/ui/card';

const Terms = () => {
  const { isMobile } = useResponsive();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <TopNav />
      
      <main className={`flex-1 ${isMobile ? 'pb-20' : ''}`}>
        <section className="bg-gradient-primary text-white py-12">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold text-center">Terms of Service</h1>
            <p className="text-center mt-2 opacity-90">Last updated: January 15, 2025</p>
          </div>
        </section>

        <div className="container mx-auto px-4 py-12">
          <Card className="max-w-4xl mx-auto">
            <CardContent className="p-8 prose prose-neutral dark:prose-invert max-w-none">
              <h2>1. Acceptance of Terms</h2>
              <p>
                By accessing and using MarketHub, you accept and agree to be bound by these Terms of Service. 
                If you do not agree to these terms, please do not use our platform.
              </p>

              <h2>2. User Accounts</h2>
              <p>
                To use certain features of our platform, you must create an account. You are responsible for:
              </p>
              <ul>
                <li>Maintaining the confidentiality of your account credentials</li>
                <li>All activities that occur under your account</li>
                <li>Notifying us immediately of any unauthorized use</li>
                <li>Providing accurate and complete information</li>
              </ul>

              <h2>3. Vendor Obligations</h2>
              <p>If you are a vendor on MarketHub, you agree to:</p>
              <ul>
                <li>Provide accurate product descriptions and pricing</li>
                <li>Fulfill orders in a timely manner</li>
                <li>Maintain high customer service standards</li>
                <li>Comply with all applicable laws and regulations</li>
                <li>Pay all applicable fees and commissions</li>
              </ul>

              <h2>4. Prohibited Activities</h2>
              <p>You may not:</p>
              <ul>
                <li>Violate any laws or regulations</li>
                <li>Infringe on intellectual property rights</li>
                <li>Sell counterfeit or illegal products</li>
                <li>Engage in fraudulent activities</li>
                <li>Spam or harass other users</li>
                <li>Attempt to gain unauthorized access to our systems</li>
              </ul>

              <h2>5. Intellectual Property</h2>
              <p>
                All content on MarketHub, including text, graphics, logos, and software, is the property of 
                MarketHub or its licensors and is protected by copyright and trademark laws.
              </p>

              <h2>6. Payment Terms</h2>
              <p>
                All payments are processed securely through our payment partners. Prices are subject to change 
                without notice. You agree to pay all applicable fees and charges.
              </p>

              <h2>7. Returns and Refunds</h2>
              <p>
                Our return and refund policies are outlined in our Refund Policy. Generally, you may return 
                eligible items within 30 days of delivery for a full refund.
              </p>

              <h2>8. Limitation of Liability</h2>
              <p>
                MarketHub is not liable for any indirect, incidental, special, consequential, or punitive damages 
                arising from your use of the platform. Our total liability shall not exceed the amount you paid 
                for the product or service in question.
              </p>

              <h2>9. Indemnification</h2>
              <p>
                You agree to indemnify and hold MarketHub harmless from any claims, damages, or expenses arising 
                from your use of the platform or violation of these terms.
              </p>

              <h2>10. Dispute Resolution</h2>
              <p>
                Any disputes arising from these terms shall be resolved through binding arbitration in accordance 
                with the rules of the American Arbitration Association.
              </p>

              <h2>11. Changes to Terms</h2>
              <p>
                We reserve the right to modify these terms at any time. Changes will be effective immediately upon 
                posting. Your continued use of the platform constitutes acceptance of the modified terms.
              </p>

              <h2>12. Termination</h2>
              <p>
                We may terminate or suspend your account at any time for violation of these terms. Upon termination, 
                your right to use the platform will immediately cease.
              </p>

              <h2>13. Governing Law</h2>
              <p>
                These terms are governed by the laws of the State of California, United States, without regard to 
                its conflict of law provisions.
              </p>

              <h2>14. Contact Information</h2>
              <p>
                If you have questions about these Terms of Service, please contact us at:
              </p>
              <ul>
                <li>Email: legal@markethub.com</li>
                <li>Phone: +1 (800) 555-0123</li>
                <li>Address: 123 Commerce Street, Suite 100, San Francisco, CA 94102</li>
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

export default Terms;
