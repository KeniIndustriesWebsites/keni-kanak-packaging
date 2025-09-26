import { Shield, Award, Users, Truck, Sparkles, Target, Eye, Heart } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import AnimatedCounter from '@/components/AnimatedCounter';
import FloatingActionButton from '@/components/FloatingActionButton';
import heroImage from '@/assets/hero-packaging.jpg';

const About = () => {
  const stats = [
    { icon: Users, label: 'Happy Clients', value: 500, suffix: '+' },
    { icon: Award, label: 'Years Experience', value: 15, suffix: '+' },
    { icon: Truck, label: 'Orders Delivered', value: 10000, suffix: '+' },
    { icon: Shield, label: 'Quality Assured', value: 100, suffix: '%' },
  ];

  const values = [
    {
      title: 'Quality First',
      description: 'We never compromise on the quality of our packaging materials, ensuring your products are protected.',
      icon: Shield,
    },
    {
      title: 'Customer Focus',
      description: 'Our customers are at the heart of everything we do. We listen, understand, and deliver beyond expectations.',
      icon: Users,
    },
    {
      title: 'Eco-Friendly',
      description: 'Committed to sustainable packaging solutions that protect both your products and the environment.',
      icon: Heart,
    },
    {
      title: 'Fast Delivery',
      description: 'Quick turnaround times and reliable delivery across India to keep your business moving.',
      icon: Truck,
    },
  ];

  const timeline = [
    {
      year: '2008',
      title: 'Company Founded',
      description: 'Started as a small family business with a vision to provide quality packaging solutions.',
    },
    {
      year: '2012',
      title: 'First Major Contract',
      description: 'Secured our first major contract with a leading e-commerce company.',
    },
    {
      year: '2016',
      title: 'Expanded Operations',
      description: 'Expanded to serve customers across 25+ cities in India.',
    },
    {
      year: '2020',
      title: 'Eco-Friendly Initiative',
      description: 'Launched our sustainability program with 100% recyclable packaging options.',
    },
    {
      year: '2024',
      title: 'Digital Transformation',
      description: 'Launched our modern online platform for seamless customer experience.',
    },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 hero-gradient opacity-90" />
        </div>
        <div className="relative z-10 text-center text-primary-foreground px-4">
          <Badge variant="glass" className="mb-4 animate-fade-in-up">
            <Sparkles className="w-3 h-3 mr-1" />
            About Us
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-in-up delay-100">
            About Kanak International  
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 animate-fade-in-up delay-200">
            Your Trusted Packaging Partner Since 2008
          </p>
        </div>

        {/* Floating particles effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white/30 rounded-full animate-float" style={{ animationDelay: '0s' }}></div>
          <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-white/20 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-white/10 rounded-full animate-float" style={{ animationDelay: '4s' }}></div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map(({ icon: Icon, label, value }, index) => (
              <div
                key={label}
                className={`text-center animate-fade-in-up delay-${(index + 1) * 100}`}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full accent-gradient mb-4">
                  <Icon className="h-8 w-8 text-accent-foreground" />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">{value}</div>
                <div className="text-muted-foreground">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in-left">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded in 2008, Kanak International began as a small family business with a 
                  simple vision: to provide high-quality packaging solutions that businesses 
                  could rely on. What started in a modest warehouse in Mumbai has grown into 
                  one of India's most trusted packaging suppliers.
                </p>
                <p>
                  Over the years, we've expanded our product range to include everything from 
                  bubble wraps and corrugated boxes to specialized industrial packaging 
                  materials. Our commitment to quality and customer satisfaction has earned 
                  us the trust of over 500 businesses across India.
                </p>
                <p>
                  Today, we continue to innovate and adapt to meet the evolving needs of 
                  modern businesses while staying true to our core values of quality, 
                  reliability, and exceptional service.
                </p>
              </div>
            </div>
            <div className="animate-slide-in-right">
              <div className="bg-gradient-to-br from-primary/5 to-accent/5 p-8 rounded-2xl">
                <h3 className="text-2xl font-bold text-primary mb-4">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  To be India's leading packaging solutions provider by delivering innovative, 
                  sustainable, and cost-effective packaging materials that protect products 
                  and exceed customer expectations.
                </p>
                <h3 className="text-2xl font-bold text-primary mb-4">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To create a sustainable future where every package is designed with care 
                  for both the product it protects and the environment we share.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 animate-fade-in-up">
              Our Values
            </h2>
            <p className="text-xl text-muted-foreground animate-fade-in-up delay-200">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map(({ title, description, icon: Icon }, index) => (
              <div
                key={title}
                className={`bg-background p-6 rounded-xl shadow-soft hover:shadow-medium transition-all duration-300 animate-fade-in-up delay-${(index + 1) * 100} hover-lift`}
              >
                <div className="accent-gradient w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-accent-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-3">{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 hero-gradient">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6 animate-fade-in-up">
            Ready to Work Together?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 animate-fade-in-up delay-200">
            Join hundreds of satisfied customers who trust Kanak International 
            for their packaging needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-400">
            <a href="/contact" className="btn-orange">
              Get Quote Now
            </a>
            <a href="/products" className="btn-success">
              View Products
            </a>
          </div>
        </div>
      </section>

      {/* Floating Action Button */}
      <FloatingActionButton />
    </div>
  );
};

export default About;