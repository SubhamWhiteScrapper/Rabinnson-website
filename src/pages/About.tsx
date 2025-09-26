import gsap from 'gsap';
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";
import { useGSAP } from '@gsap/react';

import Hero from "@/page-section/about-us/Hero";
import AboutUs from "@/page-section/AboutUs";
import Teams from '@/page-section/about-us/Teams';
import Approach from '@/page-section/about-us/Approach';
import Faq from '@/page-section/Faq';
import Testimonials from '@/page-section/Testimonials';

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(TextPlugin);
gsap.registerPlugin(useGSAP);

export default function About() {
    return (
        <div>

            {/* <Hero />

            <AboutUs />

            <Teams />

            <Approach />

            <Faq />

            <Testimonials /> */}
        </div>
    )
}
