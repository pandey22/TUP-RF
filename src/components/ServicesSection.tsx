import { Users, Settings, CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              What <span className="gradient-text">We Do</span>
            </h2>
          </div>

         <div className="grid md:grid-cols-2 gap-8">
  {/*{/* On-Demand RF Engineers */}
<div className="aerospace-card p-8 hover-lift slide-up">
  <div className="flex items-center mb-6">
    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
      <Users className="w-6 h-6 text-primary" />
    </div>
    <h3 className="text-2xl font-bold">On-Demand RF Engineers</h3>
  </div>

  <div className="bg-muted p-6 rounded-lg mb-6">
    <p className="text-foreground leading-relaxed">
      Augment your engineering teams with experienced RF engineers who specialize in aerospace and defense applications.
    </p>
  </div>
  <br />

  <div className="space-y-3">
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">Antenna and RF circuit design for aerospace subsystems</span>
    </div>
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">RF layout optimization for low-loss, high-speed performance</span>
    </div>
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">Testing and validation of RF systems under DO-160 and MIL-STD standards</span>
    </div>
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">Root-cause analysis and design fixes for EMI/EMC compliance</span>
    </div>
  </div>
</div>

{/* End-to-End RF Engineering Services */}
<div className="aerospace-card p-8 hover-lift slide-up">
  <div className="flex items-center mb-6">
    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
      <Settings className="w-6 h-6 text-primary" />
    </div>
    <h3 className="text-2xl font-bold">End-to-End RF Engineering Services</h3>
  </div>

  <div className="bg-muted p-6 rounded-lg mb-6">
    <p className="text-foreground leading-relaxed">
      Full-cycle RF design and validation services for aerospace systems.
    </p>
  </div>
  <br />
    <br />
  <div className="space-y-3">
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">Concept-to-production design for RF boards and antenna arrays</span>
    </div>
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">Electromagnetic simulation for radiation and interference control</span>
    </div>
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">Automated RF testing solutions for large-scale projects</span>
    </div>
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">Compliance documentation and certification support</span>
    </div>
  </div>
</div>
</div>

        </div>
      </div>
    </section>
  );
};

export default ServicesSection;