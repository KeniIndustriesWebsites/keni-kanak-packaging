import { ArrowRight, CheckCircle, Truck, Leaf, Percent, Star, Package, Users, Award, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import AnimatedCounter from '@/components/AnimatedCounter';
import TestimonialsCarousel from '@/components/TestimonialsCarousel';
import FAQSection from '@/components/FAQSection';
import FloatingActionButton from '@/components/FloatingActionButton';
import heroImage from '@/assets/hero-packaging.jpg';
import productsCollectionImg from '@/assets/products-collection.jpg';
import bubbleWrapImg from '@/assets/bubble-wrap.jpg';
import corrugatedBoxesImg from '@/assets/corrugated-boxes.jpg';
import packagingTapeImg from '@/assets/packaging-tape.jpg';

const Index = () => {
  const highlights = [
    {
      icon: Truck,
      title: 'Fast Delivery',
      description: 'Quick delivery across India with reliable logistics partners',
      color: 'accent-gradient',
    },
    {
      icon: Leaf,
      title: 'Eco-Friendly Materials',
      description: 'Sustainable packaging solutions that protect the environment',
      color: 'accent-gradient',
    },
    {
      icon: Percent,
      title: 'Bulk Order Discounts',
      description: 'Special pricing for bulk orders and long-term partnerships',
      color: 'orange-gradient',
    },
  ];

  const featuredProducts = [
    {
      name: 'Bubble Wrap Rolls',
      image: bubbleWrapImg,
      price: '₹450',
      originalPrice: '₹500',
      rating: 4.8,
      description: 'Premium quality bubble wrap for fragile item protection',
    },
    {
      name: 'Corrugated Boxes',
      image: corrugatedBoxesImg,
      price: '₹25',
      originalPrice: '₹30',
      rating: 4.9,
      description: 'Strong cardboard boxes for shipping and storage',
    },
    {
      name: 'Packaging Tape',
      image: packagingTapeImg,
      price: '₹120',
      originalPrice: '₹150',
      rating: 4.7,
      description: 'High-adhesive tape for secure package sealing',
    },
  ];

  const stats = [
    { icon: Users, label: 'Happy Clients', value: 500, suffix: '+' },
    { icon: Package, label: 'Products Delivered', value: 10000, suffix: '+' },
    { icon: Award, label: 'Years Experience', value: 15, suffix: '+' },
    { icon: Truck, label: 'Cities Covered', value: 50, suffix: '+' },
  ];

  const benefits = [
    'Premium quality materials',
    'Competitive pricing',
    'Fast nationwide delivery',
    'Excellent customer support',
    'Custom packaging solutions',
    'Eco-friendly options',
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 hero-gradient opacity-85" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-primary-foreground">
            <Badge variant="glass" className="mb-6 animate-fade-in-up">
              <Sparkles className="w-3 h-3 mr-1" />
              Trusted Since 2008
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up delay-100">
              Premium Packaging
              <br />Solutions
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-primary-foreground/90 animate-fade-in-up delay-200">
              Your trusted partner for high-quality, eco-friendly packaging materials. 
              From bubble wraps to corrugated boxes, we've got your business covered.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-400">
              <a href="/products" className="btn-orange text-lg px-8 py-4 hover:scale-105 transition-transform">
                View Products
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
              <a href="/contact" className="btn-success text-lg px-8 py-4 hover:scale-105 transition-transform">
                Get Quote Now
              </a>
            </div>
          </div>
        </div>

        {/* Floating particles effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white/30 rounded-full animate-float" style={{ animationDelay: '0s' }}></div>
          <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-white/20 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-white/10 rounded-full animate-float" style={{ animationDelay: '4s' }}></div>
          <div className="absolute top-2/3 right-1/3 w-2 h-2 bg-white/25 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary-foreground/50 rounded-full p-1">
            <div className="w-1 h-3 bg-primary-foreground/50 rounded-full mx-auto animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map(({ icon: Icon, label, value, suffix }, index) => (
              <div
                key={label}
                className={`text-center p-6 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 border border-white/10 shadow-soft hover:shadow-medium transition-all duration-300 hover-lift animate-fade-in-up delay-${(index + 1) * 200}`}
              >
                <div className="hero-gradient w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 animate-glow">
                  <Icon className="h-8 w-8 text-white" />
                </div>
                <div className="text-4xl font-bold text-primary mb-2">
                  <AnimatedCounter end={value} suffix={suffix} />
                </div>
                <p className="text-muted-foreground font-medium">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge variant="gradient" className="mb-4 animate-glow">
              Why Choose Us
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 animate-fade-in-up">
              Why Choose Kanak International?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-in-up delay-200">
              We're committed to providing the best packaging solutions with unmatched quality and service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {highlights.map(({ icon: Icon, title, description, color }, index) => (
              <div
                key={title}
                className={`text-center p-8 rounded-2xl bg-background/60 backdrop-blur-lg border border-white/20 shadow-soft hover:shadow-medium transition-all duration-300 hover-lift animate-fade-in-up delay-${(index + 1) * 200}`}
              >
                <div className={`${color} w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 animate-float`}>
                  <Icon className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4">{title}</h3>
                <p className="text-muted-foreground leading-relaxed">{description}</p>
              </div>
            ))}
          </div>

          {/* Benefits List */}
          <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-8 glass-effect animate-fade-in-up delay-600">
            <h3 className="text-2xl font-bold text-primary mb-6 text-center">
              What Makes Us Different
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {benefits.map((benefit, index) => (
                <div
                  key={benefit}
                  className={`flex items-center space-x-3 animate-fade-in-up delay-${700 + (index * 100)}`}
                >
                  <CheckCircle className="h-5 w-5 text-success flex-shrink-0" />
                  <span className="text-foreground">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge variant="gradient" className="mb-4 animate-glow">
              Best Sellers
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 animate-fade-in-up">
              Featured Products
            </h2>
            <p className="text-xl text-muted-foreground animate-fade-in-up delay-200">
              Discover our most popular packaging solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {featuredProducts.map((product, index) => (
              <div
                key={product.name}
                className={`bg-background/60 backdrop-blur-lg border border-white/20 rounded-xl shadow-soft hover:shadow-medium transition-all duration-300 overflow-hidden hover-lift animate-fade-in-up delay-${(index + 1) * 200} group`}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <Badge variant="warning" className="absolute top-3 right-3">
                    {Math.round(((parseFloat(product.originalPrice.slice(1)) - parseFloat(product.price.slice(1))) / parseFloat(product.originalPrice.slice(1))) * 100)}% OFF
                  </Badge>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-semibold text-primary group-hover:text-accent transition-colors">{product.name}</h3>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{product.rating}</span>
                    </div>
                  </div>
                  <p className="text-muted-foreground text-sm mb-4">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-primary">{product.price}</span>
                      <span className="text-sm text-muted-foreground line-through">
                        {product.originalPrice}
                      </span>
                    </div>
                    <Button className="btn-orange hover:scale-105 transition-transform">
                      Get Quote
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center animate-fade-in-up delay-800">
            <a href="/products" className="btn-primary text-lg px-8 py-4 hover:scale-105 transition-transform">
              View All Products
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in-left">
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                Trusted Since 2008
              </h2>
              <p className="text-xl text-muted-foreground mb-6 leading-relaxed">
                For over 15 years, Kanak International has been India's trusted partner 
                for premium packaging solutions. We've grown from a small family business 
                to serving over 500 satisfied customers across the country.
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Our commitment to quality, innovation, and customer satisfaction has made 
                us a leader in the packaging industry. Every product we deliver meets our 
                strict quality standards and your business requirements.
              </p>
              <a href="/about" className="btn-primary text-lg px-8 py-4 inline-flex items-center">
                Learn More About Us
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </div>
            <div className="animate-slide-in-right">
              <img
                src={productsCollectionImg}
                alt="Our packaging products collection"
                className="w-full rounded-2xl shadow-medium"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <TestimonialsCarousel />

      {/* FAQ Section */}
      <FAQSection />

      {/* CTA Section */}
      <section className="py-20 hero-gradient">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <Badge variant="glass" className="mb-6 animate-fade-in-up">
            Ready to Start?
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6 animate-fade-in-up delay-100">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 animate-fade-in-up delay-200">
            Join hundreds of satisfied customers who trust Kanak International 
            for their packaging needs. Get your custom quote today!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-400">
            <a href="/contact" className="btn-orange text-lg px-8 py-4 hover:scale-105 transition-transform">
              Get Free Quote
            </a>
            <a href="tel:+919876543210" className="btn-success text-lg px-8 py-4 hover:scale-105 transition-transform">
              Call Now: +91 98765 43210
            </a>
          </div>
        </div>
      </section>

      {/* Floating Action Button */}
      <FloatingActionButton />
    </div>
  );
};

export default Index;