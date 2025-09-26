import gsap from 'gsap';
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";
import { useGSAP } from '@gsap/react';

import Hero from '@/page-section/services/Hero';
import OurServices from '@/page-section/services/OurServices';
import Faq from '@/page-section/Faq';
import Testimonials from '@/page-section/Testimonials';

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(TextPlugin);
gsap.registerPlugin(useGSAP);
export default function Services() {
    return (
        <div>
            {/* <Hero />

            <OurServices />

            <Faq />

            <Testimonials /> */}
        </div>
    )
}
