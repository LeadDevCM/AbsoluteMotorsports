import { Button } from "@/components/ui/button";
import { Phone, MapPin, Clock } from "lucide-react";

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

          {/* Right content - Service highlights */}
          <div className="space-y-6">
            <div className="grid gap-4">
              <div className="p-6 rounded-lg bg-card border border-card-border hover-elevate">
                <h3 className="font-medium text-card-foreground mb-2">All Makes & Models</h3>
                <p className="text-sm text-muted-foreground">
                  Polaris, Can-Am, Kawasaki, Honda, Yamaha, and more
                </p>
              </div>
              
              <div className="p-6 rounded-lg bg-card border border-card-border hover-elevate">
                <h3 className="font-medium text-card-foreground mb-2">Complete Service</h3>
                <p className="text-sm text-muted-foreground">
                  From routine maintenance to major repairs and custom installations
                </p>
              </div>
              
              <div className="p-6 rounded-lg bg-card border border-card-border hover-elevate">
                <h3 className="font-medium text-card-foreground mb-2">Local Experts</h3>
                <p className="text-sm text-muted-foreground">
                  Utah terrain specialists serving three counties
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}