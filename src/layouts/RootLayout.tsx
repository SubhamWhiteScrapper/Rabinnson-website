import { PropsWithChildren } from 'react';

// CUSTOM COMPONENTS
import Header from './Header';
import Footer from './Footer';
import ScrollToTop from '@/utils/ScrollToTop';

export default function RootLayout({ children }: PropsWithChildren) {
    return (
        <div>
            {/* HEADER SECTION */}
            <Header />
            
            <ScrollToTop />
            
            {/* MAIN CONTENT RENDER SECTION */}
            {children}

            {/* FOOTER SECTION */}
            <Footer />
        </div>
    )
}
