import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import Hero from "./components/Hero/Hero";
import ClientLogos from "./components/ClientLogos/ClientLogos";
import ServicesTabs from "./components/ServicesTabs/ServicesTabs";
import FeaturesLaptop from "./components/FeaturesLaptop/FeaturesLaptop";
import MobileDesignShowcase from "./components/MobileDesignShowcase/MobileDesignShowcase";
import ProcessJourney from "./components/ProcessJourney/ProcessJourney";
import StatsBanner from "./components/StatsBanner/StatsBanner";
import ClientSatisfaction from "./components/ClientSatisfaction/ClientSatisfaction";
import FaqSection from "./components/FaqSection/FaqSection";
import GlobalPresence from "./components/GlobalPresence/GlobalPresence";
import Testimonials from "./components/Testimonials/Testimonials";
import styles from "./page.module.scss";

export default function HomePage() {
  return (
    <div className={styles.homePage}>
      <Header />
      <main className={styles.mainContent}>
        <Hero />
        <ClientLogos />
        <ServicesTabs />
        <FeaturesLaptop />
        <MobileDesignShowcase />
        <ProcessJourney />
        <StatsBanner />
        <ClientSatisfaction />
        <FaqSection />
        <GlobalPresence />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
