import { Phone, MapPin, Clock } from "lucide-react";
import bannerBackground from "@assets/custom_images/banner-background.jpg";

export default function Banner() {
  return (
    <div 
      className="relative bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bannerBackground})` }}
      data-testid="banner-section"
    >
      {/* Dark overlay for text visibility */}
      <div className="absolute inset-0 bg-black/60"></div>
      
      {/* Banner content */}
      <div className="relative z-10 py-4 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            {/* Company name and tagline */}
            <div className="text-center md:text-left">
              <h1 className="text-2xl md:text-3xl font-bold text-white mb-1" data-testid="text-company-name">
                Absolute Motorsports
              </h1>
              <p className="text-lg text-white/90 font-medium" data-testid="text-tagline">
                Professional SXS & UTV Service • Enoch, Utah
              </p>
            </div>
            
            {/* Contact info */}
            <div className="flex flex-col sm:flex-row gap-4 text-center md:text-right">
              <div className="flex items-center justify-center md:justify-end gap-2">
                <Phone className="w-4 h-4 text-white" />
                <span className="text-white font-medium" data-testid="text-phone">
                  (435) 865-9300
                </span>
              </div>
              
              <div className="flex items-center justify-center md:justify-end gap-2">
                <MapPin className="w-4 h-4 text-white" />
                <span className="text-white font-medium" data-testid="text-location">
                  Iron County, Utah
                </span>
              </div>
              
              <div className="flex items-center justify-center md:justify-end gap-2">
                <Clock className="w-4 h-4 text-white" />
                <span className="text-white font-medium" data-testid="text-hours">
                  Mon-Sat 8AM-6PM
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}