import { lazy } from 'react'
import { Outlet } from 'react-router-dom'

import RootLayout from '@/layouts/RootLayout';
import LayoutWithoutFooter from '@/layouts/LayoutWithoutFooter';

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