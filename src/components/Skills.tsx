import { Cpu, Code, Wrench, Zap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const Skills = () => {
  const skillCategories = [
    {
      icon: <Cpu className="text-primary" size={32} />,
      title: "VLSI Design",
      skills: [
        "Digital Circuit Design",
        "Verilog HDL",
        "VHDL",
        "FPGA Programming",
        "Logic Synthesis",
        "Timing Analysis"
      ]
    },
    {
      icon: <Zap className="text-primary" size={32} />,
      title: "Embedded Systems",
      skills: [
        "Microcontrollers",
        "Arduino Programming",
        "Raspberry Pi",
        "IoT Development",
        "Sensor Integration",
        "Real-time Systems"
      ]
    },
    {
      icon: <Wrench className="text-primary" size={32} />,
      title: "Electronics",
      skills: [
        "Analog Circuit Design",
        "PCB Design",
        "Signal Processing",
        "Communication Systems",
        "Power Electronics",
        "RF Engineering"
      ]
    },
    {
      icon: <Code className="text-primary" size={32} />,
      title: "Programming",
      skills: [
        "C/C++",
        "Python",
        "MATLAB",
        "Assembly Language",
        "Embedded C",
        "SystemVerilog"
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Tools I Use
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Technical expertise across VLSI design, embedded systems, and digital electronics
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-gradient-card"
            >
              <CardHeader className="text-center pb-4">
                <div className="flex justify-center mb-4 p-3 bg-accent rounded-full w-fit mx-auto group-hover:scale-110 transition-transform duration-300">
                  {category.icon}
                </div>
                <CardTitle className="text-xl font-semibold text-foreground">
                  {category.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {category.skills.map((skill, skillIndex) => (
                    <div 
                      key={skillIndex}
                      className="text-sm text-muted-foreground bg-secondary/50 px-3 py-2 rounded-lg text-center hover:bg-primary hover:text-primary-foreground transition-colors duration-300 cursor-default"
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;