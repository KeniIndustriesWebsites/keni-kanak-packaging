import { ShoppingCart, Star, Truck, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import bubbleWrapImg from '@/assets/bubble-wrap.jpg';
import corrugatedBoxesImg from '@/assets/corrugated-boxes.jpg';
import packagingTapeImg from '@/assets/packaging-tape.jpg';
import stretchFilmImg from '@/assets/stretch-film.jpg';
import courierBagsImg from '@/assets/courier-bags.jpg';
import productsCollectionImg from '@/assets/products-collection.jpg';

const Products = () => {
  const categories = [
    'All Products',
    'Bubble Wraps',
    'Corrugated Boxes',
    'Packaging Tapes',
    'Stretch Films',
    'Courier Bags',
  ];

  const products = [
    {
      id: 1,
      name: 'Bubble Wrap Rolls',
      category: 'Bubble Wraps',
      image: bubbleWrapImg,
      price: '₹450',
      originalPrice: '₹500',
      rating: 4.8,
      reviews: 156,
      description: 'Premium quality bubble wrap rolls for safe packaging and protection of fragile items.',
      features: ['Various sizes available', 'High-quality plastic', 'Excellent protection', 'Cost-effective'],
      inStock: true,
    },
    {
      id: 2,
      name: 'Corrugated Boxes',
      category: 'Corrugated Boxes',
      image: corrugatedBoxesImg,
      price: '₹25',
      originalPrice: '₹30',
      rating: 4.9,
      reviews: 203,
      description: 'Strong and durable corrugated cardboard boxes perfect for shipping and storage.',
      features: ['Multiple sizes', 'Eco-friendly material', 'High strength', 'Customizable'],
      inStock: true,
    },
    {
      id: 3,
      name: 'Packaging Tape',
      category: 'Packaging Tapes',
      image: packagingTapeImg,
      price: '₹120',
      originalPrice: '₹150',
      rating: 4.7,
      reviews: 89,
      description: 'High-adhesive packaging tape for secure sealing of boxes and packages.',
      features: ['Strong adhesive', 'Weather resistant', 'Easy to use', 'Multiple colors'],
      inStock: true,
    },
    {
      id: 4,
      name: 'Stretch Film Rolls',
      category: 'Stretch Films',
      image: stretchFilmImg,
      price: '₹850',
      originalPrice: '₹950',
      rating: 4.6,
      reviews: 124,
      description: 'Industrial-grade stretch film for wrapping and securing palletized loads.',
      features: ['High stretch capacity', 'Tear resistant', 'Transparent', 'Machine compatible'],
      inStock: true,
    },
    {
      id: 5,
      name: 'Courier Bags',
      category: 'Courier Bags',
      image: courierBagsImg,
      price: '₹8',
      originalPrice: '₹12',
      rating: 4.5,
      reviews: 267,
      description: 'Durable poly mailer bags perfect for e-commerce and courier services.',
      features: ['Tamper-evident', 'Lightweight', 'Water resistant', 'Self-adhesive'],
      inStock: true,
    },
    {
      id: 6,
      name: 'Premium Bubble Sheets',
      category: 'Bubble Wraps',
      image: bubbleWrapImg,
      price: '₹380',
      originalPrice: '₹420',
      rating: 4.8,
      reviews: 92,
      description: 'Pre-cut bubble sheets for convenient packaging of various items.',
      features: ['Pre-cut sheets', 'Easy handling', 'Uniform bubbles', 'Multi-purpose'],
      inStock: true,
    },
  ];

  const benefits = [
    {
      icon: Shield,
      title: 'Quality Assured',
      description: 'All products undergo rigorous quality checks',
    },
    {
      icon: Truck,
      title: 'Fast Delivery',
      description: 'Quick delivery across India',
    },
    {
      icon: Star,
      title: 'Best Prices',
      description: 'Competitive pricing with bulk discounts',
    },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${productsCollectionImg})` }}
        >
          <div className="absolute inset-0 hero-gradient opacity-90" />
        </div>
        <div className="relative z-10 text-center text-primary-foreground px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-in-up">
            Our Products
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 animate-fade-in-up delay-200">
            Premium Packaging Solutions for Every Need
          </p>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-12 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map(({ icon: Icon, title, description }, index) => (
              <div
                key={title}
                className={`text-center animate-fade-in-up delay-${(index + 1) * 100}`}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full accent-gradient mb-4">
                  <Icon className="h-8 w-8 text-accent-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-2">{title}</h3>
                <p className="text-muted-foreground">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 animate-fade-in-up">
              Our Product Range
            </h2>
            <p className="text-xl text-muted-foreground animate-fade-in-up delay-200">
              High-quality packaging materials for all your business needs
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category, index) => (
              <Button
                key={category}
                variant={index === 0 ? "default" : "outline"}
                className={`${index === 0 ? 'btn-primary' : ''} animate-fade-in-up delay-${(index + 1) * 100}`}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div
                key={product.id}
                className={`bg-background rounded-xl shadow-soft hover:shadow-medium transition-all duration-300 overflow-hidden hover-lift animate-fade-in-up delay-${(index + 1) * 100}`}
              >
                {/* Product Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                  {product.inStock && (
                    <span className="absolute top-3 left-3 bg-success text-success-foreground text-xs px-2 py-1 rounded-full font-medium">
                      In Stock
                    </span>
                  )}
                  <div className="absolute top-3 right-3 bg-destructive text-destructive-foreground text-xs px-2 py-1 rounded-full font-medium">
                    {Math.round(((parseFloat(product.originalPrice.slice(1)) - parseFloat(product.price.slice(1))) / parseFloat(product.originalPrice.slice(1))) * 100)}% OFF
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-accent font-medium bg-accent/10 px-2 py-1 rounded">
                      {product.category}
                    </span>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{product.rating}</span>
                      <span className="text-sm text-muted-foreground">({product.reviews})</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold text-primary mb-3">{product.name}</h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {product.description}
                  </p>

                  {/* Features */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-1">
                      {product.features.slice(0, 2).map((feature) => (
                        <span
                          key={feature}
                          className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Price and CTA */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-primary">{product.price}</span>
                      <span className="text-sm text-muted-foreground line-through">
                        {product.originalPrice}
                      </span>
                    </div>
                    <Button className="btn-orange hover:scale-105 transition-transform">
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Quote
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 hero-gradient">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6 animate-fade-in-up">
            Need Custom Packaging Solutions?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 animate-fade-in-up delay-200">
            We offer customized packaging solutions tailored to your specific requirements. 
            Contact us for bulk orders and special pricing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-400">
            <a href="/contact" className="btn-orange">
              Request Custom Quote
            </a>
            <a href="mailto:tushar@kanakinternational.org" className="btn-success">
              Email for Bulk Orders
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;