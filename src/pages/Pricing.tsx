import gsap from 'gsap';
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";
import { useGSAP } from '@gsap/react';

import Hero from '@/page-section/pricing/Hero';
import Benefits from '@/page-section/pricing/Benefits';
import PricingSection from '@/page-section/PricingSection';
import Faq from '@/page-section/Faq';
import Testimonials from '@/page-section/Testimonials';

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(TextPlugin);
gsap.registerPlugin(useGSAP);

export default function Pricing() {
    return (
        <div>
            {/* <Hero />

            <Benefits />

            <PricingSection />

            <Faq />

            <Testimonials /> */}
        </div>
    )
}
