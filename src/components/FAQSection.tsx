import { HelpCircle } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';

const faqs = [
  {
    question: "What types of packaging materials do you offer?",
    answer: "We offer a comprehensive range of packaging materials including bubble wraps, corrugated boxes, packaging tapes, stretch films, courier bags, and custom packaging solutions. All our products are available in various sizes and specifications to meet your specific needs.",
  },
  {
    question: "Do you provide eco-friendly packaging options?",
    answer: "Yes! We're committed to sustainability and offer a wide range of eco-friendly packaging materials made from recycled and biodegradable materials. Our green packaging solutions help reduce environmental impact while maintaining excellent protection for your products.",
  },
  {
    question: "What are your minimum order quantities?",
    answer: "Our minimum order quantities vary by product type. For standard items like bubble wrap and packaging tape, we offer flexible quantities starting from small orders. For bulk purchases and custom packaging, we provide attractive discounts and can accommodate large volume requirements.",
  },
  {
    question: "How fast is your delivery across India?",
    answer: "We provide fast nationwide delivery across India. Standard delivery takes 3-5 business days for most locations, while express delivery options are available for urgent requirements. We work with reliable logistics partners to ensure timely and safe delivery of your orders.",
  },
  {
    question: "Do you offer custom packaging solutions?",
    answer: "Absolutely! We specialize in custom packaging solutions tailored to your specific requirements. Our team can help design and manufacture custom boxes, branded packaging, and specialized protective materials for your unique products and business needs.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept various payment methods including bank transfers, UPI, credit/debit cards, and for established business customers, we also offer credit terms. All transactions are secure and processed through encrypted payment gateways.",
  },
  {
    question: "Can I get samples before placing a bulk order?",
    answer: "Yes, we encourage customers to request samples before placing bulk orders. This helps ensure the packaging materials meet your quality standards and requirements. Contact our sales team to arrange sample delivery for evaluation.",
  },
  {
    question: "Do you provide packaging consultation services?",
    answer: "Yes, our experienced team offers comprehensive packaging consultation services. We can help you choose the right materials, optimize packaging costs, improve product protection, and develop sustainable packaging strategies for your business.",
  }
];

const FAQSection = () => {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge variant="gradient" className="mb-4 animate-glow">
            <HelpCircle className="w-3 h-3 mr-1" />
            FAQ
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 animate-fade-in-up">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-muted-foreground animate-fade-in-up delay-200">
            Get answers to the most common questions about our packaging solutions
          </p>
        </div>

        <div className="animate-fade-in-up delay-400">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-background/60 backdrop-blur-lg border border-white/20 rounded-2xl px-6 shadow-soft hover:shadow-medium transition-all duration-300 hover-lift"
              >
                <AccordionTrigger className="text-left hover:no-underline group py-6">
                  <span className="font-semibold text-primary group-hover:text-accent transition-colors">
                    {faq.question}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-6 pt-0">
                  <div className="border-t border-primary/10 pt-4">
                    <p className="text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="text-center mt-12 animate-fade-in-up delay-600">
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8 glass-effect">
            <h3 className="text-2xl font-bold text-primary mb-4">
              Still have questions?
            </h3>
            <p className="text-muted-foreground mb-6">
              Our packaging experts are here to help you find the perfect solution
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/contact" 
                className="btn-primary hover:scale-105 transition-transform"
              >
                Contact Our Experts
              </a>
              <a 
                href="mailto:tushar@kanakinternational.org" 
                className="btn-success hover:scale-105 transition-transform"
              >
                Email Us Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;