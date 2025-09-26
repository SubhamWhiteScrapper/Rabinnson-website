import HeroBackground from "@/components/HeroBackground";
import Typography from "@/components/typography";
import Button from "@/components/button";
import Icons from "@/components/icon";
import Avatar1 from '@/assets/images/avatar-1.png';
import Avatar2 from '@/assets/images/avatar-2.png';
import Avatar3 from '@/assets/images/avatar-3.png';
import Avatar4 from '@/assets/images/avatar-4.png';

export default function Hero() {
    return (
        <HeroBackground>
            <div className="w-[60%] mx-auto flex flex-col items-center text-center justify-center gap-[160px]">
                <div className="w-full flex flex-col items-center gap-[24px]">
                    <div className="flex items-center">
                        <img src={Avatar1} alt="Avatar1" className="w-[32px]" />
                        <img src={Avatar2} alt="Avatar2" className="w-[32px] ml-[-8px]" />
                        <img src={Avatar3} alt="Avatar3" className="w-[32px] ml-[-8px]" />
                        <img src={Avatar4} alt="Avatar4" className="w-[32px] ml-[-8px]" />
                    </div>
                    <Typography as="div" color="#fff" size={72} weight={600} lineHeight={85} className="text-[72px]" noDarkMode>
                        Connect With Us – Let's
                        Elevate Your Brand!
                    </Typography>
                    <Typography color="#fff" size={18} className="w-[80%]">
                        Choose a plan that fits your goals and budget, offering scalable solutions with transparent pricing and no hidden fees
                    </Typography>
                    <Button variant="primary" className="mt-[32px]">GET STARTED</Button>
                </div>
                <div className="flex items-start justify-between w-[90%]">
                    <div className="flex items-center gap-[24px]">
                        <div className="bg-[#1D1D1D] dark:bg-[#393939] rounded-[12px] p-[12px]">
                            <Icons name="chats" className="w-[24px] h-[24px]" color="#fff" />
                        </div>
                        <div className="flex flex-col items-start gap-[4px]">
                            <Typography color="#070707" size={20} weight={700}>Live Chat</Typography>
                            <Typography color="#070707" size={14} weight={400} className="underline">sales@adverza.com</Typography>
                        </div>
                    </div>
                    <div className="flex items-center gap-[24px]">
                        <div className="bg-[#1D1D1D] dark:bg-[#393939] rounded-[12px] p-[12px]">
                            <Icons name="map" className="w-[24px] h-[24px]" color="#fff" />
                        </div>
                        <div className="flex flex-col items-start gap-[4px]">
                            <Typography color="#070707" size={20} weight={700}>Visit Us</Typography>
                            <Typography color="#070707" size={14} weight={400} className="underline">Worldwide 87 adibas</Typography>
                        </div>
                    </div>
                    <div className="flex items-center gap-[24px]">
                        <div className="bg-[#1D1D1D] dark:bg-[#393939] rounded-[12px] p-[12px]">
                            <Icons name="phone" className="w-[24px] h-[24px]" color="#fff" />
                        </div>
                        <div className="flex flex-col items-start gap-[4px]">
                            <Typography color="#070707" size={20} weight={700}>Call Us</Typography>
                            <Typography color="#070707" size={14} weight={400} className="underline">+1 234 5678978</Typography>
                        </div>
                    </div>
                </div>
            </div>
        </HeroBackground>
    )
}
