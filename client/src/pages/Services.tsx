import PageLayout from "@/components/PageLayout";
import ServicesGrid from "@/components/ServicesGrid";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

export default function Services() {
  const handleContactUs = () => {
    window.location.href = 'tel:(435) 865-9300';
  };

  return (
    <PageLayout showBanner={false}>
      {/* Page header */}
      <div className="py-16 px-4 bg-muted/10">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Our SXS & UTV Services
          </h1>
          <p className="text-xl text-muted-foreground">
            Professional maintenance, repair, and custom installation services 
            for all makes and models of side-by-sides and utility vehicles.
          </p>
        </div>
      </div>

      {/* Services grid */}
      <ServicesGrid />

      {/* Additional service info */}
      <div className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-card-foreground mb-4">
                  Emergency Services
                </h3>
                <p className="text-muted-foreground mb-4">
                  Broke down on the trail? We offer emergency repair services 
                  to get you back to adventure as quickly as possible.
                </p>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Mobile repair services available</li>
                  <li>• Trail-side diagnostics</li>
                  <li>• Emergency parts delivery</li>
                  <li>• Recovery and towing services</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-card-foreground mb-4">
                  Custom Installations
                </h3>
                <p className="text-muted-foreground mb-4">
                  Upgrade your ride with professional custom installations 
                  tailored to your specific needs and terrain requirements.
                </p>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Performance exhaust systems</li>
                  <li>• Lift kits and suspension upgrades</li>
                  <li>• Lighting and electrical accessories</li>
                  <li>• Winch and recovery equipment</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Call to action */}
      <div className="py-16 px-4 bg-muted/10">
        <div className="container mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold text-foreground mb-4">
            Ready to Schedule Service?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Get professional service for your SXS or UTV today. 
            Call us or stop by our Enoch, Utah location.
          </p>
          <Button
            onClick={handleContactUs}
            size="lg"
            className="bg-action-red hover:bg-action-red/90 text-action-red-foreground"
            data-testid="button-contact"
          >
            <Phone className="h-4 w-4 mr-2" />
            Call (435) 865-9300
          </Button>
        </div>
      </div>
    </PageLayout>
  );
}