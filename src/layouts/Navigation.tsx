// Navigation.tsx
import { useState, useRef, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { getIconComponent } from "./iconUtils";
import navData from "./nav-data.json";

// Types
interface LinkItem {
  label: string;
  path: string;
}

interface MenuSection {
  heading: string;
  key: string;
  items: LinkItem[];
}

interface MenuBlock {
  icon: string;
  title: string;
  items?: LinkItem[];
  sections?: MenuSection[];
}

interface NavItem {
  name: string;
  path: string;
}

// Import JSON data with proper typing
const {
  topLevelItems,
  whoWeAre,
  manageBusiness,
  services,
  industry,
  platforms,
  start
} = navData as {
  topLevelItems: NavItem[];
  whoWeAre: MenuBlock[];
  manageBusiness: MenuBlock[];
  services: MenuBlock[];
  industry: MenuBlock[];
  platforms: MenuBlock[];
  start: MenuBlock[];
};

/* ---------------- COLLAPSIBLE SECTION COMPONENT --------------- */

function CollapsibleSection({ section }: { section: MenuSection }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-1.5">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="w-full flex items-center justify-between text-left text-[13px] uppercase tracking-[0.12em] text-[#858585] hover:text-white transition-colors"
      >
        <span>{section.heading}</span>
        <ChevronDown
          className={`w-3 h-3 ml-2 transition-transform duration-150 ${
            open ? "rotate-180" : "rotate-0"
          }`}
        />
      </button>

      {open && (
        <div className="space-y-1.5 mt-1">
          {section.items.map((link, j) => (
            <NavLink
              key={j}
              to={link.path}
              className={({ isActive }) =>
                `block text-[14px] leading-[1.4] transition-colors
                 ${isActive ? "text-white font-medium" : "text-[#C7C7C7] hover:text-white"}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------------- MEGA MENU RENDERER COMPONENT --------------- */

interface MegaMenuProps {
  menuData: MenuBlock[];
  isActive: boolean;
  menuKey: string;
  width?: string;
  columns?: number;
  // Enhanced positioning options
  position?: "left" | "center" | "right" | "left-edge" | "right-edge";
  offsetX?: number; // pixels to offset from calculated position
  alignTo?: "parent" | "screen" | "container";
}

function MegaMenuRenderer({
  menuData,
  isActive,
  menuKey,
  width = "960px",
  columns = 3,
  position = "center",
  offsetX = 0,
  alignTo = "parent"
}: MegaMenuProps) {
  const navLinkPath = menuKey === "start" ? "/start-business" : 
                     menuKey === "whoWeAre" ? "/about" : 
                     menuKey === "manageBusiness" ? "/manage-business" :
                     menuKey === "services" ? "/services" :
                     menuKey === "industry" ? "/industry" :
                     menuKey === "platforms" ? "/platforms" : `/${menuKey}`;

  // Create dynamic grid columns class
  const gridColumnsClass = columns === 3 ? "grid-cols-3" : 
                          columns === 4 ? "grid-cols-4" : 
                          "grid-cols-3";

  const displayName = menuKey === "start" ? "Start" : 
                     menuKey === "whoWeAre" ? "Who we are" :
                     menuKey === "manageBusiness" ? "Manage" :
                     menuKey === "services" ? "Grow" :
                     menuKey === "industry" ? "Industry" :
                     menuKey === "platforms" ? "Platform" : menuKey;

  // Refs for positioning calculation
  const parentRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [menuStyle, setMenuStyle] = useState<React.CSSProperties>({});

  useEffect(() => {
    const updatePosition = () => {
      if (!parentRef.current || !menuRef.current) return;

      const parentRect = parentRef.current.getBoundingClientRect();
      const menuWidth = parseInt(width);
      
      let leftPosition = 0;

      switch (position) {
        case "left-edge":
          leftPosition = 0;
          break;
        case "left":
          leftPosition = 0;
          break;
        case "center":
          leftPosition = parentRect.left + (parentRect.width / 2) - (menuWidth / 2);
          break;
        case "right":
          leftPosition = parentRect.right - menuWidth;
          break;
        case "right-edge":
          leftPosition = window.innerWidth - menuWidth;
          break;
        default:
          leftPosition = parentRect.left + (parentRect.width / 2) - (menuWidth / 2);
      }

      // Apply offset
      leftPosition += offsetX;

      // Ensure menu stays within viewport
      if (alignTo === "screen") {
        leftPosition = Math.max(0, Math.min(leftPosition, window.innerWidth - menuWidth));
      }

      setMenuStyle({
        width: width,
        left: `${leftPosition}px`,
        position: 'fixed' as const,
        top: `${parentRect.bottom + 12}px` // 12px = mt-3 equivalent
      });
    };

    updatePosition();
    window.addEventListener('resize', updatePosition);
    
    return () => window.removeEventListener('resize', updatePosition);
  }, [width, position, offsetX, alignTo]);

  return (
    <div
      ref={parentRef}
      key={menuKey}
      className="relative inline-flex items-center group"
      onMouseEnter={(e) => {
        const menu = e.currentTarget.querySelector(`[data-menu="${menuKey}"]`) as HTMLElement | null;
        if (!menu) return;
        menu.dataset.hover = "true";
        menu.classList.remove("pointer-events-none", "opacity-0", "translate-y-2");
        menu.classList.add("pointer-events-auto", "opacity-100", "translate-y-0");
      }}
      onMouseLeave={(e) => {
        const menu = e.currentTarget.querySelector(`[data-menu="${menuKey}"]`) as HTMLElement | null;
        if (!menu) return;
        menu.dataset.hover = "false";
        setTimeout(() => {
          if (menu.dataset.hover === "false") {
            menu.classList.add("pointer-events-none", "opacity-0", "translate-y-2");
            menu.classList.remove("pointer-events-auto", "opacity-100", "translate-y-0");
          }
        }, 200);
      }}
    >
      <NavLink
        to={navLinkPath}
        className={() =>
          `cursor-pointer text-[15px] tracking-[0.04em] uppercase transition-colors duration-200
           ${isActive ? "text-white font-semibold" : "text-[#8D8D8D] font-normal"}
           hover:text-white flex items-center gap-1`
        }
      >
        <span>{displayName}</span>
        <ChevronDown className="w-3 h-3 ml-1 transition-transform duration-150 group-hover:rotate-180" />
      </NavLink>

      <div
        ref={menuRef}
        data-menu={menuKey}
        style={menuStyle}
        className="
          fixed
          rounded-3xl bg-[#111111]/95 border border-[#262626]
          shadow-[0_32px_60px_rgba(0,0,0,0.80)]
          py-6 px-0
          transition-all duration-150 ease-out
          opacity-0 translate-y-2 pointer-events-none
          backdrop-blur-md z-50
        "
      >
        <div className="px-8 max-h-[70vh] overflow-y-auto no-scrollbar">
          <div className={`grid ${gridColumnsClass} gap-x-10 gap-y-6`}>
            {menuData.map((block, i) => {
              const IconComponent = getIconComponent(block.icon);
              return (
                <div key={i} className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-[#1C1C1C] text-white">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="text-[15px] font-semibold text-white">{block.title}</span>
                  </div>

                  {/* Flat items */}
                  {block.items && (
                    <div className="space-y-1.5">
                      {block.items.map((link, j) => (
                        <NavLink
                          key={j}
                          to={link.path}
                          className={({ isActive }) =>
                            `block text-[14px] leading-[1.4] transition-colors
                             ${isActive ? "text-white font-medium" : "text-[#C7C7C7] hover:text-white"}`
                          }
                        >
                          {link.label}
                        </NavLink>
                      ))}
                    </div>
                  )}

                  {/* Collapsible sections */}
                  {block.sections && (
                    <div className="space-y-3">
                      {block.sections.map((section) => (
                        <CollapsibleSection key={section.key} section={section} />
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- MAIN NAVIGATION COMPONENT --------------- */

export default function Navigation() {
  const location = useLocation();

  const isPlatformsActive = location.pathname.startsWith("/platforms");
  const isStartActive = location.pathname.startsWith("/start");
  const isManageBusinessActive = location.pathname.startsWith("/manage-business");
  const isServicesActive = location.pathname.startsWith("/services");
  const isIndustryActive = location.pathname.startsWith("/industry");
  const isAboutActive = location.pathname.startsWith("/about");

  return (
    <nav className="hidden lg:flex items-center gap-[40px]">
      {topLevelItems.map((item: NavItem, index: number) => {
        const path = item.path;
        const isPlatforms = path === "/platforms";
        const isStart = path === "/start-business";
        const isManageBusiness = path === "/manage-business";
        const isServices = path === "/services";
        const isIndustry = path === "/industry";
        const isAbout = path === "/about";
        const isExpand = path === "/expand-business";

        // Simple links (no dropdown)
        if (isExpand) {
          return (
            <NavLink
              key={index}
              to={item.path}
              className={({ isActive }) =>
                `cursor-pointer text-[15px] tracking-[0.04em] uppercase transition-colors duration-200
                 ${isActive ? "text-white font-semibold" : "text-[#8D8D8D] font-normal"}
                 hover:text-white`
              }
            >
              {item.name}
            </NavLink>
          );
        }

        // Render mega menus with precise positioning
        if (isAbout) {
          return (
            <MegaMenuRenderer
              key={index}
              menuData={whoWeAre}
              isActive={isAboutActive}
              menuKey="whoWeAre"
              width="500px"
              columns={3}
              position="right"
              offsetX={-20} // Adjust as needed
              alignTo="screen"
            />
          );
        }

        if (isServices) {
          return (
            <MegaMenuRenderer
              key={index}
              menuData={services}
              isActive={isServicesActive}
              menuKey="services"
              width="1200px"
              columns={3}
              position="center"
              alignTo="screen"
            />
          );
        }

        if (isIndustry) {
          return (
            <MegaMenuRenderer
              key={index}
              menuData={industry}
              isActive={isIndustryActive}
              menuKey="industry"
              width="960px"
              columns={4}
              position="center"
              offsetX={-100} // Adjust as needed
              alignTo="screen"
            />
          );
        }

        if (isManageBusiness) {
          return (
            <MegaMenuRenderer
              key={index}
              menuData={manageBusiness}
              isActive={isManageBusinessActive}
              menuKey="manageBusiness"
              width="1200px"
              columns={3}
              position="left"
              offsetX={10} // Adjust as needed
              alignTo="screen"
            />
          );
        }

        if (isPlatforms) {
          return (
            <MegaMenuRenderer
              key={index}
              menuData={platforms}
              isActive={isPlatformsActive}
              menuKey="platforms"
              width="960px"
              columns={4}
              position="right"
              offsetX={-10} // Adjust as needed
              alignTo="screen"
            />
          );
        }

        if (isStart) {
          return (
            <MegaMenuRenderer
              key={index}
              menuData={start}
              isActive={isStartActive}
              menuKey="start"
              width="1200px"
              columns={4}
              position="left"
              offsetX={20} // Adjust as needed
              alignTo="screen"
            />
          );
        }

        return null;
      })}
    </nav>
  );
}