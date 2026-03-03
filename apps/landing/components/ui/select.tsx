"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";

// Select Context
interface SelectContextValue {
    value: string;
    onValueChange: (val: string) => void;
    open: boolean;
    setOpen: (open: boolean) => void;
}
const SelectContext = React.createContext<SelectContextValue>({
    value: "",
    onValueChange: () => { },
    open: false,
    setOpen: () => { },
});

export function Select({
    children,
    onValueChange,
    defaultValue = "",
}: {
    children: React.ReactNode;
    onValueChange?: (value: string) => void;
    defaultValue?: string;
}) {
    const [value, setValue] = React.useState(defaultValue);
    const [open, setOpen] = React.useState(false);

    const handleChange = (val: string) => {
        setValue(val);
        onValueChange?.(val);
        setOpen(false);
    };

    return (
        <SelectContext.Provider value={{ value, onValueChange: handleChange, open, setOpen }}>
            <div className="relative">{children}</div>
        </SelectContext.Provider>
    );
}

export function SelectTrigger({ className = "", style, children }: { className?: string; style?: React.CSSProperties; children?: React.ReactNode }) {
    const { open, setOpen } = React.useContext(SelectContext);
    return (
        <button
            type="button"
            onClick={() => setOpen(!open)}
            style={style}
            className={`flex h-10 w-full items-center justify-between rounded-lg border border-[hsl(var(--input))] bg-transparent px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring))] ${className}`}
        >
            {children}
            <ChevronDown className={`w-4 h-4 opacity-50 transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
    );
}

export function SelectValue({ placeholder }: { placeholder?: string }) {
    const { value } = React.useContext(SelectContext);
    return <span className={value ? "" : "text-[hsl(var(--muted-foreground))]"}>{value || placeholder}</span>;
}

export function SelectContent({ className = "", style, children }: { className?: string; style?: React.CSSProperties; children: React.ReactNode }) {
    const { open } = React.useContext(SelectContext);
    if (!open) return null;
    return (
        <div className={`absolute z-50 mt-1 w-full rounded-lg border border-[hsl(var(--border))] bg-white shadow-lg py-1 ${className}`} style={style}>
            {children}
        </div>
    );
}

export function SelectItem({ value, children, className = "" }: { value: string; children: React.ReactNode; className?: string }) {
    const { onValueChange, value: selected } = React.useContext(SelectContext);
    return (
        <div
            onClick={() => onValueChange(value)}
            className={`px-3 py-2 text-sm cursor-pointer hover:bg-[hsl(var(--muted))] ${selected === value ? "font-semibold" : ""} ${className}`}
        >
            {children}
        </div>
    );
}
