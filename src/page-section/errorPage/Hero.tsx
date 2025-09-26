import HeroBackground from "@/components/HeroBackground";
import Typography from "@/components/typography";
import Button from "@/components/button";
import Tag from "@/components/Tag";

export default function Hero() {
    return (
        <HeroBackground>
            <div className="min-h-[68dvh] w-full flex flex-col items-center">
                <Tag color="#fff" noDarkMode noIcon>Sorry for a while</Tag>
                <div className="flex flex-col items-center gap-[12px] mt-[48px]">
                    <Typography as="div" color="#fff" size={88} weight={600} lineHeight={-1.44} noDarkMode>
                        We hit a snag!
                    </Typography>
                    <Typography size={18} className="text-center w-[80%] text-[#ADADAD]" noDarkMode>
                        It looks like there’s an issue with the website. Don’t worry; we’re on it! Our team is working hard to fix this as quickly as possible.
                    </Typography>
                </div>
                <Button variant="back" className="z-10 absolute bottom-[40px]">
                    Back to Home
                </Button>
            </div>
        </HeroBackground>
    )
}
