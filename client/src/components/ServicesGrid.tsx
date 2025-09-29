import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { 
  Wrench, 
  Settings, 
  Zap, 
  Droplets, 
  Shield, 
  Gauge, 
  Battery, 
  Truck,
  RotateCcw,
  Gavel,
  Wind,
  CheckCircle
} from "lucide-react";
import servicesBackground from "@assets/custom_images/services-background.jpg";

interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
}

const services: Service[] = [
  {
    id: "oil-change",
    title: "Oil & Filter Changes",
    description: "Regular maintenance to keep your engine running smoothly with manufacturer-specified oils and filters.",
    icon: Droplets
  },
  {
    id: "tune-up",
    title: "Complete Tune-Ups",
    description: "Full service including fluid changes, lubrication, adjustments, and performance optimization.",
    icon: Settings
  },
  {
    id: "engine-rebuild",
    title: "Engine Rebuilds",
    description: "Top-end and complete engine rebuilds with quality parts and precision workmanship.",
    icon: RotateCcw
  },
  {
    id: "accessory-install",
    title: "Accessory Installation",
    description: "Professional installation of winches, plow kits, skid plates, hitches, and more.",
    icon: Gavel
  },
  {
    id: "electrical",
    title: "Electrical Diagnostics",
    description: "Advanced diagnostic equipment to troubleshoot and repair electrical system issues.",
    icon: Zap
  },
  {
    id: "battery",
    title: "Battery Service",
    description: "Battery testing, replacement, and charging system diagnostics and repair.",
    icon: Battery
  },
  {
    id: "brake-service",
    title: "Brake Service",
    description: "Complete brake system inspection, pad replacement, and hydraulic system service.",
    icon: Shield
  },
  {
    id: "suspension",
    title: "Suspension & Steering",
    description: "Suspension component replacement, alignment, and steering system service.",
    icon: Gauge
  },
  {
    id: "cooling-system",
    title: "Cooling System",
    description: "Radiator flush and fill, thermostat replacement, and cooling system repairs.",
    icon: Wind
  },
  {
    id: "tire-service",
    title: "Tire Installation & Repair",
    description: "Professional tire mounting, balancing, and repair services for all terrain types.",
    icon: Truck
  },
  {
    id: "preseason",
    title: "Pre-Season Inspection",
    description: "Comprehensive inspection to prepare your vehicle for the riding season ahead.",
    icon: CheckCircle
  },
  {
    id: "emergency",
    title: "Emergency Service",
    description: "Emergency pickup and roadside assistance within our service area coverage.",
    icon: Wrench
  }
];

export default function ServicesGrid() {
  const handleServiceClick = (serviceId: string, serviceTitle: string) => {
    console.log(`Service clicked: ${serviceTitle} (${serviceId})`);
  };

  return (
    <section 
      className="relative py-16 px-4 bg-cover bg-center bg-no-repeat" 
      style={{ 
        backgroundImage: `url(${servicesBackground})`,
        filter: 'blur(0px)'
      }}
      id="services"
    >
      {/* Background blur and overlay */}
      <div className="absolute inset-0" style={{ 
        backgroundImage: `url(${servicesBackground})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        filter: 'blur(2px)'
      }}></div>
      <div className="absolute inset-0 bg-background/85"></div>
      
      <div className="relative z-10 container mx-auto max-w-6xl">
        {/* Section header */}
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl font-semibold text-foreground">
            Complete SXS & UTV Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            From routine maintenance to major repairs, we provide comprehensive service 
            for all makes and models of side-by-sides and utility vehicles.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <Card 
                key={service.id} 
                className="hover-elevate cursor-pointer transition-all duration-200"
                onClick={() => handleServiceClick(service.id, service.title)}
                data-testid={`card-service-${service.id}`}
              >
                <CardHeader className="pb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-lg bg-action-red/10">
                      <IconComponent className="h-5 w-5 text-action-red" />
                    </div>
                    <CardTitle className="text-base text-card-foreground">
                      {service.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12 p-8 rounded-lg bg-muted/40">
          <h3 className="text-xl font-medium text-foreground mb-2">
            Don't see what you need?
          </h3>
          <p className="text-muted-foreground mb-4">
            We service all aspects of SXS and UTV maintenance and repair. 
            Contact us to discuss your specific needs.
          </p>
          <a 
            href="#contact" 
            className="text-action-red hover:underline font-medium"
            data-testid="link-custom-service"
          >
            Get a custom quote →
          </a>
        </div>
      </div>
    </section>
  );
}