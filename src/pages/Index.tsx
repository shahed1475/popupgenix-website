import Hero from "@/components/Hero";
import About from "@/components/About";
import LeadAssistant from "@/components/LeadAssistant";
import DataPromise from "@/components/DataPromise";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import HomeFaq from "@/components/HomeFaq";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <main id="main-content">
        <Hero />
        <LeadAssistant />
        <DataPromise />
        <About />
        <Services />
        <Portfolio />
        <HomeFaq />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
