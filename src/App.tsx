import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { TransformationsSection } from './components/TransformationsSection';
import { BmiCalculator } from './components/BmiCalculator';
import { MembershipSection } from './components/MembershipSection';
import { GallerySection } from './components/GallerySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { TrainersSection } from './components/TrainersSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { TrialModal } from './components/TrialModal';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { FloatingActions } from './components/FloatingActions';
import { ServiceItem } from './types';

export default function App() {
  const [trialModalOpen, setTrialModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  return (
    <div className="min-h-screen bg-[#111111] text-[#F5F5F5] flex flex-col font-sans selection:bg-[#C1121F] selection:text-white">
      
      {/* Sticky Header Navigation */}
      <Navbar onOpenTrialModal={() => setTrialModalOpen(true)} />

      {/* Hero Section */}
      <main className="flex-grow">
        <HeroSection onOpenTrialModal={() => setTrialModalOpen(true)} />

        {/* Why Choose QFC Section */}
        <WhyChooseUs onOpenTrialModal={() => setTrialModalOpen(true)} />

        {/* About QFC & Persona Highlights */}
        <AboutSection onOpenTrialModal={() => setTrialModalOpen(true)} />

        {/* Services & Facilities Grid */}
        <ServicesSection 
          onSelectService={(service) => setSelectedService(service)}
          onOpenTrialModal={() => setTrialModalOpen(true)}
        />

        {/* Before/After Member Transformations & Stats */}
        <TransformationsSection onOpenTrialModal={() => setTrialModalOpen(true)} />

        {/* Interactive BMI & Calorie Calculator */}
        <BmiCalculator onOpenTrialModal={() => setTrialModalOpen(true)} />

        {/* Membership Plans */}
        <MembershipSection onOpenTrialModal={() => setTrialModalOpen(true)} />

        {/* Facilities & Gym Photo Gallery */}
        <GallerySection />

        {/* Google Member Reviews & Testimonials Carousel */}
        <TestimonialsSection />

        {/* Certified Trainer Profiles */}
        <TrainersSection onOpenTrialModal={() => setTrialModalOpen(true)} />

        {/* FAQs Accordion */}
        <FaqSection />

        {/* Contact, Map & Opening Hours */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer onOpenTrialModal={() => setTrialModalOpen(true)} />

      {/* Reusable Trial Booking Popup Modal */}
      <TrialModal
        isOpen={trialModalOpen}
        onClose={() => setTrialModalOpen(false)}
      />

      {/* Service Detail Modal */}
      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onOpenTrialModal={() => setTrialModalOpen(true)}
      />

      {/* Floating Action Buttons & Mobile Bar */}
      <FloatingActions onOpenTrialModal={() => setTrialModalOpen(true)} />

    </div>
  );
}
