import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import Button from "@/components/button";
import Typography from "@/components/typography";

import Avatar1 from '@/assets/images/avatar-1.png';
import Avatar2 from '@/assets/images/avatar-2.png';
import Avatar3 from '@/assets/images/avatar-3.png';
import Avatar4 from '@/assets/images/avatar-4.png';
import SliderPorto1 from '@/assets/images/slider-porto-1.png';
import SliderPorto2 from '@/assets/images/slider-porto-2.png';
import SliderPorto3 from '@/assets/images/slider-porto-3.png';
import SliderPorto4 from '@/assets/images/slider-porto-4.png';
import SliderPorto5 from '@/assets/images/slider-porto-5.png';
import SliderPorto6 from '@/assets/images/slider-porto-6.png';

const sliders = [
    { src: SliderPorto1, alt: "SliderPorto1", title: "Web Design", name: "Lumina", date: "24 Feb" },
    { src: SliderPorto2, alt: "SliderPorto2", title: "Web Design", name: "Builder", date: "24 Feb" },
    { src: SliderPorto3, alt: "SliderPorto3", title: "Web Design", name: "Emperhia", date: "24 Feb" },
    { src: SliderPorto4, alt: "SliderPorto4", title: "Web Design", name: "YSL", date: "24 Feb" },
    { src: SliderPorto5, alt: "SliderPorto5", title: "Product Design", name: "luxious", date: "24 Feb" },
    { src: SliderPorto6, alt: "SliderPorto6", title: "Web Design", name: "victory gym", date: "24 Feb" },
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
                            Creative Strategies, Powerful Results, Your Brand’s Success Story.
                        </Typography>
                        <Typography color="#fff" size={18} className="mt-[24px] w-[70%]">
                            Transforming ideas into digital success with innovative strategies, data-driven solutions, and creative marketing that elevate your brand's impact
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
            </div>
            <div className="mt-[120px] overflow-hidden w-full" ref={sliderRef}>
                <div className="flex items-center gap-[32px] slider-track w-max">
                    {[...sliders, ...sliders].map((sliders, index) => (
                        <div key={`slider-porto-${index}`} className="flex flex-col items-start gap-[16px] w-[230px]">
                            <img src={sliders.src} alt={sliders.alt} />
                            <div className="flex justify-between items-end w-full">
                                <div className="flex flex-col items-start justify-between">
                                    <Typography color="#8D8D8D" noDarkMode>{sliders.title}</Typography>
                                    <Typography weight={600}>{sliders.name}</Typography>
                                </div>
                                <Typography>{sliders.date}</Typography>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
