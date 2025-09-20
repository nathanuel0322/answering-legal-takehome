import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    className?: string;
}

function Button({ children, className = "", ...props }: ButtonProps) {
    return (
        <button
            className={`px-5 py-3 font-semibold text-white bg-accent hover:bg-primary rounded-xl cursor-pointer w-fit ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}

export default Button;
