import { Shield, Award, Users, Truck, Sparkles, Target, Eye, Heart } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import AnimatedCounter from '@/components/AnimatedCounter';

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
      title: 'Manufacturing Excellence',
      description: 'ISO-certified production processes with rigorous quality control at every manufacturing stage.',
      icon: Shield,
    },
    {
      title: 'Technical Innovation',
      description: 'Advanced R&D capabilities developing next-generation protective packaging solutions.',
      icon: Target,
    },
    {
      title: 'Sustainable Production',
      description: 'Environmentally responsible manufacturing with 100% recyclable materials and waste reduction.',
      icon: Heart,
    },
    {
      title: 'Production Capacity',
      description: 'High-volume manufacturing capabilities with flexible production scheduling for urgent requirements.',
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
            Advanced Manufacturing Excellence Since 2008
          </p>
        </div>

        {/* Floating particles effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white/30 rounded-full animate-float" style={{ animationDelay: '0s' }}></div>
          <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-white/20 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-white/10 rounded-full animate-float" style={{ animationDelay: '4s' }}></div>
        </div>
      </section>


      {/* Company Story */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in-left">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
                Manufacturing Heritage
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Established in 2008, Kanak International pioneered advanced packaging 
                  manufacturing with a vision to deliver world-class protective packaging 
                  solutions. Our state-of-the-art 50,000 sq ft facility in Delhi houses 
                  cutting-edge manufacturing equipment and ISO-certified production lines.
                </p>
                <p>
                  Our manufacturing capabilities span precision bubble wrap production, 
                  corrugated box engineering, high-performance adhesive tape manufacturing, 
                  and specialized industrial packaging solutions. With advanced quality control 
                  systems and dedicated R&D facilities, we serve Fortune 500 companies and 
                  growing enterprises across multiple industries.
                </p>
                <p>
                  Today, our manufacturing excellence, technical innovation, and custom 
                  production capabilities position us as India's preferred packaging 
                  manufacturer for complex industrial applications and high-volume requirements.
                </p>
              </div>
            </div>
            <div className="animate-slide-in-right">
              <div className="bg-gradient-to-br from-primary/5 to-accent/5 p-8 rounded-2xl">
                <h3 className="text-2xl font-bold text-primary mb-4">Manufacturing Mission</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  To be India's premier packaging manufacturer, delivering precision-engineered 
                  protective solutions through advanced production technologies, rigorous quality 
                  standards, and innovative manufacturing processes that exceed industry benchmarks.
                </p>
                <h3 className="text-2xl font-bold text-primary mb-4">Industry Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To lead the transformation of India's packaging manufacturing landscape 
                  through sustainable production methods, cutting-edge technology adoption, 
                  and collaborative partnerships that drive industrial growth.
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
              Manufacturing Principles
            </h2>
            <p className="text-xl text-muted-foreground animate-fade-in-up delay-200">
              Core manufacturing standards that drive our production excellence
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
            <a href="/products" className="btn-success">
              View Products
            </a>
          </div>
        </div>
      </section>


    </div>
  );
};

export default About;