import { useEffect, useState } from "react";
import Image from "@/components/image";
import Navigation from "./Navigation"
import Logo from '@/assets/images/Logo.svg'
import Switch from "@/components/switch"
import Icons from "@/components/icon"

export default function Header() {
    const [showNavbar, setShowNavbar] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [isIdle, setIsIdle] = useState(false);
    const [hasScrolled, setHasScrolled] = useState(false);

    useEffect(() => {
        let timeoutId: NodeJS.Timeout;

        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            setShowNavbar(currentScrollY < lastScrollY || currentScrollY === 0);
            setLastScrollY(currentScrollY);

            setHasScrolled(currentScrollY > 10);

            setIsIdle(false);
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => {
                setIsIdle(true);
            }, 3000);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
            clearTimeout(timeoutId);
        };
    }, [lastScrollY]);

    return (
        <div className={`fixed top-0 z-20 left-0 w-full transition-transform duration-300 py-[32px] px-[72px] flex justify-between items-center
            ${showNavbar && !isIdle ? "translate-y-0" : "-translate-y-full"}
            ${hasScrolled ? "bg-[#070707]" : ""}
        `}>
            <div className="w-[15%]">
                <Image src={Logo} alt="Logo" />
            </div>
            <Navigation />
            <div className="flex justify-between items-center gap-[32px]">
                <Switch />
                <div className="flex justify-between items-center gap-[8px] text-white cursor-pointer">
                    CONTACT US <Icons name="arrowRight" className="w-5" />
                </div>
            </div>
        </div>
    );
}
