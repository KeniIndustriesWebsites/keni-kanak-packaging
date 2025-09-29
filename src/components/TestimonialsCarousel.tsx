import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Badge } from '@/components/ui/badge';

const testimonials = [
  {
    name: 'Rajesh Kumar',
    company: 'TechNova Electronics Pvt Ltd',
    location: 'Gurgaon',
    rating: 5,
    text: 'Kanak\'s precision-engineered protective packaging has reduced our product damage by 85%. Their manufacturing quality and technical consultation have been invaluable for our electronics export business.',
    verified: true,
  },
  {
    name: 'Priya Sharma',
    company: 'Indo Global Export Corporation',
    location: 'Mumbai',
    rating: 5,
    text: 'Outstanding manufacturing capabilities and custom packaging solutions. Their ISO-certified production process ensures consistent quality for our international shipments. Truly professional partnership.',
    verified: true,
  },
  {
    name: 'Mohammad Ali',
    company: 'Apex Manufacturing Solutions',
    location: 'Chennai',
    rating: 5,
    text: 'Exceptional production capacity and quality control systems. Kanak\'s advanced manufacturing facility delivers complex custom packaging requirements with remarkable precision and reliability.',
    verified: true,
  },
  {
    name: 'Dr. Sunita Patel',
    company: 'PharmaTech Industries Ltd',
    location: 'Ahmedabad',
    rating: 5,
    text: 'Superior manufacturing standards meeting pharmaceutical industry requirements. Their technical expertise and compliance with regulatory standards make them our preferred packaging manufacturing partner.',
    verified: true,
  }
];

const TestimonialsCarousel = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-gradient-to-r from-primary to-accent text-white border-0 animate-glow">
            Industry Partners
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 animate-fade-in-up">
            Trusted by Industry Leaders
          </h2>
          <p className="text-xl text-muted-foreground animate-fade-in-up delay-200">
            Manufacturing partnerships that drive business success across diverse industries
          </p>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-6xl mx-auto"
        >
          <CarouselContent className="-ml-2 md:-ml-4">
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                <Card className="h-full bg-background/60 backdrop-blur-lg border-white/20 shadow-soft hover:shadow-medium transition-all duration-300 hover-lift group">
                  <CardContent className="p-6 h-full flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        {Array.from({ length: testimonial.rating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      {testimonial.verified && (
                        <Badge variant="secondary" className="text-xs bg-success/10 text-success border-success/20">
                          Verified
                        </Badge>
                      )}
                    </div>
                    
                    <div className="relative flex-1">
                      <Quote className="absolute -top-2 -left-2 w-8 h-8 text-primary/20 group-hover:text-primary/30 transition-colors" />
                      <p className="text-muted-foreground leading-relaxed pl-6 mb-6">
                        "{testimonial.text}"
                      </p>
                    </div>

                    <div className="mt-auto pt-4 border-t border-primary/10">
                      <h4 className="font-semibold text-primary">{testimonial.name}</h4>
                      <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                      <p className="text-xs text-muted-foreground">{testimonial.location}</p>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="glass-effect hover:glass-effect-dark transition-all -left-4 md:-left-6" />
          <CarouselNext className="glass-effect hover:glass-effect-dark transition-all -right-4 md:-right-6" />
        </Carousel>

        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-2 bg-background/60 backdrop-blur-lg px-6 py-3 rounded-full border border-white/20">
            <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
            <span className="font-semibold text-primary">4.9/5</span>
            <span className="text-muted-foreground">average rating from 500+ industrial partners</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsCarousel;