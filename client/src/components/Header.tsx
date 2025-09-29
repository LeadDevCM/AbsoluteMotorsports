import { Button } from "@/components/ui/button";
import { Phone, Menu, X } from "lucide-react";
import { useState } from "react";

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
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <h1 className="text-xl font-semibold text-primary">Absolute Motorsports</h1>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          <a href="#home" className="text-foreground/60 hover:text-foreground transition-colors" data-testid="link-home">
            Home
          </a>
          <a href="#services" className="text-foreground/60 hover:text-foreground transition-colors" data-testid="link-services">
            Services
          </a>
          <a href="#areas" className="text-foreground/60 hover:text-foreground transition-colors" data-testid="link-areas">
            Service Areas
          </a>
          <a href="#contact" className="text-foreground/60 hover:text-foreground transition-colors" data-testid="link-contact">
            Contact
          </a>
        </nav>

        {/* Phone Number & Mobile Menu */}
        <div className="flex items-center space-x-2">
          <div className="hidden sm:flex items-center space-x-2 text-sm text-primary font-medium">
            <Phone className="h-4 w-4" />
            <span data-testid="text-phone">(435) 586-9200</span>
          </div>
          
          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={toggleMobileMenu}
            data-testid="button-mobile-menu"
          >
            {showMobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {showMobileMenu && (
        <div className="border-t bg-background md:hidden">
          <nav className="container flex flex-col space-y-4 p-4">
            <a href="#home" className="text-foreground/60 hover:text-foreground transition-colors" data-testid="link-mobile-home">
              Home
            </a>
            <a href="#services" className="text-foreground/60 hover:text-foreground transition-colors" data-testid="link-mobile-services">
              Services
            </a>
            <a href="#areas" className="text-foreground/60 hover:text-foreground transition-colors" data-testid="link-mobile-areas">
              Service Areas
            </a>
            <a href="#contact" className="text-foreground/60 hover:text-foreground transition-colors" data-testid="link-mobile-contact">
              Contact
            </a>
            <div className="flex items-center space-x-2 text-sm text-primary font-medium pt-2 border-t">
              <Phone className="h-4 w-4" />
              <span data-testid="text-mobile-phone">(435) 586-9200</span>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}