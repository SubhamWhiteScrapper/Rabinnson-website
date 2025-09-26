import HeroBackground from "@/components/HeroBackground";
import Typography from "@/components/typography";
import Button from "@/components/button";

export default function Hero() {
    return (
        <HeroBackground>
            <div className="min-h-[68dvh] w-full flex flex-col items-center">
                <div className="flex flex-col items-center gap-[24px]">
                    <Typography as="div" color="#fff" size={48} weight={600} lineHeight={-1.44} noDarkMode>
                        Ooops! Page Not Found
                    </Typography>
                    <Typography size={18} className="text-center w-[55%] text-[#ADADAD]" noDarkMode>
                        The page you’re looking for doesn’t exist—or maybe it’s taking a coffee break. But don’t worry, we’re here to guide you back on track.
                    </Typography>
                </div>
                <div className="text-[499.474px] text-[#fff] font-semibold absolute top-[70%] translate-y-[-50%]">
                    404
                </div>
                <Button variant="back" className="z-10 absolute bottom-[40px]">
                    Back to Home
                </Button>
            </div>
        </HeroBackground>
    )
}
