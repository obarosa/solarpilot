"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";

interface AccordionContextValue {
    openItem: string;
    setOpenItem: (val: string) => void;
    type: "single";
}
const AccordionContext = React.createContext<AccordionContextValue>({
    openItem: "",
    setOpenItem: () => { },
    type: "single",
});

export function Accordion({
    children,
    type = "single",
    collapsible: _collapsible = false,
    className = "",
}: {
    children: React.ReactNode;
    type?: "single";
    collapsible?: boolean;
    className?: string;
}) {
    const [openItem, setOpenItem] = React.useState("");

    const handleSetOpenItem = (val: string) => {
        setOpenItem(prev => prev === val ? "" : val);
    };

    return (
        <AccordionContext.Provider value={{ openItem, setOpenItem: handleSetOpenItem, type }}>
            <div className={className}>{children}</div>
        </AccordionContext.Provider>
    );
}

export function AccordionItem({
    value,
    children,
    className = "",
}: {
    value: string;
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <div data-value={value} className={className}>
            {React.Children.map(children, child =>
                React.isValidElement(child)
                    ? React.cloneElement(child as React.ReactElement<{ itemValue?: string }>, { itemValue: value })
                    : child
            )}
        </div>
    );
}

export function AccordionTrigger({
    children,
    className = "",
    itemValue,
}: {
    children: React.ReactNode;
    className?: string;
    itemValue?: string;
}) {
    const { openItem, setOpenItem } = React.useContext(AccordionContext);
    const isOpen = openItem === itemValue;

    return (
        <button
            type="button"
            onClick={() => itemValue && setOpenItem(itemValue)}
            className={`flex w-full items-center justify-between font-medium transition-all hover:underline ${className}`}
            data-state={isOpen ? "open" : "closed"}
        >
            {children}
            <ChevronDown
                className={`h-4 w-4 shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
            />
        </button>
    );
}

export function AccordionContent({
    children,
    className = "",
    itemValue,
}: {
    children: React.ReactNode;
    className?: string;
    itemValue?: string;
}) {
    const { openItem } = React.useContext(AccordionContext);
    const isOpen = openItem === itemValue;

    return (
        <div
            className={`overflow-hidden transition-all duration-200 ${isOpen ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"}`}
        >
            <div className={className}>{children}</div>
        </div>
    );
}
