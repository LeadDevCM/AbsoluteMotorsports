import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Phone, MapPin, Clock, Mail } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface ContactForm {
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  vehicleMake: string;
  vehicleModel: string;
  vehicleYear: string;
  message: string;
}

export default function ContactSection() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<ContactForm>({
    name: '',
    email: '',
    phone: '',
    serviceType: '',
    vehicleMake: '',
    vehicleModel: '',
    vehicleYear: '',
    message: ''
  });

  const handleInputChange = (field: keyof ContactForm, value: string) => {
    console.log(`Form field updated: ${field} = ${value}`);
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        toast({
          title: "Request Submitted Successfully!",
          description: "We'll contact you within 24 hours to schedule your service.",
        });
        
        // Reset form
        setFormData({
          name: '',
          email: '',
          phone: '',
          serviceType: '',
          vehicleMake: '',
          vehicleModel: '',
          vehicleYear: '',
          message: ''
        });
      } else {
        toast({
          title: "Submission Failed",
          description: result.error || "Please try again or call us directly.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error('Contact form error:', error);
      toast({
        title: "Connection Error",
        description: "Please check your connection and try again, or call us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCallClick = () => {
    console.log('Call button clicked');
    window.open('tel:+14355869200');
  };

  const handleDirectionsClick = () => {
    console.log('Directions button clicked');
    window.open('https://maps.google.com/?q=Enoch,+UT+84721');
  };

  return (
    <section className="py-16 px-4" style={{ backgroundColor: 'rgb(224, 199, 166)' }} id="contact">
      <div className="container mx-auto max-w-6xl">
        {/* Section header */}
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl font-semibold text-gray-800">
            Contact Us
          </h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Ready to get your SXS or UTV serviced? Contact us today to schedule an appointment 
            or get a quote for your specific needs.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact info cards */}
          <div className="space-y-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="p-2 rounded-lg bg-action-red/10 flex-shrink-0">
                    <Phone className="h-5 w-5 text-action-red" />
                  </div>
                  <div>
                    <h3 className="font-medium text-card-foreground mb-1">Call Us</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      Speak directly with our service team
                    </p>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={handleCallClick}
                      data-testid="button-call-contact"
                    >
                      (435) 586-9200
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="p-2 rounded-lg bg-warning-orange/10 flex-shrink-0">
                    <Clock className="h-5 w-5 text-warning-orange" />
                  </div>
                  <div>
                    <h3 className="font-medium text-card-foreground mb-1">Business Hours</h3>
                    <div className="text-sm text-muted-foreground space-y-1">
                      <p data-testid="text-hours-weekday">Mon-Fri: 8:00 AM - 6:00 PM</p>
                      <p data-testid="text-hours-saturday">Saturday: 8:00 AM - 4:00 PM</p>
                      <p data-testid="text-hours-sunday">Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="p-2 rounded-lg bg-success-green/10 flex-shrink-0">
                    <MapPin className="h-5 w-5 text-success-green" />
                  </div>
                  <div>
                    <h3 className="font-medium text-card-foreground mb-1">Location</h3>
                    <p className="text-sm text-muted-foreground mb-3" data-testid="text-address">
                      123 Service Center Dr<br />
                      Enoch, UT 84721
                    </p>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={handleDirectionsClick}
                      data-testid="button-directions"
                    >
                      Get Directions
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Mail className="h-5 w-5 text-action-red" />
                  <span>Service Request Form</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Contact details */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        required
                        data-testid="input-name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        required
                        data-testid="input-email"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        data-testid="input-phone"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="service-type">Service Type</Label>
                      <Select value={formData.serviceType} onValueChange={(value) => handleInputChange('serviceType', value)}>
                        <SelectTrigger data-testid="select-service-type">
                          <SelectValue placeholder="Select service needed" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="maintenance">Routine Maintenance</SelectItem>
                          <SelectItem value="repair">Repair Work</SelectItem>
                          <SelectItem value="diagnostic">Diagnostic</SelectItem>
                          <SelectItem value="accessory">Accessory Installation</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Vehicle details */}
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="vehicle-year">Vehicle Year</Label>
                      <Input
                        id="vehicle-year"
                        placeholder="2023"
                        value={formData.vehicleYear}
                        onChange={(e) => handleInputChange('vehicleYear', e.target.value)}
                        data-testid="input-vehicle-year"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="vehicle-make">Make</Label>
                      <Input
                        id="vehicle-make"
                        placeholder="Polaris"
                        value={formData.vehicleMake}
                        onChange={(e) => handleInputChange('vehicleMake', e.target.value)}
                        data-testid="input-vehicle-make"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="vehicle-model">Model</Label>
                      <Input
                        id="vehicle-model"
                        placeholder="RZR XP 1000"
                        value={formData.vehicleModel}
                        onChange={(e) => handleInputChange('vehicleModel', e.target.value)}
                        data-testid="input-vehicle-model"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      placeholder="Describe your service needs, any specific issues, or questions you have..."
                      rows={4}
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      data-testid="textarea-message"
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-action-red text-action-red-foreground hover:bg-action-red/90"
                    disabled={isSubmitting}
                    data-testid="button-submit-form"
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Service Request'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}