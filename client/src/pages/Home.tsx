import PageLayout from "@/components/PageLayout";
import VehicleShowcase from "@/components/VehicleShowcase";
import ServicesGrid from "@/components/ServicesGrid";
import ServiceAreas from "@/components/ServiceAreas";
import ScheduleService from "@/components/ScheduleService";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <PageLayout showBanner={true}>
      <VehicleShowcase />
      <ServicesGrid />
      <ScheduleService />
      <ServiceAreas />
      <ContactSection />
    </PageLayout>
  );
}