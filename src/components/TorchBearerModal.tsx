import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { X, Mail, Phone, MapPin, Globe, Send, Zap } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface TorchBearerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TorchBearerModal: React.FC<TorchBearerModalProps> = ({ isOpen, onClose }) => {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend or email service
    toast({
      title: "Message Sent!",
      description: "Thank you for contacting TORCH BEARER. We'll get back to you soon!",
    });
    setContactForm({ name: '', email: '', subject: '', message: '' });
    onClose();
  };

  const subCompanies = [
    { name: "TB Academy", description: "Tech learning and value-based education", email: "tbacademyofficial@gmail.com" },
    { name: "Torchvia Solutions", description: "Automation and software products", email: "tbdigital.official@gmail.com" },
    { name: "TB Digital", description: "Digital marketing and brand building", email: "tbdigital.official@gmail.com" },
    { name: "TB Robotics", description: "Coming soon...", email: "Coming soon" }
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-background/95 backdrop-blur-lg border border-primary/20 shadow-2xl">
        <DialogHeader className="relative">
          <button 
            onClick={onClose}
            className="absolute -top-2 -right-2 p-2 rounded-full bg-destructive/10 hover:bg-destructive/20 transition-colors"
          >
            <X size={20} className="text-destructive" />
          </button>
          
          <div className="text-center space-y-4 pt-4">
            <div className="flex items-center justify-center space-x-2">
              <img 
                src="/TB-uploads/098aaa6c-5209-4c02-9e8f-b1912bb18d42.png" 
                alt="TORCH BEARER Logo" 
                className="w-10 h-10"
              />
              <DialogTitle className="text-3xl md:text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent">
                TORCH BEARER
              </DialogTitle>
              <Zap className="text-primary animate-pulse" size={28} />
            </div>
            <DialogDescription className="text-lg text-muted-foreground">
              Lightning the Future, Transforming the World
            </DialogDescription>
          </div>
        </DialogHeader>

        <div className="space-y-8 py-6">
          {/* About Section */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-foreground flex items-center">
              <img 
                src="/TB-uploads/098aaa6c-5209-4c02-9e8f-b1912bb18d42.png" 
                alt="TORCH BEARER Logo" 
                className="w-6 h-6 mr-2"
              />
              About Us
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              TORCH BEARER is an innovation ecosystem founded by visionary student entrepreneur 
              <span className="font-semibold text-primary"> Ganisetti Veera Venkata Satyanarayana (Satish)</span>. 
              Our mission is to build futuristic tech solutions in education, automation, digital marketing, and robotics.
            </p>
            
            {/* Sub-companies */}
            <div className="grid md:grid-cols-2 gap-4">
              {subCompanies.map((company, index) => (
                <div key={index} className="p-4 rounded-lg bg-accent/50 border border-primary/10 hover:border-primary/30 transition-colors">
                  <h4 className="font-semibold text-foreground mb-2">{company.name}</h4>
                  <p className="text-sm text-muted-foreground mb-2">{company.description}</p>
                  <p className="text-xs text-primary">{company.email}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-foreground flex items-center">
              <Mail className="mr-2 text-primary" size={24} />
              Contact Information
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-foreground">👤 Founder & CEO</h4>
                  <p className="text-muted-foreground">Ganisetti Veera Venkata Satyanarayana (Satish)</p>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Phone size={16} className="text-primary" />
                    <span className="text-muted-foreground">+91 6303987443</span>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Mail size={16} className="text-primary" />
                    <div className="text-sm text-muted-foreground">
                      <p>ganisettisatish34@gmail.com</p>
                      <p>torchbearer.startup@gmail.com</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <MapPin size={16} className="text-primary" />
                    <div className="text-sm text-muted-foreground">
                      <p>Golagabathula Street,</p>
                      <p>Yanam – 533464, India</p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Globe size={16} className="text-primary" />
                    <a href="https://thetorchbearer.xyz" target="_blank" rel="noopener noreferrer" 
                       className="text-primary hover:underline">
                      thetorchbearer.xyz
                    </a>
                  </div>
                </div>
                
                <div className="space-y-1 text-xs text-muted-foreground">
                  <p><strong>Personal:</strong> satish.torchbearer@gmail.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="space-y-6 bg-accent/30 p-6 rounded-lg border border-primary/10">
            <h3 className="text-xl font-semibold text-foreground flex items-center">
              <Send className="mr-2 text-primary" size={20} />
              📬 Contact TORCH BEARER
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <Input
                  placeholder="Your Name"
                  value={contactForm.name}
                  onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                  required
                />
                <Input
                  type="email"
                  placeholder="Your Email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                  required
                />
              </div>
              <Input
                placeholder="Subject"
                value={contactForm.subject}
                onChange={(e) => setContactForm({...contactForm, subject: e.target.value})}
                required
              />
              <Textarea
                placeholder="Your Message"
                value={contactForm.message}
                onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                rows={4}
                required
              />
              <Button type="submit" className="w-full" variant="hero">
                <Send size={16} className="mr-2" />
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TorchBearerModal;