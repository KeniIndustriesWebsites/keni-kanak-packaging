import { useState } from 'react';
import { ArrowRight, ArrowLeft, Check, User, Mail, Phone, Package, MessageSquare, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

interface FormData {
  // Step 1: Basic Info
  name: string;
  email: string;
  phone: string;
  company: string;
  
  // Step 2: Requirements
  productType: string;
  quantity: string;
  budget: string;
  timeline: string;
  
  // Step 3: Details
  message: string;
  hearAboutUs: string;
  newsletter: boolean;
}

const ModernContactForm = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    productType: '',
    quantity: '',
    budget: '',
    timeline: '',
    message: '',
    hearAboutUs: '',
    newsletter: true,
  });

  const totalSteps = 3;
  const progressPercentage = (currentStep / totalSteps) * 100;

  const updateFormData = (field: keyof FormData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    // Here you would normally send the data to your backend
    console.log('Form submitted:', formData);
    // For now, just show success state
    setCurrentStep(4); // Success step
  };

  const productTypes = [
    'Bubble Wrap',
    'Corrugated Boxes', 
    'Packaging Tape',
    'Stretch Film',
    'Courier Bags',
    'Custom Packaging',
    'Multiple Products'
  ];

  const quantities = [
    '1-100 units',
    '101-500 units',
    '501-1000 units',
    '1000+ units',
    'Not sure yet'
  ];

  const budgets = [
    'Under ₹10,000',
    '₹10,000 - ₹50,000',
    '₹50,000 - ₹1,00,000',
    '₹1,00,000+',
    'Need consultation'
  ];

  const timelines = [
    'Urgent (within 1 week)',
    '2-4 weeks',
    '1-2 months',
    '2+ months',
    'Flexible'
  ];

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-2">Basic Information</h3>
              <p className="text-muted-foreground">Let's start with your contact details</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) => updateFormData('name', e.target.value)}
                  className="glass-effect border-primary/20 focus:border-primary"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="company">Company Name</Label>
                <Input
                  id="company"
                  placeholder="Your company name"
                  value={formData.company}
                  onChange={(e) => updateFormData('company', e.target.value)}
                  className="glass-effect border-primary/20 focus:border-primary"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@company.com"
                  value={formData.email}
                  onChange={(e) => updateFormData('email', e.target.value)}
                  className="glass-effect border-primary/20 focus:border-primary"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Your phone number"
                  value={formData.phone}
                  onChange={(e) => updateFormData('phone', e.target.value)}
                  className="glass-effect border-primary/20 focus:border-primary"
                />
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-2">Your Requirements</h3>
              <p className="text-muted-foreground">Tell us about your packaging needs</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="productType">Product Type *</Label>
                <Select value={formData.productType} onValueChange={(value) => updateFormData('productType', value)}>
                  <SelectTrigger className="glass-effect border-primary/20 focus:border-primary">
                    <SelectValue placeholder="Select product type" />
                  </SelectTrigger>
                  <SelectContent>
                    {productTypes.map((type) => (
                      <SelectItem key={type} value={type}>{type}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="quantity">Quantity Range</Label>
                <Select value={formData.quantity} onValueChange={(value) => updateFormData('quantity', value)}>
                  <SelectTrigger className="glass-effect border-primary/20 focus:border-primary">
                    <SelectValue placeholder="Select quantity range" />
                  </SelectTrigger>
                  <SelectContent>
                    {quantities.map((qty) => (
                      <SelectItem key={qty} value={qty}>{qty}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="budget">Budget Range</Label>
                <Select value={formData.budget} onValueChange={(value) => updateFormData('budget', value)}>
                  <SelectTrigger className="glass-effect border-primary/20 focus:border-primary">
                    <SelectValue placeholder="Select budget range" />
                  </SelectTrigger>
                  <SelectContent>
                    {budgets.map((budget) => (
                      <SelectItem key={budget} value={budget}>{budget}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="timeline">Timeline</Label>
                <Select value={formData.timeline} onValueChange={(value) => updateFormData('timeline', value)}>
                  <SelectTrigger className="glass-effect border-primary/20 focus:border-primary">
                    <SelectValue placeholder="When do you need this?" />
                  </SelectTrigger>
                  <SelectContent>
                    {timelines.map((timeline) => (
                      <SelectItem key={timeline} value={timeline}>{timeline}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-2">Additional Details</h3>
              <p className="text-muted-foreground">Any specific requirements or questions?</p>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  placeholder="Tell us more about your specific requirements, questions, or any other details..."
                  value={formData.message}
                  onChange={(e) => updateFormData('message', e.target.value)}
                  className="glass-effect border-primary/20 focus:border-primary min-h-[120px]"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="hearAboutUs">How did you hear about us?</Label>
                <Select value={formData.hearAboutUs} onValueChange={(value) => updateFormData('hearAboutUs', value)}>
                  <SelectTrigger className="glass-effect border-primary/20 focus:border-primary">
                    <SelectValue placeholder="Please select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="google">Google Search</SelectItem>
                    <SelectItem value="social">Social Media</SelectItem>
                    <SelectItem value="referral">Referral</SelectItem>
                    <SelectItem value="existing">Existing Customer</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="newsletter"
                  checked={formData.newsletter}
                  onCheckedChange={(checked) => updateFormData('newsletter', checked as boolean)}
                />
                <Label htmlFor="newsletter" className="text-sm">
                  I'd like to receive updates about new products and special offers
                </Label>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="text-center space-y-6">
            <div className="w-20 h-20 bg-gradient-to-r from-success to-success/80 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
              <Check className="h-10 w-10 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-primary mb-4">Thank You!</h3>
            <p className="text-xl text-muted-foreground mb-6">
              Your quote request has been submitted successfully.
            </p>
            <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-6 glass-effect">
              <p className="text-muted-foreground mb-4">
                Our packaging experts will review your requirements and get back to you within 24 hours.
              </p>
              <p className="text-sm text-muted-foreground">
                Reference ID: #{Math.random().toString(36).substr(2, 9).toUpperCase()}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
              <Button 
                onClick={() => {setCurrentStep(1); setFormData({
                  name: '', email: '', phone: '', company: '', productType: '', quantity: '', 
                  budget: '', timeline: '', message: '', hearAboutUs: '', newsletter: true
                })}}
                variant="outline"
                className="glass-effect"
              >
                Submit Another Request
              </Button>
              <Button 
                onClick={() => window.location.href = '/products'}
                className="btn-primary"
              >
                Browse Products
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  if (currentStep === 4) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-background/60 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-strong">
          {renderStep()}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-background/60 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-strong">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <Badge variant="gradient" className="animate-glow">
              Step {currentStep} of {totalSteps}
            </Badge>
            <span className="text-sm text-muted-foreground">{Math.round(progressPercentage)}% Complete</span>
          </div>
          <Progress value={progressPercentage} className="h-2" />
        </div>

        {/* Form Content */}
        {renderStep()}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8 pt-6 border-t border-primary/10">
          <Button
            onClick={prevStep}
            disabled={currentStep === 1}
            variant="outline"
            className="glass-effect"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Previous
          </Button>

          {currentStep === totalSteps ? (
            <Button
              onClick={handleSubmit}
              className="btn-primary hover:scale-105 transition-transform"
            >
              <Send className="h-4 w-4 mr-2" />
              Submit Request
            </Button>
          ) : (
            <Button
              onClick={nextStep}
              className="btn-primary hover:scale-105 transition-transform"
            >
              Next
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ModernContactForm;