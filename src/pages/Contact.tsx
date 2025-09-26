import { Mail, Phone, MapPin, Clock } from 'lucide-react';

const Contact = () => {

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email Us',
      content: 'tushar@kanakinternational.org',
      description: 'Send us an email anytime',
      href: 'mailto:tushar@kanakinternational.org',
    },
    // {
    //   icon: Phone,
    //   title: 'Call Us',
    //   content: '+91 98765 43210',
    //   description: 'Mon to Sat, 9AM to 6PM',
    //   href: 'tel:+919876543210',
    // },
    {
      icon: MapPin,
      title: 'Visit Us',
      content: 'Delhi, India',
      description: 'India - 110045',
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
          <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6 animate-fade-in-up">
            Get In Touch
          </h1>
          <p className="text-xl text-primary-foreground/90 animate-fade-in-up delay-200">
            Ready to discuss your packaging needs? We're here to help you find 
            the perfect solutions for your business.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map(({ icon: Icon, title, content, description, href }, index) => (
              <a
                key={title}
                href={href}
                className={`bg-background p-6 rounded-xl shadow-soft hover:shadow-medium transition-all duration-300 block hover-lift animate-fade-in-up delay-${(index + 1) * 100}`}
              >
                <div className="accent-gradient w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="h-7 w-7 text-accent-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-primary mb-2">{title}</h3>
                <p className="text-primary font-medium mb-1">{content}</p>
                <p className="text-muted-foreground text-sm">{description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-secondary">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6 animate-fade-in-up">
            Need Immediate Assistance?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 animate-fade-in-up delay-200">
            For urgent inquiries or bulk orders, call us directly or send us an email.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-400">
            <a
              href="tel:+919876543210"
              className="btn-primary flex items-center justify-center"
            >
              <Phone className="h-5 w-5 mr-2" />
              Call Now
            </a>
            <a
              href="mailto:tushar@kanakinternational.org"
              className="btn-success flex items-center justify-center"
            >
              <Mail className="h-5 w-5 mr-2" />
              Email Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;