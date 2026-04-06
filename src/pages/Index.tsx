import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FreeValueSection from "@/components/FreeValueSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import PremiumLockedSection from "@/components/PremiumLockedSection";
import ReportPreviewSection from "@/components/ReportPreviewSection";
import AITrustSection from "@/components/AITrustSection";
import QuestionsSection from "@/components/QuestionsSection";
import MobileAppSection from "@/components/MobileAppSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FinalCTASection from "@/components/FinalCTASection";
import FAQSection from "@/components/FAQSection";
import TrustSecuritySection from "@/components/TrustSecuritySection";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen bg-background overflow-x-hidden">
    <Navbar />
    <HeroSection />
    <FreeValueSection />
    <HowItWorksSection />
    <PremiumLockedSection />
    <ReportPreviewSection />
    <AITrustSection />
    <QuestionsSection />
    <MobileAppSection />
    <TestimonialsSection />
    <FinalCTASection />
    <FAQSection />
    <TrustSecuritySection />
    <Footer />
  </div>
);

export default Index;
