import gsap from 'gsap';
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";
import { useGSAP } from '@gsap/react';
import React, { Suspense } from "react";

const Hero = React.lazy(() => import("@/page-section/home/Hero"));
const AboutUs = React.lazy(() => import("@/page-section/AboutUs"));
const LatestProject = React.lazy(() => import("@/page-section/home/LatestProject"));
const LogoPartners = React.lazy(() => import("@/page-section/home/LogoPartners"));
const Services = React.lazy(() => import("@/page-section/home/Services"));
const Pricing = React.lazy(() => import("@/page-section/PricingSection"));
const Faq = React.lazy(() => import("@/page-section/Faq"));
const Testimonials = React.lazy(() => import("@/page-section/Testimonials"));

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(TextPlugin);
gsap.registerPlugin(useGSAP);

export default function Home() {
  return (
    <div className="">
      <Suspense fallback={<div>Loading...</div>}>
        <Hero />
        <AboutUs />
        <LatestProject />
        <LogoPartners />
        <Services />
        <Pricing />
        <Faq />
        <Testimonials />
      </Suspense>
    </div>
  )
}