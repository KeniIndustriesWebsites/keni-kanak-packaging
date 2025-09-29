import { HelpCircle } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';

const faqs = [
  {
    question: "What are your manufacturing capabilities and production capacity?",
    answer: "Our state-of-the-art 50,000 sq ft facility features advanced manufacturing lines for bubble wrap, corrugated boxes, packaging tapes, and specialized protective materials. With ISO 9001:2015 certification, we maintain daily production capacity of 10,000+ units across all product lines with 24/7 operational flexibility.",
  },
  {
    question: "Do you offer custom manufacturing and product development services?",
    answer: "Yes! Our dedicated R&D team and custom manufacturing division specialize in developing bespoke packaging solutions. We provide end-to-end services including design consultation, prototype development, custom tooling, and full-scale production for unique packaging requirements.",
  },
  {
    question: "What quality certifications and standards do you maintain?",
    answer: "We maintain ISO 9001:2015 quality management certification with comprehensive quality control systems. Our manufacturing processes comply with BIS standards, export quality norms, and international packaging safety requirements. Every batch undergoes multi-stage quality testing.",
  },
  {
    question: "What are your minimum order quantities for bulk manufacturing?",
    answer: "MOQ varies by product complexity and customization level. Standard products: 1000+ units, Custom manufacturing: 5000+ units, Specialized industrial packaging: As per technical requirements. We offer flexible production scheduling and inventory management for established partners.",
  },
  {
    question: "How do you ensure consistent quality in high-volume production?",
    answer: "Our quality assurance includes automated inspection systems, statistical process control, raw material testing, and final product validation. We maintain batch traceability, implement Six Sigma methodologies, and conduct regular quality audits across all production stages.",
  },
  {
    question: "Do you provide technical consultation and packaging engineering services?",
    answer: "Absolutely! Our technical team offers comprehensive packaging engineering services including material selection, structural design optimization, protection analysis, cost optimization, and regulatory compliance consultation for complex industrial applications.",
  },
  {
    question: "What are your lead times for custom manufacturing projects?",
    answer: "Lead times depend on project complexity: Standard customization: 7-15 days, New product development: 21-45 days, Complex engineering projects: 45-90 days. We provide detailed project timelines and milestone tracking for all manufacturing contracts.",
  },
  {
    question: "Do you offer contract manufacturing and private labeling services?",
    answer: "Yes, we provide comprehensive contract manufacturing services including private labeling, branded packaging production, and OEM manufacturing partnerships. Our facility is equipped to handle complete supply chain integration for manufacturing partners.",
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
            Manufacturing & Technical FAQ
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