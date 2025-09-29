import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Calendar, MapPin, Clock } from "lucide-react";
import scheduleServiceBg from "@assets/images-11_1759171074556.jpeg";

export default function ScheduleService() {
  const handleScheduleClick = () => {
    // In a real app, this would open a booking form or redirect to scheduling
    window.location.href = "tel:+1-435-586-9200";
  };

  return (
    <section 
      className="py-20 px-4"
      style={{ backgroundColor: 'rgb(224, 199, 166)' }}
    >
      
      {/* Content */}
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h2 
            className="text-4xl md:text-5xl font-bold text-gray-800 mb-6"
            data-testid="heading-schedule-service"
          >
            Schedule Your Service
          </h2>
          <p 
            className="text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed"
            data-testid="text-schedule-description"
          >
            Expert SXS & UTV maintenance and repair services. Get your machine ready for any terrain across Utah's adventure landscape.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Service Info Cards */}
          <div className="space-y-4">
            <Card className="hover-elevate">
              <CardContent className="p-6 flex items-center space-x-4">
                <div className="p-3 bg-action-red/10 rounded-full">
                  <Phone className="w-6 h-6 text-action-red" />
                </div>
                <div>
                  <h3 className="text-card-foreground font-semibold text-lg">Call Today</h3>
                  <p className="text-muted-foreground">(435) 586-9200</p>
                </div>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-6 flex items-center space-x-4">
                <div className="p-3 bg-warning-orange/10 rounded-full">
                  <Clock className="w-6 h-6 text-warning-orange" />
                </div>
                <div>
                  <h3 className="text-card-foreground font-semibold text-lg">Quick Turnaround</h3>
                  <p className="text-muted-foreground">Most services completed same day</p>
                </div>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-6 flex items-center space-x-4">
                <div className="p-3 bg-success-green/10 rounded-full">
                  <MapPin className="w-6 h-6 text-success-green" />
                </div>
                <div>
                  <h3 className="text-card-foreground font-semibold text-lg">Local Service</h3>
                  <p className="text-muted-foreground">Serving Iron, Beaver & Washington Counties</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* CTA Section */}
          <div className="text-center md:text-left">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                Ready to Get Started?
              </h3>
              <p className="text-gray-700 mb-6 text-lg">
                Professional service for all SXS and UTV makes and models. From routine maintenance to complex repairs.
              </p>
              
              <div className="space-y-3">
                <Button 
                  size="lg"
                  className="w-full bg-action-red hover:bg-action-red/90 text-white text-lg py-6"
                  onClick={handleScheduleClick}
                  data-testid="button-schedule-now"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Schedule Service Now
                </Button>
                
                <Button 
                  variant="outline"
                  size="lg"
                  className="w-full text-lg py-6"
                  onClick={() => window.location.href = "tel:+1-435-586-9200"}
                  data-testid="button-call-now"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Call (435) 586-9200
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom accent */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-4 text-gray-600">
            <div className="h-px bg-gray-400 w-16"></div>
            <span className="text-sm font-medium">Professional • Reliable • Local</span>
            <div className="h-px bg-gray-400 w-16"></div>
          </div>
        </div>
      </div>
    </section>
  );
}