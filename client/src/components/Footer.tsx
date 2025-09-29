import { Phone, MapPin, Clock } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (linkName: string) => {
    console.log(`Footer link clicked: ${linkName}`);
  };

  return (
    <footer className="bg-black border-t border-white/20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Absolute Motorsports</h3>
            <p className="text-sm text-white">
              Professional SXS and UTV service for all makes and models. 
              Serving Utah's Iron, Beaver, and Washington Counties.
            </p>
          </div>

          {/* Contact info */}
          <div className="space-y-4">
            <h4 className="font-medium text-foreground">Contact</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground" data-testid="text-footer-phone">
                  (435) 586-9200
                </span>
              </div>
              
              <div className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                <div className="text-muted-foreground" data-testid="text-footer-address">
                  <p>123 Service Center Dr</p>
                  <p>Enoch, UT 84721</p>
                </div>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div className="space-y-4">
            <h4 className="font-medium text-foreground">Hours</h4>
            <div className="space-y-1 text-sm text-muted-foreground">
              <p data-testid="text-footer-hours-weekday">Mon-Fri: 8:00 AM - 6:00 PM</p>
              <p data-testid="text-footer-hours-saturday">Sat: 8:00 AM - 4:00 PM</p>
              <p data-testid="text-footer-hours-sunday">Sun: Closed</p>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-medium text-foreground">Services</h4>
            <div className="space-y-2 text-sm">
              <a 
                href="#services" 
                className="block text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => handleLinkClick('All Services')}
                data-testid="link-footer-services"
              >
                All Services
              </a>
              <a 
                href="#areas" 
                className="block text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => handleLinkClick('Service Areas')}
                data-testid="link-footer-areas"
              >
                Service Areas
              </a>
              <a 
                href="#contact" 
                className="block text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => handleLinkClick('Contact Us')}
                data-testid="link-footer-contact"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-white/20 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-muted-foreground" data-testid="text-copyright">
              © {currentYear} Absolute Motorsports. All rights reserved.
            </p>
            
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <span>Serving Iron, Beaver & Washington Counties</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}