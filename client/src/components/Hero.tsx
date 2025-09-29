import { Button } from "@/components/ui/button";
import { Phone, MapPin, Clock } from "lucide-react";
// Import custom hero vehicle image - replace with your own
import heroVehicleImage from "@assets/custom_images/hero-vehicle.jpg";

export default function Hero() {
  const handleScheduleService = () => {
    console.log('Schedule service clicked');
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCallNow = () => {
    console.log('Call now clicked');
    window.open('tel:+14355869200');
  };

  return (
    <section className="relative py-16 px-4 bg-gradient-to-br from-background via-muted/20 to-muted/40" id="home">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-semibold text-foreground leading-tight">
                Professional <span className="text-primary">SXS & UTV</span> Service
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Expert maintenance and repair for all makes and models of side-by-sides and UTVs. 
                Serving Iron County, Beaver County, and Washington County from our Enoch, Utah location.
              </p>
            </div>

            {/* Key info cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex items-center space-x-3 p-4 rounded-lg bg-card border border-card-border">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0" />
                <div>
                  <p className="font-medium text-sm text-card-foreground">Located in</p>
                  <p className="text-sm text-muted-foreground">Enoch, Utah</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-4 rounded-lg bg-card border border-card-border">
                <Clock className="h-5 w-5 text-primary flex-shrink-0" />
                <div>
                  <p className="font-medium text-sm text-card-foreground">Quick Service</p>
                  <p className="text-sm text-muted-foreground">Same day available</p>
                </div>
              </div>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Button
                onClick={handleScheduleService}
                size="lg"
                className="flex-1 sm:flex-none bg-action-red text-action-red-foreground hover:bg-action-red/90"
                data-testid="button-schedule-service"
              >
                Schedule Service
              </Button>
              
              <Button
                onClick={handleCallNow}
                variant="outline"
                size="lg"
                className="flex-1 sm:flex-none border-action-red text-action-red hover:bg-action-red hover:text-action-red-foreground"
                data-testid="button-call-now"
              >
                <Phone className="h-4 w-4 mr-2" />
                Call (435) 586-9200
              </Button>
            </div>
          </div>

          {/* Right content - Hero image with overlays */}
          <div className="space-y-6">
            <div className="relative rounded-xl overflow-hidden">
              <img 
                src={heroVehicleImage} 
                alt="SXS UTV off-road vehicle serviced by Absolute Motorsports" 
                className="w-full h-80 object-cover"
                data-testid="img-hero-vehicle"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              
              {/* Floating service highlights */}
              <div className="absolute bottom-6 left-6 right-6 space-y-3">
                <div className="flex items-center space-x-3 p-3 rounded-lg bg-white/95 backdrop-blur-sm border border-white/20">
                  <div className="w-2 h-2 bg-success-green rounded-full"></div>
                  <span className="text-sm font-medium text-gray-800">Expert Utah Terrain Knowledge</span>
                </div>
                
                <div className="flex items-center space-x-3 p-3 rounded-lg bg-white/95 backdrop-blur-sm border border-white/20">
                  <div className="w-2 h-2 bg-action-red rounded-full"></div>
                  <span className="text-sm font-medium text-gray-800">All Makes & Models Serviced</span>
                </div>
                
                <div className="flex items-center space-x-3 p-3 rounded-lg bg-white/95 backdrop-blur-sm border border-white/20">
                  <div className="w-2 h-2 bg-warning-orange rounded-full"></div>
                  <span className="text-sm font-medium text-gray-800">Emergency Service Available</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}