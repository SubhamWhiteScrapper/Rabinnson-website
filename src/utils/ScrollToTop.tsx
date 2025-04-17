import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLenis } from '@/context/LenisContext';

export default function ScrollToTop() {
    const { pathname } = useLocation();
    const lenis = useLenis();

    useEffect(() => {
        if (lenis) {
            lenis.scrollTo(0, { immediate: true });
        }
    }, [pathname, lenis]);

    return null;
}
