import React, { Suspense } from "react";

const Hero = React.lazy(() => import("@/page-section/contact/Hero"));
const Form = React.lazy(() => import("@/page-section/contact/Form"));
const Testimonials = React.lazy(() => import("@/page-section/Testimonials"));

export default function Contact() {
    return (
        <div>
            <Suspense fallback={<div>Loading...</div>}>
                <Hero />
                <Form />
                <Testimonials />
            </Suspense>
        </div>
    )
}
