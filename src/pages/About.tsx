import gsap from 'gsap';
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";
import { useGSAP } from '@gsap/react';
import React, { Suspense } from "react";

const Hero = React.lazy(() => import("@/page-section/about-us/Hero"));
const AboutUs = React.lazy(() => import("@/page-section/AboutUs"));
const Teams = React.lazy(() => import('@/page-section/about-us/Teams'));
const Approach = React.lazy(() => import('@/page-section/about-us/Approach'));
const Faq = React.lazy(() => import('@/page-section/Faq'));
const Testimonials = React.lazy(() => import('@/page-section/Testimonials'));

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(TextPlugin);
gsap.registerPlugin(useGSAP);

export default function About() {
    return (
        <div>
            <Suspense fallback={<div>Loading...</div>}>
                <Hero />
                <AboutUs />
                <Teams />
                <Approach />
                <Faq />
                <Testimonials />
            </Suspense>
        </div>
    )
}