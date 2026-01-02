import { lazy, Suspense } from "react";
import { Routes, Route, Outlet } from "react-router-dom";

import RootLayout from "@/layouts/RootLayout";
import LayoutWithoutFooter from "@/layouts/LayoutWithoutFooter";

const Home = lazy(() => import("@/pages/Home"));
const About = lazy(() => import("@/pages/About"));
const Portofolio = lazy(() => import("@/pages/Portofolio"));
const Services = lazy(() => import("@/pages/Services"));
const Pricing = lazy(() => import("@/pages/Pricing"));
const Contact = lazy(() => import("@/pages/Contact"));
const NotFound = lazy(() => import("@/pages/NotFound"));
const ErrorPage = lazy(() => import("@/pages/ErrorPage"));

import GenerateIdea from "@/page-section/Generate/GenerateIdea";
import HeroSection from "@/page-section/startPage/StartPage";
import ExpnadBuisness from "@/page-section/Expand/ExpandBuisness";
import HeroSectionPage from "@/page-section/GrowthPage/HeroSection";
import { Hero } from "@/page-section/PrivateLimitedPage/HeroPrivate";


const Loader = () => <div>Loading...</div>;


export const Router = () => {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
      
        <Route element={<RootLayout><Outlet /></RootLayout>}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/portofolio" element={<Portofolio />} />
          <Route path="/services" element={<Services />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/generate" element={<GenerateIdea />} />
          <Route path="/start-buisness" element={<HeroSection />} />
          <Route path="/grow" element={<HeroSectionPage />} />
          <Route path="/expand-buisness" element={<ExpnadBuisness />} />
          <Route path="/start/incorporate/private-limited-company-registration" element={<Hero />} />
        </Route>


        <Route element={<LayoutWithoutFooter><Outlet /></LayoutWithoutFooter>}>
          <Route path="/error" element={<ErrorPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
};
