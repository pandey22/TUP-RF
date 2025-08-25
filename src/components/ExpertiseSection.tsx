import { Plane, Cpu, Rocket, Navigation, Shield, Zap, Server, Radar, Antenna, Waves, Network } from "lucide-react";

const ExpertiseSection = () => {
const expertiseAreas = [
  {
    icon: Antenna,
    title: "Antenna Design & Optimization",
    description: "Aerospace-grade antenna design for radar and satellite systems."
  },
  {
    icon: Network,
    title: "Signal Integrity & Power Integrity",
    description: "Ensuring performance for high-speed RF circuits."
  },
  {
    icon: Waves,
    title: "Electromagnetic Simulation",
    description: "RF propagation, EMI shielding, and interference analysis."
  },
  {
    icon: Shield,
    title: "RF System Testing & Compliance",
    description: "Validation under DO-160, FCC, and MIL-STD standards."
  },
  {
    icon: Cpu,
    title: "High-Frequency PCB Layout",
    description: "Complex RF boards for avionics and defense systems."
  }
];



  return (
    <section id="expertise" className="py-20 bg-card">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Areas of Our <span className="gradient-text">Expertise</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {expertiseAreas.map((area, index) => {
              const IconComponent = area.icon;
              return (
                <div 
                  key={index}
                  className="flex items-start space-x-4 p-6 aerospace-card hover-lift slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">{area.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{area.description}</p>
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

export default ExpertiseSection;