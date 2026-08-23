

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ValueStrip from "../components/ValueStrip";
import ProblemSection from "../components/ProblemSection";
import Features from "../components/Features";
import ExperimentSection from "../components/ExperimentSection";
import VirtualLabSection from "../components/VirtualLabSection";
import HowItWorks from "../components/HowItWorks";
import UserTypes from "../components/UserTypes";
import AILearning from "../components/AILearning";
import Accessibility from "../components/Accessibility";
import CameroonSection from "../components/CameroonSection";
import About from "../components/About";
import CTA from "../components/CTA";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ValueStrip />
        <ProblemSection />
        <Features />
        <ExperimentSection />
        <VirtualLabSection />
        <HowItWorks />
        <UserTypes />
        <AILearning />
        <Accessibility />
        <CameroonSection />
        <About />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
