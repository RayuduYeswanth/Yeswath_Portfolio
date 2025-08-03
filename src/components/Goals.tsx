import { Target, Lightbulb, Rocket, BookOpen } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const Goals = () => {
  const goals = [
    {
      icon: <Target className="text-primary" size={24} />,
      title: "Master VLSI Design",
      description: "Deepen expertise in advanced VLSI design methodologies, including low-power design, high-speed circuits, and nanoscale technologies.",
      timeline: "Next 2 Years"
    },
    {
      icon: <Lightbulb className="text-primary" size={24} />,
      title: "Industry Experience",
      description: "Gain hands-on experience through internships and projects at leading semiconductor companies to understand real-world applications.",
      timeline: "Ongoing"
    },
    {
      icon: <Rocket className="text-primary" size={24} />,
      title: "Innovation in Semiconductors",
      description: "Contribute to breakthrough innovations in semiconductor technology, focusing on AI acceleration and IoT applications.",
      timeline: "Long-term Vision"
    },
    {
      icon: <BookOpen className="text-primary" size={24} />,
      title: "Advanced Certifications",
      description: "Complete specialized certifications in SystemVerilog, UVM, and advanced FPGA programming to enhance technical credentials.",
      timeline: "Next Year"
    }
  ];

  const learningTools = [
    "Advanced SystemVerilog",
    "UVM Methodology",
    "Physical Design",
    "Low Power Design",
    "High-Level Synthesis",
    "AI/ML Hardware Acceleration"
  ];

  return (
    <section id="goals" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            My Roadmap
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Charting the course for excellence in VLSI design and semiconductor innovation
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {goals.map((goal, index) => (
            <Card key={index} className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-card">
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-accent rounded-full">
                    {goal.icon}
                  </div>
                  <div>
                    <CardTitle className="text-xl text-foreground">
                      {goal.title}
                    </CardTitle>
                    <p className="text-primary font-medium text-sm">
                      {goal.timeline}
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {goal.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Learning Section */}
        <div className="max-w-4xl mx-auto">
          <Card className="bg-primary text-primary-foreground">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl mb-4">
                Currently Learning & Exploring
              </CardTitle>
              <p className="text-primary-foreground/80">
                Expanding my knowledge in cutting-edge technologies and methodologies
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {learningTools.map((tool, index) => (
                  <div 
                    key={index}
                    className="bg-primary-foreground/10 backdrop-blur-sm px-4 py-3 rounded-lg text-center font-medium hover:bg-primary-foreground/20 transition-colors duration-300"
                  >
                    {tool}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Aspirations */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-semibold text-foreground mb-6">
            Long-term Aspirations
          </h3>
          <div className="max-w-3xl mx-auto space-y-4 text-muted-foreground">
            <p className="leading-relaxed">
              To become a leading VLSI design engineer who contributes to revolutionary 
              advancements in semiconductor technology, particularly in areas of AI acceleration, 
              quantum computing, and sustainable electronics.
            </p>
            <p className="leading-relaxed">
              I envision myself working on next-generation processor architectures and 
              pioneering new methodologies that bridge the gap between theoretical research 
              and practical implementation in the semiconductor industry.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Goals;