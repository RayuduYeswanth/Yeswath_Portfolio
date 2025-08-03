import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
// Make sure your logo is copied into your project's /public/uploads folder:
// public/uploads/torch-bearer-logo.png
const torchBearerLogo = '/uploads/torch-bearer-logo.png';


const FloatingTorchBearerBar = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isContactFormOpen, setIsContactFormOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('https://script.google.com/macros/s/AKfycbxJmCsLpldmLtk0qL7f1exKxPV5As-QrHcyBbP_gghHtJhN58CCjV5IIJDEj-aK0GW0sA/exec', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          source: 'TORCH BEARER Contact'
        })
      });

      if (response.ok) {
        toast({
          title: "Message Sent!",
          description: "Thanks for reaching out to TORCH BEARER. We'll get back to you soon!",
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
        setIsContactFormOpen(false);
      } else {
        throw new Error('Failed to submit');
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <>
      {/* Floating Bar */}
      <div className="fixed bottom-6 left-6 z-50">
        <Button
          onClick={() => setIsModalOpen(true)}
          className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 animate-pulse shadow-elegant"
          size="lg"
        >
          <img 
            src={torchBearerLogo} 
            alt="TORCH BEARER Logo" 
            className="w-8 h-8 mr-2"
          />
          TORCH BEARER ⚡
        </Button>
      </div>

      {/* Main Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto backdrop-blur-md bg-background/95 border border-border/50">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <DialogTitle className="text-2xl font-bold text-primary flex items-center">
                <img 
                  src={torchBearerLogo} 
                  alt="TORCH BEARER Logo" 
                  className="w-8 h-8 mr-3"
                />
                TORCH BEARER ⚡
              </DialogTitle>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsModalOpen(false)}
                className="h-8 w-8"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-lg font-semibold text-foreground">
              Lightning the Future, Transforming the World
            </p>
          </DialogHeader>

          <div className="space-y-6">
            {/* About Section */}
            <div>
              <p className="text-muted-foreground leading-relaxed">
                TORCH BEARER is a visionary tech ecosystem founded by student entrepreneur{' '}
                <span className="text-primary font-semibold">Ganisetti Veera Venkata Satyanarayana (Satish)</span>.
                Our mission is to develop future-ready innovations in education, automation, robotics, and digital branding.
              </p>
            </div>

            {/* Divisions */}
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3">🌐 Divisions</h3>
              <div className="space-y-2">
                <div className="p-3 rounded-lg bg-muted/50">
                  <div className="font-medium text-primary">TB Academy</div>
                  <div className="text-sm text-muted-foreground">Empowering students with futuristic education</div>
                </div>
                <div className="p-3 rounded-lg bg-muted/50">
                  <div className="font-medium text-primary">Torchvia Solutions</div>
                  <div className="text-sm text-muted-foreground">Project development and software innovation</div>
                </div>
                <div className="p-3 rounded-lg bg-muted/50">
                  <div className="font-medium text-primary">TB Digital</div>
                  <div className="text-sm text-muted-foreground">Brand marketing & digital transformation</div>
                </div>
                <div className="p-3 rounded-lg bg-muted/50">
                  <div className="font-medium text-primary">TB Robotics</div>
                  <div className="text-sm text-muted-foreground">Next-gen robotics lab (Coming soon)</div>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3">📞 Contact Information</h3>
              <div className="space-y-2 text-sm">
                <div><strong>Founder & CEO:</strong> G. V. V. Satyanarayana (Satish)</div>
                <div><strong>Phone:</strong> +91 6303987443</div>
                <div><strong>Email:</strong> ganisettisatish34@gmail.com</div>
                <div><strong>Email:</strong> torchbearer.startup@gmail.com</div>
                <div><strong>Website:</strong> <a href="https://thetorchbearer.xyz" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">thetorchbearer.xyz</a></div>
              </div>
            </div>

            {/* Sub-brand Emails */}
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3">📧 Sub-brand Contacts</h3>
              <div className="space-y-1 text-sm text-muted-foreground">
                <div><strong>TB Academy:</strong> tbacademyofficial@gmail.com</div>
                <div><strong>TB Digital:</strong> tbdigital.official@gmail.com</div>
                <div><strong>Personal:</strong> satish.torchbearer@gmail.com</div>
              </div>
            </div>

            {/* Contact Button */}
            <div className="pt-4">
              <Button 
                onClick={() => setIsContactFormOpen(true)}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300"
                size="lg"
              >
                📬 Contact TORCH BEARER
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Contact Form Modal */}
      <Dialog open={isContactFormOpen} onOpenChange={setIsContactFormOpen}>
        <DialogContent className="max-w-md backdrop-blur-md bg-background/95 border border-border/50">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-primary">Contact TORCH BEARER</DialogTitle>
          </DialogHeader>

          <form onSubmit={handleContactSubmit} className="space-y-4">
            <div>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleInputChange}
                required
                rows={4}
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              ></textarea>
            </div>
            <Button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default FloatingTorchBearerBar;