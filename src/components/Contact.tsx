import { Phone, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const { toast } = useToast();

  const handleFormSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    
    const form = event.currentTarget;
    console.log('Form submit triggered, form element:', form);
    
    try {
      const result = await emailjs.sendForm(
        'service_lj9c90k',
        'template_cxfh6zy', 
        form,
        '_8uOX311wsF5uEljb'
      );
      
      console.log('EmailJS result:', result);
      
      toast({
        title: "Message Sent Successfully! ✅",
        description: "Thank you for reaching out. I'll get back to you soon!",
      });
      
      // Safe form reset with null check
      if (form && typeof form.reset === 'function') {
        form.reset();
        console.log('Form reset successfully');
      } else {
        console.error('Form reset failed - form element not available');
      }
      
    } catch (error) {
      console.error('EmailJS error:', error);
      toast({
        title: "Error Sending Message ❌",
        description: "Something went wrong. Please try again or contact me directly.",
        variant: "destructive",
      });
    }
  };

  const contactInfo = [
    {
      icon: <Phone className="text-primary" size={20} />,
      label: "Phone",
      value: "+91 9398052655",
      href: "tel:+919398052655"
    },
    {
      icon: <Linkedin className="text-primary" size={20} />,
      label: "LinkedIn",
      value: "linkedin.com/in/rayudu-yeswanth-chandra-sekhar",
      href: "https://www.linkedin.com/in/rayudu-yeswanth-chandra-sekhar-91192035a"
    },
    {
      icon: <Mail className="text-primary" size={20} />,
      label: "Email",
      value: "ryeswanthbraptcy@gmail.com",
      href: "mailto:ryeswanthbraptcy@gmail.com"
    },
    {
      icon: <MapPin className="text-primary" size={20} />,
      label: "Location",
      value: "India",
      href: null
    }
  ];

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Get in Touch
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to collaborate on exciting VLSI projects or discuss opportunities in electronics
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-card shadow-xl">
            <CardHeader className="text-center pb-8">
              <CardTitle className="text-3xl text-foreground mb-4">
                Let's Connect!
              </CardTitle>
              <p className="text-muted-foreground text-lg">
                I'm always open to discussing new opportunities, collaborations, 
                or simply connecting with fellow electronics enthusiasts.
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-8">
                {/* Contact Information */}
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-foreground mb-4">
                    Contact Information
                  </h3>
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-center space-x-4 p-4 bg-accent rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors duration-300 group">
                      <div className="flex-shrink-0">
                        {info.icon}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium opacity-80">
                          {info.label}
                        </p>
                        {info.href ? (
                          <a 
                            href={info.href}
                            className="font-semibold hover:underline"
                            target={info.href.startsWith('http') ? '_blank' : undefined}
                            rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="font-semibold">{info.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Call to Action */}
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-foreground mb-4">
                    Let's Start a Conversation
                  </h3>
          <div className="space-y-4">
            <p className="text-muted-foreground">
              Whether you're interested in collaborating on Industry 4.0 projects, 
              discussing internship opportunities, or sharing insights about 
              IoT and semiconductor technology, I'd love to hear from you.
            </p>
                    <div className="space-y-3">
                      <Button 
                        className="w-full group" 
                        size="lg"
                        onClick={() => window.open('mailto:ryeswanthbraptcy@gmail.com', '_blank')}
                      >
                        <Mail className="mr-2 group-hover:scale-110 transition-transform duration-300" />
                        Send Email
                      </Button>
                      <Button 
                        variant="outline" 
                        className="w-full group" 
                        size="lg"
                        onClick={() => window.open('https://www.linkedin.com/in/rayudu-yeswanth-chandra-sekhar-91192035a', '_blank')}
                      >
                        <Linkedin className="mr-2 group-hover:scale-110 transition-transform duration-300" />
                        Connect on LinkedIn
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="mt-12">
                <Card className="bg-accent/50">
                  <CardHeader>
                    <CardTitle className="text-2xl text-foreground flex items-center gap-2">
                      <Send className="text-primary" size={24} />
                      Send Me a Message
                    </CardTitle>
                    <p className="text-muted-foreground">
                      Have a project in mind or want to discuss opportunities? I'd love to hear from you!
                    </p>
                  </CardHeader>
                  <CardContent>
                    <form 
                      onSubmit={handleFormSubmit}
                      className="space-y-6"
                    >
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Name *</Label>
                          <Input
                            id="name"
                            name="name"
                            type="text"
                            placeholder="Your Name"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email *</Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="your.email@example.com"
                            required
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="subject">Subject *</Label>
                        <Input
                          id="subject"
                          name="subject"
                          type="text"
                          placeholder="What's this about?"
                          required
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="message">Message *</Label>
                        <Textarea
                          id="message"
                          name="message"
                          placeholder="Tell me about your project, idea, or opportunity..."
                          rows={5}
                          required
                        />
                      </div>
                      
                      <Button 
                        type="submit" 
                        className="w-full group" 
                        size="lg"
                      >
                        <Send className="mr-2 group-hover:scale-110 transition-transform duration-300" />
                        Send Message
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              {/* Additional Message */}
              <div className="mt-8 p-6 bg-primary rounded-lg text-primary-foreground text-center">
                <Send className="mx-auto mb-4" size={32} />
                <h4 className="text-lg font-semibold mb-2">
                  Open to Opportunities
                </h4>
                <p className="text-primary-foreground/90">
                  I'm currently seeking internship opportunities and collaborative 
                  projects in VLSI design and embedded systems. Let's build something amazing together!
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;