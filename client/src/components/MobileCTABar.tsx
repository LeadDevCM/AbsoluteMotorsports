import { Button } from "@/components/ui/button";
import { Phone, MessageSquare, FileText } from "lucide-react";

export default function MobileCTABar() {
  const handleCall = () => {
    window.location.href = 'tel:(435) 586-9200';
  };

  const handleSMS = () => {
    window.location.href = 'sms:(435) 586-9200';
  };

  const handleQuote = () => {
    // Scroll to contact form
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white border-t border-gray-200 shadow-lg">
      <div className="grid grid-cols-3 gap-0">
        <Button
          variant="ghost"
          size="lg"
          className="h-16 rounded-none flex-col space-y-1 text-action-red hover:bg-action-red/10"
          onClick={handleCall}
          data-testid="button-mobile-cta-call"
        >
          <Phone className="h-5 w-5" />
          <span className="text-xs font-medium">Call</span>
        </Button>
        
        <Button
          variant="ghost"
          size="lg"
          className="h-16 rounded-none flex-col space-y-1 text-action-red hover:bg-action-red/10 border-x border-gray-200"
          onClick={handleSMS}
          data-testid="button-mobile-cta-sms"
        >
          <MessageSquare className="h-5 w-5" />
          <span className="text-xs font-medium">Text</span>
        </Button>
        
        <Button
          variant="ghost"
          size="lg"
          className="h-16 rounded-none flex-col space-y-1 text-action-red hover:bg-action-red/10"
          onClick={handleQuote}
          data-testid="button-mobile-cta-quote"
        >
          <FileText className="h-5 w-5" />
          <span className="text-xs font-medium">Quote</span>
        </Button>
      </div>
    </div>
  );
}