import { Award, Clock, Trophy } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';


const Certifications = () => {
  const certifications = [
    {
      title: "Introduction To Industry 4.0 And Industrial Internet Of Things",
      provider: "NPTEL - IIT Kharagpur",
      score: "65%",
      duration: "12 Weeks",
      description: "Comprehensive course covering Industry 4.0 concepts, Industrial Internet of Things (IIoT), smart manufacturing, and digital transformation technologies.",
      skills: ["Industry 4.0", "Industrial IoT", "Smart Manufacturing", "Digital Transformation"],
      year: "2025",
      certificateImage: "/uploads/nptel-certificate.png"
    }
  ];

  return (
    <section id="certifications" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Certified & Committed
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Continuous learning through certified courses and professional development
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {certifications.map((cert, index) => (
            <Card key={index} className="mb-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-gradient-card">
              <CardHeader>
                <div className="flex items-start justify-between flex-wrap gap-4">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-primary rounded-full">
                      <Award className="text-primary-foreground" size={32} />
                    </div>
                    <div>
                      <CardTitle className="text-2xl text-foreground mb-2">
                        {cert.title}
                      </CardTitle>
                      <p className="text-primary font-semibold text-lg">
                        {cert.provider}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col space-y-2">
                    <Badge variant="default" className="flex items-center space-x-1">
                      <Trophy size={14} />
                      <span>{cert.score}</span>
                    </Badge>
                    <Badge variant="secondary" className="flex items-center space-x-1">
                      <Clock size={14} />
                      <span>{cert.duration}</span>
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {cert.description}
                </p>
                <div className="space-y-4">
                  <h4 className="font-semibold text-foreground">Key Learning Areas:</h4>
                  <div className="flex flex-wrap gap-2">
                    {cert.skills.map((skill, skillIndex) => (
                      <Badge key={skillIndex} variant="outline" className="text-sm">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                {/* Certificate Image */}
                <div className="mt-6">
                  <img 
  src={cert.certificateImage} 
  alt={`Certificate - ${cert.title}`} 
  className="w-full max-w-2xl mx-auto rounded-lg shadow-lg border"
/>

                </div>
              </CardContent>
            </Card>
          ))}
          
          {/* Additional Learning Section */}
          <div className="text-center mt-12 p-8 bg-accent rounded-lg">
            <h3 className="text-xl font-semibold text-foreground mb-4">
              Continuous Learning Journey
            </h3>
            <p className="text-muted-foreground mb-4">
              Currently pursuing additional certifications in advanced VLSI design, 
              embedded systems programming, and digital signal processing to enhance 
              my technical expertise and stay updated with industry trends.
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <Badge variant="secondary">Advanced VLSI Design</Badge>
              <Badge variant="secondary">SystemVerilog</Badge>
              <Badge variant="secondary">FPGA Architecture</Badge>
              <Badge variant="secondary">Embedded Systems</Badge>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;