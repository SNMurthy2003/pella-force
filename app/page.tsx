import { Navbar, Footer } from "@/components/layout";
import {
  Hero,
  Features,
  Subscription,
  Stats,
  Pricing,
  Reports,
  Insights,
  DigitalPresence,
  CTA,
} from "@/components/sections";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Subscription />
      <Stats />
      <Pricing />
      <Reports />
      <Insights />
      <DigitalPresence />
      <CTA />
      <Footer />
    </>
  );
}
