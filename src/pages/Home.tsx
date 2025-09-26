import gsap from 'gsap';
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";
import { useGSAP } from '@gsap/react';

import Hero from "@/page-section/home/Hero";
import AboutUs from "@/page-section/AboutUs";
import LatestProject from '@/page-section/home/LatestProject';
import LogoPartners from '@/page-section/home/LogoPartners';
import Services from '@/page-section/home/Services';
import Pricing from '@/page-section/PricingSection';
import Faq from '@/page-section/Faq';
import Testimonials from '@/page-section/Testimonials';

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(TextPlugin);
gsap.registerPlugin(useGSAP);

export default function Home() {
  return (
    <div className="">

      <Hero />

      {/* <AboutUs />

      <LatestProject />

      <LogoPartners />

      <Services />

      <Pricing />

      <Faq />

      <Testimonials /> */}
    </div>
  )
}
