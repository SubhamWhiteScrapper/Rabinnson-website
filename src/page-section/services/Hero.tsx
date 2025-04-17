import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Typography from "@/components/typography";
import Button from "@/components/button";

import Avatar1 from '@/assets/images/avatar-1.png';
import Avatar2 from '@/assets/images/avatar-2.png';
import Avatar3 from '@/assets/images/avatar-3.png';
import Avatar4 from '@/assets/images/avatar-4.png';
import Partner1 from "@/assets/images/Partners-1.png"
import Partner2 from "@/assets/images/Partners-2.png"
import Partner3 from "@/assets/images/Partners-3.png"
import Partner4 from "@/assets/images/Partners-4.png"
import Partner5 from "@/assets/images/Partners-5.png"
import Partner6 from "@/assets/images/Partners-6.png"

const images = [
    { src: Partner1, alt: "Partner1" },
    { src: Partner2, alt: "Partner2" },
    { src: Partner3, alt: "Partner3" },
    { src: Partner4, alt: "Partner4" },
    { src: Partner5, alt: "Partner5" },
    { src: Partner6, alt: "Partner6" },
];

export default function Hero() {
    const sliderRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        if (!sliderRef.current) return;

        const wrapper = sliderRef.current.querySelector(".slider-track") as HTMLDivElement;
        if (!wrapper) return;

        const totalWidth = wrapper.scrollWidth / 2;
        gsap.to(wrapper, {
            x: `-=${totalWidth}`,
            duration: 20,
            ease: "linear",
            repeat: -1,
            modifiers: {
                x: (x) => {
                    const current = parseFloat(x);
                    return (current % totalWidth) + "px";
                },
            },
        });
    }, []);
    return (
        <div className="relative overflow-hidden">
            <div className="absolute w-full bg-black pt-[25rem] -z-10">
                <div className='absolute right-[-10%] bg-[#873AE3] blur-[150px] w-[1710px] h-[1367px] rounded-[1710px]' />
                <div className='absolute left-[-20%] bg-[#1146F2] blur-[180px] w-[1809px] h-[1444px] rounded-[1809px]' />
                <div className='ml-[-22%] mt-[7%] bg-[#fff] dark:bg-[#070707] blur-[142px] w-[2174px] h-[1444px] rounded-[2174px]' />
            </div>
            <div className="px-[72px] pb-[72px] pt-[180px]">
                <div className="flex justify-between items-start self-stretch">
                    <div className="w-[70%]">
                        <Typography as="div" color="#fff" size={72} weight={600} lineHeight={85} className="text-[72px]" noDarkMode>
                            Tailored Strategies, Proven Results, Business Growth Guaranteed
                        </Typography>
                        <Typography color="#fff" size={18} className="mt-[24px] w-[60%]">
                            Our expert digital marketing services drive brand visibility, boost engagement, and maximize conversions with data-driven strategies and innovative solutions.
                        </Typography>
                        <Button variant="primary" className="mt-[32px]">GET STARTED</Button>
                    </div>
                    <div className="flex flex-col items-end gap-[12px] pt-[24px]">
                        <div className="flex items-center">
                            <img src={Avatar1} alt="Avatar1" className="w-[32px]" />
                            <img src={Avatar2} alt="Avatar2" className="w-[32px] ml-[-8px]" />
                            <img src={Avatar3} alt="Avatar3" className="w-[32px] ml-[-8px]" />
                            <img src={Avatar4} alt="Avatar4" className="w-[32px] ml-[-8px]" />
                        </div>
                        <Typography color="#fff">Client Worldwide</Typography>
                    </div>
                </div>
                <div className="mt-[100px] py-[60px] flex flex-col items-center gap-[32px]">
                    <Typography as="div" size={16} weight={500}>Adverza is used by over 69.000+ companies across the globe</Typography>
                    <div className="overflow-hidden w-full" ref={sliderRef}>
                        <div className="flex items-center gap-20 slider-track">
                            {[...images, ...images].map((image, index) => (
                                <img
                                    key={index}
                                    src={image.src}
                                    alt={image.alt}
                                    className="w-[11%] flex-shrink-0"
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
