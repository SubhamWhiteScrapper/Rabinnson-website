import { lazy } from 'react'
import { Outlet } from 'react-router-dom'

import RootLayout from '@/layouts/RootLayout'

const Home = lazy(() => import('@/pages/Home'));
const About = lazy(() => import('@/pages/About'));
const Portofolio = lazy(() => import('@/pages/Portofolio'));
const Services = lazy(() => import('@/pages/Services'));
const Pricing = lazy(() => import('@/pages/Pricing'));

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
        ]
    }
]