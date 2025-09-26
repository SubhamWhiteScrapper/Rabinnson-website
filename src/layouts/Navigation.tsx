import { NavLink } from 'react-router-dom';

const navItems = [
    { name: "Home", path: "/" },
    { name: "About us", path: "/about" },
    { name: "Portfolio", path: "/portofolio" },
    { name: "Services", path: "/services" },
    { name: "Pricing", path: "/pricing" },
];

export default function Navigation() {
    return (
        <nav className="space-x-[40px] hidden lg:flex">
            {navItems.map((item, index) => (
                <NavLink
                    key={index}
                    to={item.path}
                    className={({ isActive }) =>
                        `cursor-pointer text-[16px] ${isActive ? 'font-bold' : 'font-regular'} ${isActive ? 'text-white' : 'text-[#8D8D8D]'} hover:text-white hover:font-bold`
                    }
                >
                    {item.name}
                </NavLink>
            ))}
        </nav>
    );
}
