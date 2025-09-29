import { ShoppingCart, Star, Truck, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import bubbleWrapImg from '@/assets/bubble-wrap.jpg';
import corrugatedBoxesImg from '@/assets/corrugated-boxes.jpg';
import packagingTapeImg from '@/assets/packaging-tape.jpg';
import stretchFilmImg from '@/assets/stretch-film.jpg';
import courierBagsImg from '@/assets/courier-bags.jpg';
import productsCollectionImg from '@/assets/products-collection.jpg';

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState('All Products');

  const categories = [
    'All Products',
    'Bubble Wraps',
    'Corrugated Boxes',
    'Packaging Tapes',
    'Stretch Films',
    'Courier Bags',
    'Industrial Bags',
    'Protective Materials',
    'Specialty Papers',
    'Industrial Bags',
    'Protective Materials',
    'Specialty Papers',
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
      description: 'Precision-manufactured multi-layer bubble wrap with superior cushioning technology for industrial applications.',
      features: ['ISO-certified manufacturing', 'Technical specifications available', 'Engineered protection', 'Custom sizes available'],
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
      description: 'Engineered corrugated boxes manufactured with advanced fluting technology for heavy-duty industrial use.',
      features: ['Structural engineering', '100% recyclable materials', 'Tested load capacity', 'Custom manufacturing'],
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
      description: 'Industrial-grade adhesive tape manufactured with advanced polymer technology for professional sealing.',
      features: ['High tensile strength', 'Temperature resistant', 'Quality-tested adhesion', 'Professional grade'],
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
      description: 'Advanced polymer stretch film manufactured for high-performance industrial wrapping applications.',
      features: ['Engineered elasticity', 'Puncture resistant', 'Optical clarity', 'Automated equipment ready'],
      inStock: true,
    },
    {
      id: 5,
      name: 'Courier Bags',
      category: 'Courier Bags',
      image: 'https://m.media-amazon.com/images/I/519MRKQsFtL._UF1000,1000_QL80_.jpg',
      price: '₹8',
      originalPrice: '₹12',
      rating: 4.5,
      reviews: 267,
      description: 'Manufactured security mailer bags with advanced polymer technology for commercial shipping applications.',
      features: ['Security features', 'Optimized weight ratio', 'Moisture barrier', 'Professional closure system'],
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
      description: 'Precision-cut protective sheets manufactured with consistent bubble formation for professional packaging.',
      features: ['Manufacturing precision', 'Standardized dimensions', 'Consistent protection', 'Application-specific'],
      inStock: true,
    },
    {
      id: 7,
      name: 'EPE Foam Sheets',
      category: 'Protective Materials',
      image: 'https://m.media-amazon.com/images/I/717TgktClvL.jpg',
      price: '₹280',
      originalPrice: '₹320',
      rating: 4.7,
      reviews: 145,
      description: 'High-density expanded polyethylene foam sheets for superior cushioning and shock absorption.',
      features: ['Impact resistance', 'Lightweight protection', 'Chemical resistant', 'Custom thickness'],
      inStock: true,
    },
    {
      id: 8,
      name: 'PP Strapping Rolls',
      category: 'Industrial Bags',
      image: 'https://5.imimg.com/data5/JR/TA/CT/SELLER-3830950/pp-box-strapping-rolls.jpg',
      price: '₹650',
      originalPrice: '₹750',
      rating: 4.6,
      reviews: 78,
      description: 'Heavy-duty polypropylene strapping for industrial bundling and securing heavy loads.',
      features: ['High tensile strength', 'Weather resistant', 'Machine grade', 'Color-coded options'],
      inStock: true,
    },
    {
      id: 9,
      name: 'FIBC Bulk Bags',
      category: 'Industrial Bags',
      image: 'https://www.rishifibc.com/wp-content/uploads/2023/02/FIBC-Bags-Jumbo-Bags-Rishi-FIBC-Solutions-Pvt-Ltd.jpg',
      price: '₹180',
      originalPrice: '₹220',
      rating: 4.9,
      reviews: 203,
      description: 'Flexible intermediate bulk containers for safe transport of dry flowable materials.',
      features: ['1000kg capacity', 'UN certified', 'Discharge spout', 'Custom specifications'],
      inStock: true,
    },
    {
      id: 10,
      name: 'Container Liners',
      category: 'Industrial Bags',
      image: 'https://www.rishifibc.com/wp-content/uploads/2023/04/Container-Liner-Rishi-FIBC-Solutions.jpg',
      price: '₹450',
      originalPrice: '₹520',
      rating: 4.8,
      reviews: 134,
      description: 'Polyethylene container liners for bulk cargo protection during shipping.',
      features: ['Moisture barrier', 'Custom fit', 'Food grade available', 'Anti-static options'],
      inStock: true,
    },
    {
      id: 11,
      name: 'Kraft Paper Rolls',
      category: 'Specialty Papers',
      image: 'https://m.media-amazon.com/images/I/418nboQ6hKS._UF1000,1000_QL80_.jpg',
      price: '₹85',
      originalPrice: '₹95',
      rating: 4.5,
      reviews: 89,
      description: 'Premium kraft paper for wrapping, void fill, and industrial packaging applications.',
      features: ['Virgin fiber', 'High burst strength', 'Eco-friendly', 'Multiple grades'],
      inStock: true,
    },
    {
      id: 12,
      name: 'Void Fill Peanuts',
      category: 'Protective Materials',
      image: 'https://m.media-amazon.com/images/I/71ywyGyjy0L._UF1000,1000_QL80_.jpg',
      price: '₹45',
      originalPrice: '₹55',
      rating: 4.4,
      reviews: 167,
      description: 'Biodegradable void fill peanuts made from corn starch for eco-friendly packaging.',
      features: ['100% biodegradable', 'Static-free', 'Lightweight', 'Dissolves in water'],
      inStock: true,
    },
    {
      id: 13,
      name: 'Laminated Films',
      category: 'Protective Materials',
      image: 'https://5.imimg.com/data5/SELLER/Default/2022/9/KQ/GA/BE/29791789/pe-laminated-film-500x500.jpg',
      price: '₹320',
      originalPrice: '₹380',
      rating: 4.7,
      reviews: 112,
      description: 'Multi-layer laminated films with superior barrier properties for industrial applications.',
      features: ['Moisture barrier', 'UV protection', 'Heat sealable', 'Custom printing'],
      inStock: true,
    },
    {
      id: 14,
      name: 'Woven Poly Bags',
      category: 'Industrial Bags',
      image: 'https://satyendragroup.com/wp-content/uploads/2024/08/blog1.jpg',
      price: '₹12',
      originalPrice: '₹15',
      rating: 4.6,
      reviews: 298,
      description: 'Durable woven polypropylene bags for agricultural and industrial bulk packaging.',
      features: ['High load capacity', 'Tear resistant', 'Reusable', 'Custom printing'],
      inStock: true,
    },
  ];

  // Filter products based on selected category
  const filteredProducts = selectedCategory === 'All Products' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  const benefits = [
    {
      icon: Shield,
      title: 'ISO Certified Manufacturing',
      description: 'All products manufactured under ISO 9001:2015 standards',
    },
    {
      icon: Truck,
      title: 'High Production Capacity',
      description: 'Advanced facilities with 24/7 manufacturing capabilities',
    },
    {
      icon: Star,
      title: 'Custom Manufacturing',
      description: 'Bespoke solutions with R&D and technical consultation',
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
            Manufacturing Product Range
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 animate-fade-in-up delay-200">
            Comprehensive Industrial Packaging Solutions for All Industries
          </p>
        </div>
      </section>

      

      {/* Products Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category, index) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                className={`${selectedCategory === category ? 'btn-primary' : ''} animate-fade-in-up delay-${(index + 1) * 100}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product, index) => (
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