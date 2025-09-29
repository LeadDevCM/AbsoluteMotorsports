import { ReactNode } from "react";
import Banner from "@/components/Banner";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";
import MobileCTABar from "@/components/MobileCTABar";

interface PageLayoutProps {
  children: ReactNode;
  showBanner?: boolean;
}

export default function PageLayout({ children, showBanner = true }: PageLayoutProps) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Theme toggle - fixed position */}
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>
      
      {/* Header with background */}
      <Header />
      
      {/* Banner section (optional) */}
      {showBanner && <Banner />}
      
      {/* Main content */}
      <main className="pb-16 md:pb-0">
        {children}
      </main>
      
      {/* Footer */}
      <Footer />
      
      {/* Mobile sticky CTA bar */}
      <MobileCTABar />
    </div>
  );
}