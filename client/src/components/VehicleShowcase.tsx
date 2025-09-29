import { Card, CardContent } from "@/components/ui/card";
// Import custom vehicle images - replace these with your own images
import canamImage1 from "@assets/custom_images/canam-1.jpg";
import canamImage2 from "@assets/custom_images/canam-2.jpg";  
import hondaImage1 from "@assets/custom_images/honda-1.jpg";
import hondaImage2 from "@assets/custom_images/honda-2.jpg";
import polarisImage1 from "@assets/custom_images/polaris-1.jpg";
import polarisImage2 from "@assets/custom_images/polaris-2.jpg";

interface VehicleType {
  brand: string;
  model: string;
  image: string;
  description: string;
}

const vehicles: VehicleType[] = [
  {
    brand: "Can-Am",
    model: "Maverick & Defender Series",
    image: canamImage1,
    description: "Sport and utility side-by-sides built for adventure and work"
  },
  {
    brand: "Honda", 
    model: "Pioneer & Talon Series",
    image: hondaImage1,
    description: "Reliable UTVs designed for both recreation and utility tasks"
  },
  {
    brand: "Polaris",
    model: "RZR & Ranger Series", 
    image: polarisImage1,
    description: "High-performance sport and utility vehicles for any terrain"
  },
  {
    brand: "Can-Am",
    model: "Sport Models",
    image: canamImage2,
    description: "Racing-inspired performance for thrill-seekers"
  },
  {
    brand: "Honda",
    model: "Trail & Work",
    image: hondaImage2,
    description: "Durable machines built to handle tough jobs and trails"
  },
  {
    brand: "Can-Am", 
    model: "Adventure Ready",
    image: polarisImage2,
    description: "Built to conquer challenging terrain with confidence"
  }
];

export default function VehicleShowcase() {
  const handleVehicleClick = (brand: string, model: string) => {
    console.log(`Vehicle clicked: ${brand} ${model}`);
  };

  const getBrandColors = (brand: string) => {
    switch (brand) {
      case "Can-Am":
        return "bg-yellow-500 text-black border-yellow-500";
      case "Honda":
        return "bg-red-600 text-white border-red-600";
      case "Polaris":
        return "bg-blue-600 text-white border-blue-600";
      case "Kawasaki":
        return "bg-green-600 text-white border-green-600";
      case "Yamaha":
        return "bg-purple-600 text-white border-purple-600";
      case "Arctic Cat":
        return "bg-orange-600 text-white border-orange-600";
      default:
        return "bg-gray-500 text-white border-gray-500";
    }
  };

  return (
    <section className="py-16 px-4" style={{ backgroundColor: 'rgb(224, 199, 166)' }}>
      <div className="container mx-auto max-w-6xl">
        {/* Section header */}
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl font-semibold text-gray-800">
            Vehicles We Service
          </h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            From sport performance to utility workhorses, we service all makes and models 
            of side-by-sides and UTVs with expert care and genuine parts.
          </p>
        </div>

        {/* Vehicle grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {vehicles.map((vehicle, index) => (
            <Card 
              key={`${vehicle.brand}-${index}`}
              className="hover-elevate cursor-pointer group overflow-hidden"
              onClick={() => handleVehicleClick(vehicle.brand, vehicle.model)}
              data-testid={`card-vehicle-${vehicle.brand.toLowerCase()}-${index}`}
            >
              <div className="aspect-[4/3] relative overflow-hidden">
                <img
                  src={vehicle.image}
                  alt={`${vehicle.brand} ${vehicle.model}`}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  data-testid={`img-vehicle-${vehicle.brand.toLowerCase()}-${index}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                
                {/* Brand badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-action-red text-action-red-foreground text-sm font-medium rounded-full">
                    {vehicle.brand}
                  </span>
                </div>
              </div>
              
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-card-foreground mb-2" data-testid={`text-model-${vehicle.brand.toLowerCase()}-${index}`}>
                  {vehicle.model}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {vehicle.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Brand logos section */}
        <div className="mt-16 text-center">
          <h3 className="text-xl font-medium text-foreground mb-8">
            Authorized Service for All Major Brands
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-6">
            {["Can-Am", "Honda", "Polaris", "Kawasaki", "Yamaha", "Arctic Cat"].map((brand) => (
              <div 
                key={brand} 
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-transform hover:scale-105 ${getBrandColors(brand)}`}
                data-testid={`brand-badge-${brand.toLowerCase().replace(' ', '-')}`}
              >
                {brand}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}