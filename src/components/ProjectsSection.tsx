import { useState } from "react";
import { Building, Rocket, Shield, Plane, RefreshCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const ProjectsSection = () => {
  const projects = [
  {
    icon: Plane,
    client: "Lockheed Martin",
    project: "EMI-Resistant RF Subsystems",
    description: "Lockheed Martin | RF Subsystem for Avionics Platforms",
    fullDetails: {
      problem: "Lockheed Martin needed RF subsystems capable of operating in environments with severe EMI and vibration, ensuring uninterrupted avionics communication under MIL-STD-461 conditions.",
      solution: "Designed and simulated RF circuits using ADS and HFSS, optimized PCB layout for EMI immunity, and validated through lab testing with VNAs and spectrum analyzers. Implemented shielding solutions for critical components.",
      impact: "Delivered EMI-compliant RF subsystems, ensuring reliable avionics performance in harsh defense environments.",
      tools: "HFSS, ADS, MATLAB, VNAs, MIL-STD-461."
    }
  },
  {
    icon: Shield,
    client: "Honeywell",
    project: "High-Frequency Antenna Design for Aerospace",
    description: "Honeywell | Advanced Antenna Design for Aircraft Communication",
    fullDetails: {
      problem: "Honeywell required lightweight, high-gain antennas with optimized radiation patterns for long-range communication systems on commercial aircraft.",
      solution: "Created antenna models in CST Studio Suite, validated through HFSS simulations, and tested prototypes under DO-160 standards. Incorporated advanced dielectric materials for weight reduction.",
      impact: "Enabled stable, high-speed communication across flight ranges, improving passenger connectivity and operational efficiency.",
      tools: "CST Studio Suite, HFSS, ADS, Spectrum Analyzer, DO-160 compliance."
    }
  },
  {
    icon: RefreshCcw,
    client: "L3 Harris",
    project: "RF Signal Integrity Optimization",
    description: "L3 Harris | RF Board Design for Secure Defense Communication",
    fullDetails: {
      problem: "L3 Harris faced signal degradation issues in RF boards for defense-grade communication devices, affecting performance in classified missions.",
      solution: "Conducted signal integrity and power integrity analysis using SIwave and IBIS models. Optimized PCB layout and component placement to reduce cross-talk and insertion loss. Validated performance under MIL-STD-461 EMC testing.",
      impact: "Achieved significant improvement in signal quality, resulting in higher reliability of secure defense communications.",
      tools: "SIwave, HFSS, ADS, Oscilloscopes, MIL-STD compliance."
    }
  },
  {
    icon: Rocket,
    client: "Airbus",
    project: "RF System for Satellite Communication",
    description: "Airbus | High-Performance RF Systems for Satellite Links",
    fullDetails: {
      problem: "Airbus needed RF systems with minimal signal loss and interference for satellite communication, with performance guaranteed under extreme temperature and radiation.",
      solution: "Modeled RF propagation in CST Studio Suite, integrated low-loss components, and validated using VNAs and BER testers. Conducted thermal and vibration analysis to ensure space-readiness.",
      impact: "Delivered high-performance RF subsystems, enabling stable satellite communication and mission-critical data transfer.",
      tools: "CST Studio Suite, HFSS, MATLAB, BER Testers, DO-160 standards."
    }
  }
];

  return (
    <section id="projects" className="py-20 bg-card">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Case Studies & <span className="gradient-text">Outcomes Delivered</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => {
              const IconComponent = project.icon;
              return (
                <div key={index} className="aerospace-card p-8 hover-lift slide-up">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-primary mb-2">{project.client}</h3>
                      <h4 className="text-lg font-semibold mb-3">{project.project}</h4>
                      <p className="text-muted-foreground leading-relaxed mb-4">{project.description}</p>
                      
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                            Read Full Case Study
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle className="text-2xl font-bold gradient-text">
                              {project.client} - {project.project}
                            </DialogTitle>
                          </DialogHeader>
                          <div className="space-y-6 mt-6">
                            <div>
                              <h4 className="text-lg font-semibold text-primary mb-2">Problem</h4>
                              <p className="text-muted-foreground leading-relaxed">{project.fullDetails.problem}</p>
                            </div>
                            <div>
                              <h4 className="text-lg font-semibold text-primary mb-2">Solution</h4>
                              <p className="text-muted-foreground leading-relaxed">{project.fullDetails.solution}</p>
                            </div>
                            <div>
                              <h4 className="text-lg font-semibold text-primary mb-2">Impact</h4>
                              <p className="text-muted-foreground leading-relaxed">{project.fullDetails.impact}</p>
                            </div>
                            <div>
                              <h4 className="text-lg font-semibold text-primary mb-2">Tools & Technologies</h4>
                              <p className="text-muted-foreground leading-relaxed">{project.fullDetails.tools}</p>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;