import Navbar from "./common/Navbar";
import Hero from "./home/Hero";
import ProductSection from "./home/ProductSection";
import FeatureRow from "./home/FeatureRow";
import StatsStrip from "./home/StatsStrip";
import FaqSection from "./home/FaqSection";
import Footer from "./home/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
    
      <Hero />
      <ProductSection/>
      <FeatureRow/>
      <StatsStrip/>
      <FaqSection/>
      <Footer/>
    </main>
  );
}
