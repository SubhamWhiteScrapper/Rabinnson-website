import React, { Suspense } from "react";

const Hero = React.lazy(() => import("@/page-section/portofolio/Hero"));
const LatestProject = React.lazy(() => import("@/page-section/portofolio/LatestProject"));
const CaseStudy = React.lazy(() => import("@/page-section/portofolio/CaseStudy"));
const Faq = React.lazy(() => import("@/page-section/Faq"));
const Testimonials = React.lazy(() => import("@/page-section/Testimonials"));

export default function Portofolio() {
    return (
        <div>
            <Suspense fallback={<div>Loading...</div>}>
                <Hero />
                <LatestProject />
                <CaseStudy />
                <Faq />
                <Testimonials />
            </Suspense>
        </div>
    )
}