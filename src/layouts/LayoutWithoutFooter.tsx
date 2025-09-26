import React, { PropsWithChildren, useState } from 'react';

// CUSTOM COMPONENTS
import Header from './Header';
import ScrollToTop from '@/utils/ScrollToTop';
const MobileNavigation = React.lazy(() => import('./MobileNavigation'));

export default function LayoutWithoutFooter({ children }: PropsWithChildren) {
    const [openMobileNav, setOpenMobileNav] = useState(false);

    const handleOpenMobileNav = () => {
        setOpenMobileNav(!openMobileNav);
    }
    return (
        <div>
            {/* HEADER SECTION */}
            <Header mobileOpen={openMobileNav} onOpenMobileNav={handleOpenMobileNav} />

            <MobileNavigation open={openMobileNav} />

            <ScrollToTop />

            {/* MAIN CONTENT RENDER SECTION */}
            {children}
        </div>
    )
}
