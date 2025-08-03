import { GraduationCap, BookOpen, Zap } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const About = () => {
  const education = [
    {
      icon: <GraduationCap className="text-primary" size={24} />,
      title: "B.Tech in Electronics & Communication",
      institution: "Current Pursuit",
      description: "Specializing in VLSI design, digital electronics, and embedded systems"
    },
    {
      icon: <BookOpen className="text-primary" size={24} />,
      title: "Diploma in Electronics",
      institution: "Completed",
      description: "Strong foundation in electronic circuits and communication systems"
    },
    {
      icon: <Zap className="text-primary" size={24} />,
      title: "Secondary Education",
      institution: "Completed",
      description: "Mathematics and Science focus with electronics interest"
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Who I Am
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            An aspiring electronics engineer with a passion for innovation and technology
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* About Text */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-foreground">
              My Journey in Electronics
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              I'm Rayudu Yeswanth Chandra Sekhar, a dedicated Electronics and Communication 
              Engineering student with a deep fascination for VLSI design and embedded systems. 
              My journey began with curiosity about how electronic devices work, which led me 
              to pursue formal education in this field.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Through my academic journey, I've developed strong foundations in digital electronics, 
              circuit design, and semiconductor technology. I'm particularly passionate about 
              VLSI design and its applications in modern computing and communication systems.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I believe in continuous learning and hands-on experience. My goal is to contribute 
              to the advancement of semiconductor technology and create innovative solutions 
              that can make a positive impact on society.
            </p>
          </div>

          {/* Education Timeline */}
          <div className="space-y-6">
            {education.map((item, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 p-2 bg-accent rounded-lg">
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-foreground mb-1">
                        {item.title}
                      </h4>
                      <p className="text-primary font-medium mb-2">
                        {item.institution}
                      </p>
                      <p className="text-muted-foreground text-sm">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;