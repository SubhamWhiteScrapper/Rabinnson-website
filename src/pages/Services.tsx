import gsap from 'gsap';
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";
import { useGSAP } from '@gsap/react';
import React, { Suspense } from "react";

const Hero = React.lazy(() => import('@/page-section/services/Hero'));
const OurServices = React.lazy(() => import('@/page-section/services/OurServices'));
const Faq = React.lazy(() => import('@/page-section/Faq'));
const Testimonials = React.lazy(() => import('@/page-section/Testimonials'));

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(TextPlugin);
gsap.registerPlugin(useGSAP);

export default function Services() {
    return (
        <div>
            <Suspense fallback={<div>Loading...</div>}>
                <Hero />
                <OurServices />
                <Faq />
                <Testimonials />
            </Suspense>
        </div>
    )
}