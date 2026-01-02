import { lazy } from 'react'
import { Outlet } from 'react-router-dom'

import RootLayout from '@/layouts/RootLayout';
import LayoutWithoutFooter from '@/layouts/LayoutWithoutFooter';
import GenerateIdea from '@/page-section/Generate/GenerateIdea';

import ExpnadBuisness from '@/page-section/Expand/ExpandBuisness';
import HeroSectionPage from '@/page-section/GrowthPage/HeroSection';
import { Hero } from '@/page-section/PrivateLimitedPage/HeroPrivate';
import HeroSection from '@/page-section/startPage/StartPage';

const Home = lazy(() => import('@/pages/Home'));
const About = lazy(() => import('@/pages/About'));
const Portofolio = lazy(() => import('@/pages/Portofolio'));
const Services = lazy(() => import('@/pages/Services'));
const Pricing = lazy(() => import('@/pages/Pricing'));
const Contact = lazy(() => import('@/pages/Contact'));
const NotFound = lazy(() => import('@/pages/NotFound'));
const ErrorPage = lazy(() => import('@/pages/ErrorPage'));

export const PublicRoutes = [
    {
        element: (
            <RootLayout>
                <Outlet />
            </RootLayout>
        ),
        children: [
            { path: '/', element: <Home /> },
            { path: '/about', element: <About /> },
            { path: '/portofolio', element: <Portofolio /> },
            { path: '/services', element: <Services /> },
            { path: '/pricing', element: <Pricing /> },
            { path: '/contact', element: <Contact /> },
            { path: '/generate', element: <GenerateIdea /> },
            {path: '/start-business', element: <HeroSection/>},
            {path: '/grow', element: <HeroSectionPage/>},
            {path: '/expand-business', element: <ExpnadBuisness/>},
            {path: '/start/incorporate/private-limited-company-registration', element: <Hero/>}

        ]
    },
    {
        element: (
            <LayoutWithoutFooter>
                <Outlet />
            </LayoutWithoutFooter>
        ),
        children: [
            { path: "*", element: <NotFound /> },
            { path: "/error", element: <ErrorPage /> },
        ]
    }
]