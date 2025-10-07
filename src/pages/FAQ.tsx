import { useState } from 'react';
import { TopNav } from '@/components/common/TopNav';
import Footer from '@/components/common/Footer/Footer';
import { BottomNav } from '@/components/common/BottomNav';
import { useResponsive } from '@/hooks/useResponsive';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Search } from 'lucide-react';

const FAQ = () => {
  const { isMobile } = useResponsive();
  const [searchQuery, setSearchQuery] = useState('');

  const faqs = [
    {
      category: 'General',
      questions: [
        {
          q: 'What is MarketHub?',
          a: 'MarketHub is a multi-vendor marketplace that connects buyers with trusted sellers from around the world. We offer a wide range of products including electronics, fashion, home goods, and more.'
        },
        {
          q: 'How do I create an account?',
          a: 'Click on the "Sign Up" button in the top right corner, fill in your details, and verify your email address. You can also sign up using your Google account for faster registration.'
        },
        {
          q: 'Is MarketHub free to use?',
          a: 'Yes! Creating an account and browsing products is completely free. We only charge a small commission on vendor sales to maintain the platform.'
        }
      ]
    },
    {
      category: 'Orders & Shipping',
      questions: [
        {
          q: 'How long does shipping take?',
          a: 'Shipping times vary by vendor and location. Most domestic orders arrive within 3-7 business days. International shipping can take 7-21 business days. You\'ll see estimated delivery dates at checkout.'
        },
        {
          q: 'How can I track my order?',
          a: 'Once your order ships, you\'ll receive a tracking number via email. You can also track your order by going to "My Orders" in your account and clicking on the order details.'
        },
        {
          q: 'What are the shipping costs?',
          a: 'Shipping costs vary by vendor, product size, and destination. Most vendors offer free shipping on orders over $50. You\'ll see the exact shipping cost at checkout before completing your purchase.'
        },
        {
          q: 'Can I change my shipping address after placing an order?',
          a: 'You can modify your shipping address within 24 hours of placing the order by contacting the vendor directly or reaching out to our support team. After the order has been shipped, address changes are no longer possible.'
        }
      ]
    },
    {
      category: 'Payments & Refunds',
      questions: [
        {
          q: 'What payment methods do you accept?',
          a: 'We accept major credit cards (Visa, Mastercard, American Express), debit cards, and PayPal. All payments are processed securely through our encrypted payment gateway.'
        },
        {
          q: 'Is my payment information secure?',
          a: 'Absolutely! We use industry-standard SSL encryption and PCI-DSS compliant payment processing. Your payment information is never stored on our servers and is processed securely by our payment partners.'
        },
        {
          q: 'What is your refund policy?',
          a: 'You can request a refund within 30 days of delivery for most items. Products must be unused and in original packaging. Some categories like digital goods may have different return policies. Check the product page for specific return information.'
        },
        {
          q: 'How long do refunds take?',
          a: 'Once your return is received and approved, refunds are processed within 5-7 business days. The money will be credited to your original payment method.'
        }
      ]
    },
    {
      category: 'Vendor Information',
      questions: [
        {
          q: 'How do I become a vendor?',
          a: 'Click on "Become a Vendor" in the footer, fill out the application form with your business details, and submit required documents. Our team will review your application within 2-3 business days.'
        },
        {
          q: 'What fees do vendors pay?',
          a: 'Vendors pay a 10% commission on each sale and a small payment processing fee (2.9% + $0.30 per transaction). There are no monthly fees or listing fees.'
        },
        {
          q: 'How do vendor payouts work?',
          a: 'Vendors receive payouts on a weekly basis for all confirmed sales from the previous week. Funds are transferred directly to your linked bank account.'
        }
      ]
    },
    {
      category: 'Account & Security',
      questions: [
        {
          q: 'How do I reset my password?',
          a: 'Click on "Forgot Password" on the login page, enter your email address, and we\'ll send you a password reset link. Follow the instructions in the email to create a new password.'
        },
        {
          q: 'Can I change my email address?',
          a: 'Yes, you can update your email address in your account settings. You\'ll need to verify the new email address before the change takes effect.'
        },
        {
          q: 'How do I delete my account?',
          a: 'You can delete your account from the account settings page. Please note that this action is irreversible and will remove all your order history and saved information.'
        }
      ]
    }
  ];

  const filteredFaqs = faqs.map(category => ({
    ...category,
    questions: category.questions.filter(faq =>
      faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.a.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <TopNav />
      
      <main className={`flex-1 ${isMobile ? 'pb-20' : ''}`}>
        {/* Hero Section */}
        <section className="bg-gradient-primary text-white py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Frequently Asked Questions
              </h1>
              <p className="text-lg md:text-xl opacity-90 mb-8">
                Find answers to common questions about MarketHub
              </p>
              
              {/* Search Bar */}
              <div className="relative max-w-xl mx-auto">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <Input
                  type="search"
                  placeholder="Search FAQs..."
                  className="pl-12 bg-white text-foreground h-12"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto space-y-8">
              {filteredFaqs.length === 0 ? (
                <Card>
                  <CardContent className="p-8 text-center">
                    <p className="text-muted-foreground">No FAQs found matching your search.</p>
                  </CardContent>
                </Card>
              ) : (
                filteredFaqs.map((category, categoryIndex) => (
                  <div key={categoryIndex}>
                    <h2 className="text-2xl font-bold mb-4">{category.category}</h2>
                    <Card>
                      <CardContent className="p-6">
                        <Accordion type="single" collapsible className="space-y-2">
                          {category.questions.map((faq, faqIndex) => (
                            <AccordionItem key={faqIndex} value={`${categoryIndex}-${faqIndex}`}>
                              <AccordionTrigger className="text-left hover:text-primary">
                                {faq.q}
                              </AccordionTrigger>
                              <AccordionContent className="text-muted-foreground">
                                {faq.a}
                              </AccordionContent>
                            </AccordionItem>
                          ))}
                        </Accordion>
                      </CardContent>
                    </Card>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>

        {/* Still Need Help */}
        <section className="py-12 bg-muted">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-4">Still have questions?</h2>
              <p className="text-muted-foreground mb-6">
                Can't find what you're looking for? Our support team is here to help!
              </p>
              <a href="/contact">
                <button className="bg-gradient-primary text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-smooth">
                  Contact Support
                </button>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      {isMobile && <BottomNav />}
    </div>
  );
};

export default FAQ;
