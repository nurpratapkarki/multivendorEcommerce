import { TopNav } from '@/components/common/TopNav';
import Footer from '@/components/common/Footer/Footer';
import { BottomNav } from '@/components/common/BottomNav';
import { useResponsive } from '@/hooks/useResponsive';
import { Card, CardContent } from '@/components/ui/card';

const Privacy = () => {
  const { isMobile } = useResponsive();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <TopNav />
      
      <main className={`flex-1 ${isMobile ? 'pb-20' : ''}`}>
        <section className="bg-gradient-primary text-white py-12">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold text-center">Privacy Policy</h1>
            <p className="text-center mt-2 opacity-90">Last updated: January 15, 2025</p>
          </div>
        </section>

        <div className="container mx-auto px-4 py-12">
          <Card className="max-w-4xl mx-auto">
            <CardContent className="p-8 prose prose-neutral dark:prose-invert max-w-none">
              <h2>1. Information We Collect</h2>
              <p>We collect information to provide better services to our users. This includes:</p>
              
              <h3>Personal Information</h3>
              <ul>
                <li>Name, email address, and phone number</li>
                <li>Shipping and billing addresses</li>
                <li>Payment information (processed securely by our payment partners)</li>
                <li>Account preferences and settings</li>
              </ul>

              <h3>Automatically Collected Information</h3>
              <ul>
                <li>IP address and browser type</li>
                <li>Device information</li>
                <li>Cookies and similar tracking technologies</li>
                <li>Usage data and browsing history on our platform</li>
              </ul>

              <h2>2. How We Use Your Information</h2>
              <p>We use the collected information for:</p>
              <ul>
                <li>Processing and fulfilling your orders</li>
                <li>Communicating about your account and orders</li>
                <li>Improving our services and user experience</li>
                <li>Personalizing content and recommendations</li>
                <li>Detecting and preventing fraud</li>
                <li>Sending marketing communications (with your consent)</li>
                <li>Complying with legal obligations</li>
              </ul>

              <h2>3. Information Sharing</h2>
              <p>We do not sell your personal information. We may share your information with:</p>
              <ul>
                <li><strong>Vendors:</strong> To fulfill your orders</li>
                <li><strong>Service Providers:</strong> Payment processors, shipping companies, and technology providers</li>
                <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
                <li><strong>Business Transfers:</strong> In case of merger, acquisition, or sale of assets</li>
              </ul>

              <h2>4. Data Security</h2>
              <p>
                We implement industry-standard security measures to protect your information, including:
              </p>
              <ul>
                <li>SSL/TLS encryption for data transmission</li>
                <li>Secure data storage and access controls</li>
                <li>Regular security audits and updates</li>
                <li>Employee training on data protection</li>
              </ul>
              <p>
                However, no method of transmission over the internet is 100% secure, and we cannot guarantee 
                absolute security.
              </p>

              <h2>5. Your Rights and Choices</h2>
              <p>You have the right to:</p>
              <ul>
                <li>Access and review your personal information</li>
                <li>Request corrections to your data</li>
                <li>Delete your account and associated data</li>
                <li>Opt-out of marketing communications</li>
                <li>Control cookie preferences</li>
                <li>Request data portability</li>
              </ul>

              <h2>6. Cookies and Tracking</h2>
              <p>
                We use cookies and similar technologies to enhance your experience. You can control cookie 
                preferences through your browser settings. Note that disabling cookies may affect site functionality.
              </p>

              <h2>7. Third-Party Links</h2>
              <p>
                Our platform may contain links to third-party websites. We are not responsible for the privacy 
                practices of these external sites. We encourage you to review their privacy policies.
              </p>

              <h2>8. Children's Privacy</h2>
              <p>
                Our services are not intended for users under 13 years of age. We do not knowingly collect 
                information from children. If we learn we have collected data from a child under 13, we will 
                delete it promptly.
              </p>

              <h2>9. International Data Transfers</h2>
              <p>
                Your information may be transferred to and processed in countries other than your own. We ensure 
                appropriate safeguards are in place for such transfers.
              </p>

              <h2>10. Data Retention</h2>
              <p>
                We retain your information for as long as necessary to provide services and comply with legal 
                obligations. Account information is deleted within 90 days of account closure unless required 
                for legal purposes.
              </p>

              <h2>11. California Privacy Rights</h2>
              <p>
                California residents have additional rights under the California Consumer Privacy Act (CCPA), 
                including the right to know what personal information is collected, request deletion, and opt-out 
                of sale (though we do not sell personal information).
              </p>

              <h2>12. Changes to Privacy Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. We will notify you of significant changes 
                via email or platform notification. Continued use after changes indicates acceptance.
              </p>

              <h2>13. Contact Us</h2>
              <p>
                For privacy-related questions or to exercise your rights, contact us at:
              </p>
              <ul>
                <li>Email: privacy@markethub.com</li>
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

export default Privacy;
