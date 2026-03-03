"use client";

import * as React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "default" | "outline" | "ghost";
    size?: "default" | "lg" | "sm" | "icon";
}

export function Button({ className = "", variant = "default", size = "default", children, ...props }: ButtonProps) {
    const base = "inline-flex items-center justify-center font-semibold transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
        default: "bg-[hsl(32,95%,54%)] text-white hover:brightness-110",
        outline: "border-2 border-[hsl(var(--border))] bg-transparent hover:bg-[hsl(var(--muted))]",
        ghost: "bg-transparent hover:bg-[hsl(var(--muted))]",
    };

    const sizes = {
        default: "h-10 px-4 py-2 rounded-lg text-sm",
        lg: "h-12 px-6 py-3 rounded-xl text-base",
        sm: "h-8 px-3 py-1 rounded-md text-sm",
        icon: "h-10 w-10 rounded-lg",
    };

    return (
        <button
            className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}
