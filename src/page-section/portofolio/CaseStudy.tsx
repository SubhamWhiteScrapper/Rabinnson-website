import Accordion, { AccordionData } from "@/components/accordion";
import Tag from "@/components/Tag";
import Typography from "@/components/typography";

import CaseStudyImg from '@/assets/images/CaseStudy.png'

export default function CaseStudy() {
    const accordionData: AccordionData[] = [
        {
            title: "Problem",
            content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
        },
        {
            title: "Challenge",
            content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
        },
        {
            title: "Strategy",
            content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
        },
        {
            title: "Conclusion",
            content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
        },
    ];
    return (
        <div className="bg-white dark:bg-[#070707] py-[80px] px-[12px] w-full">
            <div className="bg-[#070707] dark:bg-[#1D1D1D] rounded-[20px] p-[60px]">
                <Tag color="#fff">Case Study</Tag>
                <div className="w-full flex justify-between items-end self-stretch mt-[24px]">
                    <div className="flex flex-col items-start gap-[24px] w-[50%]">
                        <Typography as="div" size={48} weight={700} lineHeight={56} color="#fff">
                            Case Study 1: SEO Growth – Before & After Analytics
                        </Typography>
                    </div>
                    <div className="flex flex-col items-start gap-[14px] w-[40%]">
                        <Typography size={14} noDarkMode color="#fff">
                            Discover how our strategic SEO optimization transformed online visibility, boosted organic traffic, and increased conversions through in-depth before-and-after analytics of a successful SEO campaign.
                        </Typography>
                    </div>
                </div>
                <div className="mt-[64px] flex items-start justify-between gap-[10%]">
                    <Accordion items={accordionData} variant="secondary" />
                    <img src={CaseStudyImg} alt="CaseStudy" className="w-[45%]" />
                </div>
            </div>
        </div>
    )
}
