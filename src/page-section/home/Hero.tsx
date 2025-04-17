import Typography from "@/components/typography";
import Button from "@/components/button";
import Icons from "@/components/icon";

import Avatar1 from '@/assets/images/avatar-1.png';
import Avatar2 from '@/assets/images/avatar-2.png';
import Avatar3 from '@/assets/images/avatar-3.png';
import Avatar4 from '@/assets/images/avatar-4.png';
import Givenchy from '@/assets/images/givenchy.png';


export default function Hero() {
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
                            We Crafting Real Results
                            More Traffic, More Leads,
                            More Growth!
                        </Typography>
                        <Typography color="#fff" size={18} className="mt-[24px] w-[60%]">
                            Your success is our mission. We create custom digital marketing strategies that increase brand awareness, engagement, and revenue.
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
                <div className="flex justify-between items-end self-stretch mt-[22px]">
                    <div className="flex justify-between items-center gap-[8px] text-[#070707] dark:text-white cursor-pointer">SCROLL DOWN <Icons name="arrowDown" className="w-5" /></div>
                    <div className="relative">
                        <div className="absolute left-0 top-[-650%] flex items-center gap-[80px]">
                            <div className="w-[180px]">
                                <Typography color="#070707" size={40} weight={600} lineHeight={48}>23K</Typography>
                                <Typography color="#070707" className="mt-[8px]">Year of experiences</Typography>
                            </div>
                            <div className="w-[180px]">
                                <Typography color="#070707" size={40} weight={600} lineHeight={48}>8+</Typography>
                                <Typography color="#070707" className="mt-[8px]">Year of experiences</Typography>
                            </div>
                        </div>
                        <div className="flex justify-between items-center gap-[8px] text-[#070707] dark:text-[#fff] cursor-pointer">SEE OUR PORTFOLIO <Icons name="arrowUpRight" className="w-5" /></div>
                    </div>
                    <div className="flex items-end gap-[24px]">
                        <Typography as="div" color="#070707" size={28} weight={500} lineHeight={24}><Typography as="span" color="#8D8D8D" size={28} weight={500} lineHeight={24} noDarkMode >3</Typography>/5</Typography>
                        <div>
                            <div className="flex justify-between items-start self-stretch">
                                <div>
                                    <Typography color="#8D8D8D" noDarkMode>Product Design</Typography>
                                    <Typography color="#070707" weight={600} className="mt-[4px]">GIVENCHY</Typography>
                                </div>
                                <Typography color="#070707">24 Feb</Typography>
                            </div>
                            <img src={Givenchy} alt="Givenchy" className="w-[270px] rounded mt-[12px]" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
