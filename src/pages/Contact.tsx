import { Mail, MapPin, Clock, Sparkles, Phone } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const Contact = () => {

  const contactInfo = [
    {
      icon: Phone,
      title: 'Call Us',
      content: '+91 7983927845',
      description: 'Available during business hours',
      href: 'tel:+917983927845',
    },
    {
      icon: Mail,
      title: 'Email Us',
      content: 'tushar@kanakinternational.org',
      description: 'Send us an email anytime',
      href: 'mailto:tushar@kanakinternational.org',
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      content: '12, OLD HBC, SONIPAT',
      description: 'Haryana, 131001',
      href: '#',
    },
    {
      icon: Clock,
      title: 'Business Hours',
      content: 'Mon - Sat: 9AM - 6PM',
      description: 'Sunday: Closed',
      href: '#',
    },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="hero-gradient py-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <Badge variant="glass" className="mb-6 animate-fade-in-up">
            <Sparkles className="w-3 h-3 mr-1" />
            Contact Us
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6 animate-fade-in-up delay-100">
            Get In Touch
          </h1>
          <p className="text-xl text-primary-foreground/90 animate-fade-in-up delay-200">
            Ready to discuss your packaging needs? We're here to help you find 
            the perfect solutions for your business.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactInfo.map(({ icon: Icon, title, content, description, href }, index) => (
              <a
                key={title}
                href={href}
                className={`bg-background/60 backdrop-blur-lg border border-white/20 p-6 rounded-xl shadow-soft hover:shadow-medium transition-all duration-300 block hover-lift animate-fade-in-up delay-${(index + 1) * 100} group`}
              >
                <div className="accent-gradient w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="h-7 w-7 text-accent-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-primary mb-2 group-hover:text-accent transition-colors">{title}</h3>
                <p className="text-primary font-medium mb-1">{content}</p>
                <p className="text-muted-foreground text-sm">{description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>


      {/* CTA Section */}
      <section className="py-16 bg-secondary/30">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6 animate-fade-in-up">
            Need Immediate Assistance?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 animate-fade-in-up delay-200">
            Our packaging experts are standing by to help you with urgent requirements
          </p>
          <div className="flex justify-center animate-fade-in-up delay-400">
            <a 
              href="mailto:tushar@kanakinternational.org" 
              className="btn-orange text-lg px-8 py-4 hover:scale-105 transition-transform"
            >
              Email Us Now
            </a>
          </div>
        </div>
      </section>

      </div>
    );
  };

export default Contact;