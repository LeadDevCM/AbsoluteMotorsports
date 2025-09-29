import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { MapPin, Clock, Truck } from "lucide-react";
import serviceAreaMap from "@assets/custom_images/service-area-map.jpg";

interface County {
  name: string;
  cities: string[];
  driveTime: string;
}

const serviceAreas: County[] = [
  {
    name: "Iron County",
    cities: ["Cedar City", "Enoch", "Parowan", "Brian Head", "Kanarraville"],
    driveTime: "5-25 min"
  },
  {
    name: "Washington County", 
    cities: ["St. George", "Hurricane", "Ivins", "Santa Clara", "Washington"],
    driveTime: "45-60 min"
  },
  {
    name: "Beaver County",
    cities: ["Beaver", "Milford", "Minersville", "Frisco", "Newhouse"],
    driveTime: "30-60 min"
  }
];

export default function ServiceAreas() {
  const handleAreaClick = (countyName: string) => {
    console.log(`Service area clicked: ${countyName}`);
  };

  return (
    <section 
      className="relative py-16 px-4 bg-cover bg-center bg-no-repeat" 
      style={{ backgroundImage: `url(${serviceAreaMap})` }}
      id="areas"
    >
      {/* Dark overlay for text visibility */}
      <div className="absolute inset-0 bg-black/70"></div>
      <div className="relative container mx-auto max-w-6xl">
        {/* Section header */}
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl font-semibold text-white">
            Service Areas
          </h2>
          <p className="text-lg text-white/90 max-w-3xl mx-auto">
            Based in Enoch, Utah, we proudly serve customers across three counties 
            with reliable pickup and delivery services available.
          </p>
        </div>

        {/* Service areas grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {serviceAreas.map((area) => (
            <Card 
              key={area.name}
              className="hover-elevate cursor-pointer bg-white/95 backdrop-blur-sm border-white/20"
              onClick={() => handleAreaClick(area.name)}
              data-testid={`card-area-${area.name.toLowerCase().replace(' ', '-')}`}
            >
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center space-x-2 text-card-foreground">
                  <MapPin className="h-5 w-5 text-success-green" />
                  <span>{area.name}</span>
                </CardTitle>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4 text-warning-orange" />
                  <span data-testid={`text-drive-time-${area.name.toLowerCase().replace(' ', '-')}`}>
                    {area.driveTime} from Enoch
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-card-foreground">Major Cities:</p>
                  <div className="flex flex-wrap gap-1">
                    {area.cities.map((city) => (
                      <span 
                        key={city}
                        className="px-2 py-1 text-xs bg-muted rounded text-muted-foreground"
                        data-testid={`badge-city-${city.toLowerCase().replace(' ', '-')}`}
                      >
                        {city}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Service options */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-lg bg-white/95 backdrop-blur-sm border border-white/20">
            <div className="flex items-start space-x-4">
              <div className="p-2 rounded-lg bg-action-red/10 flex-shrink-0">
                <Truck className="h-5 w-5 text-action-red" />
              </div>
              <div>
                <h3 className="font-medium text-gray-800 mb-2">Pickup & Delivery</h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  We offer convenient pickup and delivery service throughout our coverage areas. 
                  Schedule ahead or call for emergency pickup when your vehicle breaks down.
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-lg bg-white/95 backdrop-blur-sm border border-white/20">
            <div className="flex items-start space-x-4">
              <div className="p-2 rounded-lg bg-success-green/10 flex-shrink-0">
                <MapPin className="h-5 w-5 text-success-green" />
              </div>
              <div>
                <h3 className="font-medium text-gray-800 mb-2">Shop Location</h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Centrally located in Enoch, Utah for easy access from all service areas. 
                  Modern facility equipped with the latest diagnostic and repair equipment.
                </p>
                <p className="text-sm text-action-red font-medium mt-2" data-testid="text-shop-address">
                  123 Service Center Dr, Enoch, UT 84721
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}