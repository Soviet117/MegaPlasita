import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ProductCategories from "./components/ProductCategories";
import FeaturedSection from "./components/OffersSection";
import ProductsSection from "./components/ProductsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import ChristmasModal from "./components/ChristmasModal";
import SnowEffect from "./components/SnowEffect";

export default function App() {
  return (
    <div className="min-h-screen bg-background scroll-smooth">
      <SnowEffect />
      <ChristmasModal />
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ProductCategories />
        <FeaturedSection />
        <ProductsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}