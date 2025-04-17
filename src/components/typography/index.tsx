import React, { JSX } from "react";
import clsx from "clsx";

interface TypographyProps extends React.HTMLAttributes<HTMLParagraphElement> {
    as?: keyof JSX.IntrinsicElements; // can h1, h2, p, etc.
    size?: number;
    weight?: number;
    lineHeight?: number;
    letterSpacing?: number;
    color?: string;
    noDarkMode?: boolean;
    className?: string;
}

const Typography: React.FC<TypographyProps> = ({
    as: Tag = "p",
    size = 16,
    weight = 400,
    lineHeight,
    letterSpacing,
    color = "#070707",
    noDarkMode = false,
    className = "",
    children,
    ...props
}) => {
    return React.createElement(
        Tag,
        {
            className: clsx(
                `text-[${color}]`,
                !noDarkMode && "dark:text-white",
                className
            ),
            style: {
                fontSize: `${size}px`,
                fontWeight: `${weight}`,
                lineHeight: lineHeight ? `${lineHeight}px` : "normal",
                letterSpacing: letterSpacing ? `${letterSpacing}px` : "normal",
            },
            ...props,
        },
        children
    );
};

export default Typography;
