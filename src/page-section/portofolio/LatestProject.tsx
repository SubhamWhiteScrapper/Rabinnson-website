import Icons from "@/components/icon";
import Tag from "@/components/Tag";
import Typography from "@/components/typography";

import Eclipse from '@/assets/images/lates-project-eclipse.png';
import Portofolio1 from '@/assets/images/Portfolio-1.png';
import Portofolio2 from '@/assets/images/Portfolio-2.png';
import Portofolio3 from '@/assets/images/Portfolio-3.png';
import Portofolio4 from '@/assets/images/Portfolio-4.png';
import Portofolio5 from '@/assets/images/Portfolio-5.png';

export default function LatestProject() {
    return (
        <div className="bg-white dark:bg-[#070707] w-full px-[72px] py-[80px]">
            <div className="flex justify-between items-end w-full">
                <div className="flex flex-col items-start gap-[24px]">
                    <Tag>
                        <Typography size={14} weight={500}>Latest Projects</Typography>
                    </Tag>
                    <div className="text-[48px] font-bold leading-[56px] text-[#070707] dark:text-[#fff]">
                        Showcasing Creativity, <br />
                        Inspiring <img src={Eclipse} alt="Eclipse" className="inline w-20" /> Possibilities
                    </div>
                </div>
                <div className="flex gap-[10px] border-b border-[#070707] dark:border-[#fff] cursor-pointer">
                    <Typography size={16} weight={500}>SEE ALL PORTOFOLIO</Typography>
                    <Icons name="arrowRight" className="w-5" />
                </div>
            </div>
            <div className="mt-[64px] grid grid-rows-[auto_1fr] gap-3">
                <div className="grid grid-cols-2 gap-3">
                    <img src={Portofolio1} alt="Portofolio1" />
                    <img src={Portofolio2} alt="Portofolio2" />
                </div>
                <img src={Portofolio3} alt="Portofolio3" />
                <div className="grid grid-cols-2 gap-3">
                    <img src={Portofolio4} alt="Portofolio4" />
                    <img src={Portofolio5} alt="Portofolio5" />
                </div>
            </div>
        </div>
    )
}
