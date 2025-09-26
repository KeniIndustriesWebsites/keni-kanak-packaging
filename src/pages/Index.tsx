import { ArrowRight, CheckCircle, Truck, Leaf, Percent, Star, Package, Users, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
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
    { icon: Users, label: 'Happy Clients', value: '500+' },
    { icon: Package, label: 'Products Delivered', value: '10K+' },
    { icon: Award, label: 'Years Experience', value: '15+' },
    { icon: Truck, label: 'Cities Covered', value: '50+' },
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
          <div className="absolute inset-0 hero-gradient opacity-90 animate-gradient" />
        </div>
        
        {/* Floating particles */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-white/20 rounded-full animate-float delay-100"></div>
          <div className="absolute top-1/3 right-1/4 w-6 h-6 bg-white/15 rounded-full animate-float delay-300"></div>
          <div className="absolute bottom-1/3 left-1/3 w-3 h-3 bg-white/25 rounded-full animate-float delay-500"></div>
          <div className="absolute top-2/3 right-1/3 w-5 h-5 bg-white/10 rounded-full animate-float delay-700"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-primary-foreground">
            <h1 className="text-6xl md:text-8xl font-bold mb-8 animate-fade-in-up">
              <span className="block animate-float delay-200">Premium Packaging</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white to-cyan-200 animate-float delay-400">Solutions</span>
            </h1>
            <p className="text-xl md:text-2xl mb-10 max-w-4xl mx-auto text-primary-foreground/95 leading-relaxed animate-fade-in-up delay-300">
              Your trusted partner for high-quality, eco-friendly packaging materials. 
              From bubble wraps to corrugated boxes, we've got your business covered with innovation and excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center animate-fade-in-up delay-500">
              <a href="/products" className="btn-orange text-lg hover-lift animate-glow">
                View Products
                <ArrowRight className="ml-3 h-6 w-6" />
              </a>
              <a href="/contact" className="btn-success text-lg hover-lift">
                Get Quote Now
              </a>
            </div>
          </div>
        </div>

        {/* Enhanced scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-8 h-12 border-2 border-white/40 rounded-full p-2 glass-effect">
            <div className="w-2 h-4 bg-white/60 rounded-full mx-auto animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/50 to-background"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map(({ icon: Icon, label, value }, index) => (
              <div
                key={label}
                className={`text-center animate-fade-in-up delay-${(index + 1) * 100} hover-lift`}
              >
                <div className="glass-effect p-8 rounded-3xl shadow-teal hover:shadow-purple transition-all duration-500">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent mb-6 animate-glow">
                    <Icon className="h-10 w-10 text-white" />
                  </div>
                  <div className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-3">{value}</div>
                  <div className="text-muted-foreground font-medium">{label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-8 animate-fade-in-up">
              Why Choose Kanak International?
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed animate-fade-in-up delay-200">
              We're committed to providing the best packaging solutions with unmatched quality, innovation, and exceptional service that sets us apart.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-20">
            {highlights.map(({ icon: Icon, title, description, color }, index) => (
              <div
                key={title}
                className={`text-center p-10 rounded-3xl glass-effect shadow-teal hover:shadow-purple transition-all duration-500 hover-lift animate-fade-in-up delay-${(index + 1) * 200} group`}
              >
                <div className={`${color} w-24 h-24 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform duration-300 animate-glow`}>
                  <Icon className="h-12 w-12 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-6 group-hover:text-accent transition-colors">{title}</h3>
                <p className="text-muted-foreground leading-relaxed text-lg">{description}</p>
              </div>
            ))}
          </div>

          {/* Benefits List */}
          <div className="glass-effect rounded-3xl p-12 animate-fade-in-up delay-600 shadow-medium hover:shadow-strong transition-all duration-500">
            <h3 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-10 text-center">
              What Makes Us Different
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {benefits.map((benefit, index) => (
                <div
                  key={benefit}
                  className={`flex items-center space-x-4 p-4 rounded-xl hover:bg-primary/5 transition-colors duration-300 animate-fade-in-up delay-${700 + (index * 100)} group`}
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-success to-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                    <CheckCircle className="h-5 w-5 text-white" />
                  </div>
                  <span className="text-foreground font-medium">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary/30 via-background to-accent/5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-8 animate-fade-in-up">
              Featured Products
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in-up delay-200">
              Discover our most popular packaging solutions crafted with precision and quality
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16">
            {featuredProducts.map((product, index) => (
              <div
                key={product.name}
                className={`glass-effect rounded-3xl shadow-teal hover:shadow-purple transition-all duration-500 overflow-hidden hover-lift animate-fade-in-up delay-${(index + 1) * 200} group`}
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={product.image}
                    alt={`${product.name} - High-quality packaging solution`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-orange to-destructive text-white text-sm px-3 py-2 rounded-full font-bold shadow-coral animate-glow">
                    {Math.round(((parseFloat(product.originalPrice.slice(1)) - parseFloat(product.price.slice(1))) / parseFloat(product.originalPrice.slice(1))) * 100)}% OFF
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold text-primary group-hover:text-accent transition-colors">{product.name}</h3>
                    <div className="flex items-center space-x-2 bg-yellow-50 px-3 py-1 rounded-full">
                      <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-bold text-yellow-600">{product.rating}</span>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-6 leading-relaxed">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">{product.price}</span>
                      <span className="text-sm text-muted-foreground line-through bg-gray-100 px-2 py-1 rounded">
                        {product.originalPrice}
                      </span>
                    </div>
                    <Button className="btn-orange hover-lift">
                      Get Quote
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center animate-fade-in-up delay-800">
            <a href="/products" className="btn-primary text-xl hover-lift animate-glow">
              View All Products
              <ArrowRight className="ml-3 h-6 w-6" />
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
            <div className="animate-slide-in-right relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl transform rotate-3"></div>
              <img
                src={productsCollectionImg}
                alt="Kanak International packaging products collection showcasing quality materials"
                loading="lazy"
                className="relative rounded-3xl shadow-strong hover:shadow-purple transition-all duration-500 hover:scale-105 w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 hero-gradient animate-gradient"></div>
        <div className="absolute inset-0 bg-black/20"></div>
        
        {/* Floating particles */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/6 w-3 h-3 bg-white/30 rounded-full animate-float delay-100"></div>
          <div className="absolute top-1/2 right-1/4 w-4 h-4 bg-white/20 rounded-full animate-float delay-300"></div>
          <div className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-white/40 rounded-full animate-float delay-500"></div>
          <div className="absolute top-3/4 right-1/6 w-5 h-5 bg-white/15 rounded-full animate-float delay-700"></div>
        </div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-8 animate-fade-in-up">
            Ready to Get Started?
          </h2>
          <p className="text-xl md:text-2xl text-white/90 mb-12 leading-relaxed animate-fade-in-up delay-200">
            Join hundreds of satisfied customers who trust Kanak International for their packaging needs. 
            Get your custom quote today and experience the difference!
          </p>
          <div className="animate-fade-in-up delay-400">
            <a href="/contact" className="btn-orange text-xl hover-lift animate-glow inline-flex items-center px-12 py-6 text-lg font-bold">
              Get Free Quote
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;