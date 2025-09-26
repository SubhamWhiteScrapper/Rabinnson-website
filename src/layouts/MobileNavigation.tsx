import { NavLink } from 'react-router-dom';
import Switch from "@/components/switch";
import Icons from "@/components/icon";

const navItems = [
    { name: "Home", path: "/" },
    { name: "About us", path: "/about" },
    { name: "Portfolio", path: "/portofolio" },
    { name: "Services", path: "/services" },
    { name: "Pricing", path: "/pricing" },
];

export default function MobileNavigation({ open = false }: { open: boolean }) {
    return (
        <div className={`fixed top-[10dvh] right-0 w-full h-[90dvh] bg-[#070707] p-[20px] md:px-[72px] text-white z-20 transition-transform duration-500 lg:hidden
                ${open ? "translate-x-0" : "translate-x-full"}
            `}>
            {open && (
                <>
                    <div className='w-[1453.467px] h-[1367px] rounded-[1453.467px] bg-[#873AE3] blur-[150px] z-1 absolute left-[-100%] md:left-0 top-[95%]' />
                    <div className='w-[1537.615px] h-[1444px] rounded-[1537.615px] bg-[#1146F2] blur-[180px] z-1 absolute left-[-290%] md:left-[-90%] top-[95%]' />
                </>
            )}
            <nav className="space-y-[40px] flex flex-col z-10 ">
                {navItems.map((item, index) => (
                    <NavLink
                        key={index}
                        to={item.path}
                        className={({ isActive }) =>
                            `cursor-pointer ${isActive ? 'text-[18px]' : 'text-[16px]'} ${isActive ? 'font-bold' : 'font-regular'} ${isActive ? 'text-white' : 'text-[#8D8D8D]'} hover:text-white hover:font-bold`
                        }
                    >
                        {item.name}
                    </NavLink>
                ))}
            </nav>
            <div className='w-full flex justify-between items-center absolute bottom-[30px] left-0 px-[20px] md:px-[72px] z-10'>
                <Switch />
                <NavLink to="/contact" className="flex justify-between items-center gap-[8px] text-white text-[14px] cursor-pointer">
                    CONTACT US <Icons name="arrowRight" className="w-5" />
                </NavLink>
            </div>
        </div>
    )
}
