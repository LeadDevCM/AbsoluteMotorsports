import PageLayout from "@/components/PageLayout";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  const handleGoHome = () => {
    window.location.href = '/';
  };

  return (
    <PageLayout showBanner={false}>
      <div className="py-16 px-4">
        <div className="container mx-auto max-w-2xl text-center">
          <div className="space-y-8">
            {/* Error icon and heading */}
            <div className="space-y-4">
              <AlertCircle className="h-24 w-24 text-action-red mx-auto" />
              <h1 className="text-4xl font-bold text-foreground">Page Not Found</h1>
              <p className="text-xl text-muted-foreground">
                Sorry, we couldn't find the page you're looking for.
              </p>
            </div>

            {/* Additional message */}
            <Card className="max-w-md mx-auto">
              <CardContent className="pt-6">
                <p className="text-muted-foreground">
                  The page you're trying to reach doesn't exist or may have been moved. 
                  Let's get you back to our main services page where you can find 
                  information about our SXS and UTV repair services.
                </p>
              </CardContent>
            </Card>

            {/* Action button */}
            <div className="pt-4">
              <Button
                onClick={handleGoHome}
                size="lg"
                className="bg-action-red hover:bg-action-red/90 text-action-red-foreground"
                data-testid="button-go-home"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </div>

            {/* Quick contact info */}
            <div className="pt-8 space-y-2 text-muted-foreground">
              <p>Need immediate assistance?</p>
              <p className="font-medium text-foreground">Call us at (435) 865-9300</p>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
