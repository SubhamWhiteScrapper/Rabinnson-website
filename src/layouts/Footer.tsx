import Image from "@/components/image";
import Button from "@/components/button";

import Logo from '@/assets/images/Logo.svg';
import XLogo from '@/assets/images/XLogo.svg';
import InstagramLogo from '@/assets/images/InstagramLogo.svg';
import LinkedinLogo from '@/assets/images/LinkedinLogo.svg';
import Icons from "@/components/icon";

export default function Footer() {
  return (
    <div className="relative overflow-hidden">
      <div className="absolute w-full bg-[#070707] z-10">
        <div className='absolute right-[-15%] bg-[#873AE3] blur-[96px] w-[1242px] h-[262px] rounded-[1242px] rotate-[170.318deg]' />
        <div className='absolute bg-[#1146F2] blur-[96px] w-[1475px] h-[308px] rounded-[1475px] rotate-[170.318deg]' />
        <div className='ml-[-20%] mt-[-15%] bg-[#fff] dark:bg-[#070707] blur-[74px] w-[3459px] h-[448px] rounded-[448px] rotate-[177.318deg]' />
      </div>
      <div className="px-[72px] pb-[72px] pt-[450px] bg-[#070707] z-20">
        <div className="flex items-end justify-between w-full pr-[80px]">
          <div className="flex flex-col gap-[16px] w-[60%]">
            <div className="text-[#fff] text-[40px] font-semibold leading-[48px]">
              Drive Quality Leads, Maximize Growth, Convert More Customers!
            </div>
            <div className="text-[#fff] text-[14px]">
              Boost your business with targeted strategies that attract high-quality leads, enhance conversions, and accelerate
            </div>
          </div>
          <Button variant="secondary">GET STARTED</Button>
        </div>
        <div className="mt-[107px] flex items-start justify-between">
          <div className="flex flex-col gap-[24px] w-[20%]">
            <Image src={Logo} alt="Logo" className="w-[50%]" />
            <div className="font-medium text-white leading-[24px]">
              We Drive Real Result, More Traffic, More Leads, more Growth!
            </div>
            <div className="flex items-center gap-[15px]">
              <div className="bg-[#1D1D1D] rounded-full p-[10px]">
                <img src={XLogo} />
              </div>
              <div className="bg-[#1D1D1D] rounded-full p-[10px]">
                <img src={InstagramLogo} />
              </div>
              <div className="bg-[#1D1D1D] rounded-full p-[10px]">
                <img src={LinkedinLogo} />
              </div>
            </div>
          </div>
          <div className="flex items-start justify-between gap-[100px]">
            <div>
              <div className="text-[#8D8D8D] mb-[24px]">Main Menu</div>
              <div className="flex flex-col items-start gap-[16px] text-white">
                <div className="cursor-pointer">About Us</div>
                <div className="cursor-pointer">Portofolio</div>
                <div className="cursor-pointer">Services</div>
                <div className="cursor-pointer">Pricing</div>
                <div className="cursor-pointer">Testimonial</div>
              </div>
            </div>
            <div>
              <div className="text-[#8D8D8D] mb-[24px]">Company</div>
              <div className="flex flex-col items-start gap-[16px] text-white">
                <div className="cursor-pointer">Career</div>
                <div className="cursor-pointer">Our Teams</div>
                <div className="cursor-pointer">FAQ’s</div>
                <div className="cursor-pointer">Contact Us</div>
              </div>
            </div>
            <div>
              <div className="text-[#8D8D8D] mb-[24px]">Resources</div>
              <div className="flex flex-col items-start gap-[16px] text-white">
                <div className="cursor-pointer">Product</div>
                <div className="cursor-pointer">Envato</div>
                <div className="cursor-pointer">UI8</div>
                <div className="cursor-pointer">Awwwards</div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-start justify-between mt-[120px]">
          <div className="flex items-center gap-[8px]">
            <Icons name="copyRight" className="w-5" />
            <div className="text-white font-medium">
              2025 Adverza, All right reserved
            </div>
          </div>
          <div className="flex justify-between items-center gap-[8px] text-white cursor-pointer">CONTACT SUPPORT <Icons name="arrowRight" className="w-5" /></div>
        </div>
      </div>
    </div>
  )
}
