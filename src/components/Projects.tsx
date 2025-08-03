import { ExternalLink, Github, Cpu, Microchip, Zap, Settings, Radio, Brain } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const Projects = () => {
  const projects = [
    {
      icon: <Cpu className="text-primary" size={24} />,
      title: "32-bit RISC Processor Design",
      description: "Complete design and implementation of a 32-bit RISC processor using Verilog HDL with pipeline architecture, cache memory, and advanced instruction set.",
      technologies: ["Verilog", "FPGA", "Vivado", "ModelSim"],
      category: "Major Project",
      isMajor: true
    },
    {
      icon: <Microchip className="text-primary" size={24} />,
      title: "IoT-based Smart Home System",
      description: "Developed an embedded system for home automation using ESP32, integrating multiple sensors and wireless communication protocols.",
      technologies: ["Arduino", "ESP32", "IoT", "Sensors"],
      category: "Embedded"
    },
    {
      icon: <Zap className="text-primary" size={24} />,
      title: "Digital Signal Processing Filter",
      description: "Implemented FIR and IIR filters in MATLAB and hardware using FPGA for real-time audio signal processing applications.",
      technologies: ["MATLAB", "FPGA", "DSP", "Verilog"],
      category: "Signal Processing"
    },
    {
      icon: <Settings className="text-primary" size={24} />,
      title: "PCB Design for Motor Controller",
      description: "Designed and fabricated PCB for brushless DC motor controller with integrated power management and control circuits.",
      technologies: ["KiCad", "PCB Design", "Power Electronics"],
      category: "Hardware"
    },
    {
      icon: <Radio className="text-primary" size={24} />,
      title: "RF Communication Module",
      description: "Developed wireless communication system using RF modules for long-range data transmission in industrial applications.",
      technologies: ["RF Design", "Antenna", "Communication"],
      category: "RF/Communication"
    },
    {
      icon: <Brain className="text-primary" size={24} />,
      title: "Machine Learning on FPGA",
      description: "Implemented neural network inference accelerator on FPGA for edge computing applications with optimized hardware architecture.",
      technologies: ["FPGA", "ML", "HLS", "Optimization"],
      category: "AI/ML"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            My Work in Action
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Hands-on projects showcasing expertise in VLSI design, embedded systems, and digital electronics
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={index} 
              className={`group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 ${
                project.isMajor ? 'md:col-span-2 lg:col-span-3 bg-gradient-hero text-primary-foreground' : 'bg-card'
              }`}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${project.isMajor ? 'bg-primary-foreground/20' : 'bg-accent'}`}>
                      {project.icon}
                    </div>
                    <div>
                      <Badge variant="secondary" className="mb-2">
                        {project.category}
                      </Badge>
                      <CardTitle className={`text-xl ${project.isMajor ? 'text-primary-foreground' : 'text-foreground'}`}>
                        {project.title}
                      </CardTitle>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <Github size={16} />
                    </Button>
                    <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <ExternalLink size={16} />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className={`mb-4 ${project.isMajor ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                  {project.description}
                </CardDescription>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge 
                      key={techIndex} 
                      variant={project.isMajor ? "secondary" : "outline"}
                      className="text-xs"
                    >
                      {tech}
                    </Badge>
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

export default Projects;