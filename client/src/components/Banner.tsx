import { Button } from "@/components/ui/button";
import { Phone, MapPin, Clock } from "lucide-react";
import bannerBackground from "@assets/custom_images/banner-background.jpg";
import serviceAreaMap from "@assets/custom_images/service-area-map.jpg";

export default function Banner() {
  const handleScheduleService = () => {
    console.log('Schedule service clicked');
  };

  const handleCallNow = () => {
    window.location.href = 'tel:(435) 586-9200';
  };

  return (
    <section 
      className="relative py-16 px-4 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bannerBackground})` }}
      data-testid="banner-section"
    >
      {/* Lighter overlay for text visibility while showing more of the background image */}
      <div className="absolute inset-0 bg-black/40"></div>
      
      {/* Banner content */}
      <div className="relative z-10">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left content - Main messaging */}
            <div className="space-y-6 text-center lg:text-left">
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-5xl font-bold text-white leading-tight" data-testid="text-main-heading">
                  Professional SXS & UTV Service
                </h1>
                <p className="text-xl text-white/90 font-medium" data-testid="text-company-name">
                  Absolute Motorsports • Enoch, Utah
                </p>
                <p className="text-lg text-white/80 max-w-2xl" data-testid="text-description">
                  Expert maintenance, repairs, and custom installations for all makes and models. 
                  Serving Iron County, Beaver County, and Washington County with professional 
                  service you can trust.
                </p>
              </div>

              {/* Contact info */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <div className="flex items-center justify-center lg:justify-start gap-2">
                  <Phone className="w-5 h-5 text-white" />
                  <span className="text-white font-medium text-lg" data-testid="text-phone">
                    (435) 586-9200
                  </span>
                </div>
                
                <div className="flex items-center justify-center lg:justify-start gap-2">
                  <MapPin className="w-5 h-5 text-white" />
                  <span className="text-white font-medium" data-testid="text-location">
                    Iron County, Utah
                  </span>
                </div>
                
                <div className="flex items-center justify-center lg:justify-start gap-2">
                  <Clock className="w-5 h-5 text-white" />
                  <span className="text-white font-medium" data-testid="text-hours">
                    Mon-Fri: 8AM-6PM | Sat: 8AM-4PM
                  </span>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button
                  onClick={handleScheduleService}
                  size="lg"
                  className="bg-action-red hover:bg-action-red/90 text-action-red-foreground px-8"
                  data-testid="button-schedule"
                >
                  Schedule Service
                </Button>
                <Button
                  onClick={handleCallNow}
                  variant="outline"
                  size="lg"
                  className="border-white text-white hover:bg-white hover:text-gray-900 px-8 backdrop-blur-sm bg-white/10"
                  data-testid="button-call"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Call Now
                </Button>
              </div>
            </div>

            {/* Right content - Service area map with overlays */}
            <div className="space-y-6">
              <div className="relative rounded-xl overflow-hidden">
                <img 
                  src={serviceAreaMap} 
                  alt="Utah service area map showing Iron County, Beaver County, and Washington County" 
                  className="w-full h-80 object-cover"
                  data-testid="img-service-area-map"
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
      </div>
    </section>
  );
}