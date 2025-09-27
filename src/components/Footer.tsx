import { Link } from 'react-router-dom';
import { Package, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram, Phone } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Instagram, href: '#', label: 'Instagram' },
  ];

  const quickLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About Us' },
    { path: '/products', label: 'Products' },
    { path: '/contact', label: 'Contact' },
  ];

  const productCategories = [
    'Bubble Wraps',
    'Corrugated Boxes',
    'Packaging Tapes',
    'Stretch Films',
    'Courier Bags',
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="accent-gradient p-2 rounded-lg">
                <Package className="h-6 w-6 text-accent-foreground" />
              </div>
              <span className="font-bold text-xl">Kanak International</span>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Leading packaging solutions provider in India, committed to delivering 
              high-quality, eco-friendly packaging materials for businesses of all sizes.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  className="p-2 rounded-lg bg-primary-foreground/10 hover:bg-accent transition-colors group"
                  aria-label={label}
                >
                  <Icon className="h-4 w-4 group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map(({ path, label }) => (
                <li key={path}>
                  <Link
                    to={path}
                    className="text-primary-foreground/80 hover:text-accent transition-colors text-sm"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Our Products</h3>
            <ul className="space-y-2">
              {productCategories.map((product) => (
                <li key={product}>
                  <Link
                    to="/products"
                    className="text-primary-foreground/80 hover:text-accent transition-colors text-sm"
                  >
                    {product}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <Mail className="h-4 w-4 mt-0.5 text-accent" />
                <div>
                  <p className="text-sm text-primary-foreground/80">Email</p>
                  <a
                    href="mailto:tushar@kanakinternational.org"
                    className="text-sm hover:text-accent transition-colors"
                  >
                    tushar@kanakinternational.org
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="h-4 w-4 mt-0.5 text-accent" />
                <div>
                  <p className="text-sm text-primary-foreground/80">Email</p>
                  <a
                    href="mailto:tushar@kanakinternational.org"
                    className="text-sm hover:text-accent transition-colors"
                  >
                    Email Us
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Phone className="h-4 w-4 mt-0.5 text-accent" />
                <div>
                  <p className="text-sm text-primary-foreground/80">Phone</p>
                  <a
                    href="tel:+917983927845"
                    className="text-sm hover:text-accent transition-colors"
                  >
                    +91 7983927845
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 mt-0.5 text-accent" />
                <div>
                  <p className="text-sm text-primary-foreground/80">Location</p>
                  <p className="text-sm">12, OLD HBC, SONIPAT, Haryana, 131001</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0">
            <p className="text-sm text-primary-foreground/60">
              © {currentYear} Kanak International. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm text-primary-foreground/60">
              <a href="#" className="hover:text-accent transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;