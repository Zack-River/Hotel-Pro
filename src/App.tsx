import { lazy } from "react";
import { LazyMotion } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Later from "./components/Later";

const Integrations = lazy(() => import("./components/Integrations"));
const Stats = lazy(() => import("./components/Stats"));
const Features = lazy(() => import("./components/Features"));
const DashboardPreview = lazy(() => import("./components/DashboardPreview"));
const HowItWorks = lazy(() => import("./components/HowItWorks"));
const Testimonials = lazy(() => import("./components/Testimonials"));
const Pricing = lazy(() => import("./components/Pricing"));
const FAQ = lazy(() => import("./components/FAQ"));
const CTA = lazy(() => import("./components/CTA"));
const Footer = lazy(() => import("./components/Footer"));

export default function App() {
  return (
    <LazyMotion features={() => import("./motion").then((m) => m.default)}>
      <div className="min-h-screen bg-cream-base font-sans text-text-dark">
        <Navbar />
        <main>
          <Hero />
          <Later height={100}><Integrations /></Later>
          <Later height={500}><Stats /></Later>
          <Later height={1600} id="features"><Features /></Later>
          <Later height={1000}><DashboardPreview /></Later>
          <Later height={1200}><HowItWorks /></Later>
          <Later height={800} id="testimonials"><Testimonials /></Later>
          <Later height={1200} id="pricing"><Pricing /></Later>
          <Later height={800}><FAQ /></Later>
          <div id="contact"><Later height={700}><CTA /></Later></div>
        </main>
        <Later height={900}><Footer /></Later>
      </div>
    </LazyMotion>
  );
}
