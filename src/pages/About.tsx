import { TopNav } from '@/components/common/TopNav';
import Footer from '@/components/common/Footer/Footer';
import { BottomNav } from '@/components/common/BottomNav';
import { useResponsive } from '@/hooks/useResponsive';
import { Card, CardContent } from '@/components/ui/card';
import { Users, Target, Award, Heart, ShieldCheck, Rocket } from 'lucide-react';

const About = () => {
  const { isMobile } = useResponsive();

  const values = [
    {
      icon: Users,
      title: 'Customer First',
      description: 'We put our customers at the heart of everything we do, ensuring the best shopping experience.'
    },
    {
      icon: ShieldCheck,
      title: 'Trust & Security',
      description: 'Your data and transactions are protected with industry-leading security measures.'
    },
    {
      icon: Award,
      title: 'Quality Products',
      description: 'We partner with verified vendors to bring you only the highest quality products.'
    },
    {
      icon: Heart,
      title: 'Sustainability',
      description: 'We care about our planet and promote eco-friendly products and practices.'
    },
    {
      icon: Rocket,
      title: 'Innovation',
      description: 'Continuously improving our platform to provide the best marketplace experience.'
    },
    {
      icon: Target,
      title: 'Fair Pricing',
      description: 'Competitive prices and transparent fees for both buyers and sellers.'
    }
  ];

  const stats = [
    { value: '10,000+', label: 'Products' },
    { value: '500+', label: 'Vendors' },
    { value: '50,000+', label: 'Happy Customers' },
    { value: '4.8/5', label: 'Average Rating' }
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <TopNav />
      
      <main className={`flex-1 ${isMobile ? 'pb-20' : ''}`}>
        {/* Hero Section */}
        <section className="bg-gradient-primary text-white py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                About MarketHub
              </h1>
              <p className="text-lg md:text-xl opacity-90">
                Your premier multi-vendor marketplace connecting quality products with happy customers worldwide.
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 bg-muted">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <p className="text-3xl md:text-4xl font-bold text-primary mb-2">
                    {stat.value}
                  </p>
                  <p className="text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-8">Our Mission</h2>
              <Card>
                <CardContent className="p-8">
                  <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                    MarketHub was founded with a simple yet powerful mission: to create a trusted marketplace 
                    that empowers vendors of all sizes while providing customers with an unparalleled shopping experience.
                  </p>
                  <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                    We believe in the power of community-driven commerce. By bringing together passionate vendors 
                    and discerning shoppers, we're building more than just a marketplace – we're creating a 
                    vibrant ecosystem where quality, trust, and innovation thrive.
                  </p>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Our platform is designed to be intuitive, secure, and scalable, ensuring that whether you're 
                    a small artisan or an established retailer, you have all the tools you need to succeed.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {values.map((value, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center mb-4">
                      <value.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Our Team</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Behind MarketHub is a dedicated team of professionals passionate about e-commerce, 
                technology, and creating exceptional user experiences. We work tirelessly to ensure 
                our platform remains secure, innovative, and user-friendly.
              </p>
              <p className="text-lg text-muted-foreground">
                Our diverse team brings together expertise in software development, customer service, 
                logistics, and business strategy – all focused on making MarketHub the best marketplace 
                for vendors and customers alike.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Join Our Growing Community</h2>
            <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
              Whether you're looking to sell your products or discover amazing deals, 
              MarketHub is the perfect platform for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/vendor-signup">
                <button className="bg-white text-primary hover:bg-white/90 px-8 py-3 rounded-lg font-semibold transition-smooth">
                  Become a Vendor
                </button>
              </a>
              <a href="/signup">
                <button className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-8 py-3 rounded-lg font-semibold transition-smooth">
                  Start Shopping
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

export default About;
