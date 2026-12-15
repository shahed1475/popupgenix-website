import Hero from "@/components/Hero";
import About from "@/components/About";
import LeadAssistant from "@/components/LeadAssistant";
import DataPromise from "@/components/DataPromise";
import MoreServices from "@/components/MoreServices";
import Portfolio from "@/components/Portfolio";
import Footer from "@/components/Footer";

// The home page sells one thing, the AI front desk. Other services stay
// reachable through the short list near the bottom and the footer.
const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <main id="main-content">
        <Hero />
        <LeadAssistant />
        <DataPromise />
        <About />
        <Portfolio />
        <MoreServices />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
