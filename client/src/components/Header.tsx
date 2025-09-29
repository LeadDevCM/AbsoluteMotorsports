import { Button } from "@/components/ui/button";
import { Phone, Menu, X } from "lucide-react";
import { useState } from "react";
import bannerBackground from "@assets/custom_images/banner-background.jpg";

interface HeaderProps {
  onMenuToggle?: () => void;
  isMenuOpen?: boolean;
}

export default function Header({ onMenuToggle, isMenuOpen = false }: HeaderProps) {
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const toggleMobileMenu = () => {
    setShowMobileMenu(!showMobileMenu);
    onMenuToggle?.();
  };

  return (
    <header 
      className="sticky top-0 z-50 w-full border-b border-white/10 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bannerBackground})` }}
    >
      {/* Darker overlay for navigation text visibility */}
      <div className="absolute inset-0 bg-black/60"></div>
      
      <div className="relative z-10 container flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <h1 className="text-xl font-semibold text-white">Absolute Motorsports</h1>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          <a href="#home" className="text-white/80 hover:text-white transition-colors" data-testid="link-home">
            Home
          </a>
          <a href="#services" className="text-white/80 hover:text-white transition-colors" data-testid="link-services">
            Services
          </a>
          <a href="#areas" className="text-white/80 hover:text-white transition-colors" data-testid="link-areas">
            Service Areas
          </a>
          <a href="#contact" className="text-white/80 hover:text-white transition-colors" data-testid="link-contact">
            Contact
          </a>
        </nav>

        {/* CTA Button, Phone Number & Mobile Menu */}
        <div className="flex items-center space-x-4">
          <Button
            variant="outline"
            size="sm"
            className="hidden lg:flex border-action-red text-action-red hover:bg-action-red hover:text-white backdrop-blur-sm bg-white/10"
            onClick={() => window.location.href = 'tel:(435) 586-9200'}
            data-testid="button-header-cta"
          >
            <Phone className="h-4 w-4 mr-2" />
            Call Now
          </Button>
          
          <div className="hidden sm:flex lg:hidden items-center space-x-2 text-sm text-white font-medium">
            <Phone className="h-4 w-4" />
            <span data-testid="text-phone">(435) 586-9200</span>
          </div>
          
          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-white hover:bg-white/20"
            onClick={toggleMobileMenu}
            data-testid="button-mobile-menu"
          >
            {showMobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {showMobileMenu && (
        <div className="border-t border-white/20 bg-black/80 backdrop-blur-sm md:hidden">
          <nav className="container flex flex-col space-y-4 p-4">
            <a href="#home" className="text-white/80 hover:text-white transition-colors" data-testid="link-mobile-home">
              Home
            </a>
            <a href="#services" className="text-white/80 hover:text-white transition-colors" data-testid="link-mobile-services">
              Services
            </a>
            <a href="#areas" className="text-white/80 hover:text-white transition-colors" data-testid="link-mobile-areas">
              Service Areas
            </a>
            <a href="#contact" className="text-white/80 hover:text-white transition-colors" data-testid="link-mobile-contact">
              Contact
            </a>
            <div className="pt-2 border-t border-white/20 space-y-3">
              <Button
                variant="outline"
                size="sm"
                className="w-full border-action-red text-action-red hover:bg-action-red hover:text-white backdrop-blur-sm bg-white/10"
                onClick={() => window.location.href = 'tel:(435) 586-9200'}
                data-testid="button-mobile-header-cta"
              >
                <Phone className="h-4 w-4 mr-2" />
                Call (435) 586-9200
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}