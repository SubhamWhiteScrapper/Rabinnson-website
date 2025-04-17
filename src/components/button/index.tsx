import React from "react";
import clsx from "clsx";

import Icons from "../icon";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "form";
}

const Button: React.FC<ButtonProps> = ({
    variant = "primary",
    className,
    children,
    ...props
}) => {
    return (
        <button
            className={clsx(
                "flex rounded-full font-semibold cursor-pointer",
                {
                    "bg-[#070707] text-white items-center gap-[24px] p-[6px] pl-[24px]": variant === "primary",
                    "bg-[#fff] text-[#070707] items-center gap-[24px] p-[6px] pl-[24px] ": variant === "secondary",
                    "bg-green-600 text-white hover:bg-green-700 focus:ring-green-500": variant === "form",
                },
                className
            )}
            {...props}
        >
            {children}
            <div
                className={clsx(
                    "w-[40px] h-[40px] p-[10px] rounded-full",
                    {
                        "bg-white": variant === "primary",
                        "bg-[#070707]": variant === "secondary",
                        "hidden": variant === "form",
                    },
                )}>
                <Icons name="arrowRight" color={variant === "primary" ? "#070707" : "#fff"}  noDarkMode/>
            </div>
        </button>
    );
};

export default Button;
