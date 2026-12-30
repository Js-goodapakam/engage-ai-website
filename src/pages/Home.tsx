import Hero from "../components/hero/Hero";
import WhatIsEngageAI from "../components/home/WhatIsEngageAI";
import Solutions from "../components/home/Solutions";
import Services from "../components/home/Services";
import BusinessWorkflow from "../components/home/BusinessWorkflow";
import Industries from "../components/home/Industries";

export default function Home() {
  return (
    <div className="engage-page-gradient">

      <Hero />
      <WhatIsEngageAI />
      <Solutions />
      <Services />
      <BusinessWorkflow />
      <Industries />
    </div>
  );
}