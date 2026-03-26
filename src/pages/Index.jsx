import Navbar from "@/components/Navbar.jsx";
import HeroSection from "@/components/HeroSection.jsx";
import AboutSection from "@/components/AboutSection.jsx";
import PortfolioSection from "@/components/PortfolioSection.jsx";
import ServicesSection from "@/components/ServicesSection.jsx";
import ConnectSection from "@/components/ConnectSection.jsx";
import Footer from "@/components/Footer.jsx";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <PortfolioSection />
      <ServicesSection />
      <ConnectSection />
      <Footer />
    </div>
  );
};

export default Index;
