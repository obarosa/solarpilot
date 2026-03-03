"use client";

import * as React from "react";

interface RadioGroupContextValue {
    value: string;
    onValueChange: (val: string) => void;
}
const RadioGroupContext = React.createContext<RadioGroupContextValue>({
    value: "",
    onValueChange: () => { },
});

export function RadioGroup({
    children,
    value,
    defaultValue = "",
    onValueChange,
    className = "",
}: {
    children: React.ReactNode;
    value?: string;
    defaultValue?: string;
    onValueChange?: (val: string) => void;
    className?: string;
}) {
    const [internalValue, setInternalValue] = React.useState(defaultValue);
    const controlled = value !== undefined;
    const current = controlled ? value! : internalValue;

    const handleChange = (val: string) => {
        if (!controlled) setInternalValue(val);
        onValueChange?.(val);
    };

    return (
        <RadioGroupContext.Provider value={{ value: current, onValueChange: handleChange }}>
            <div role="radiogroup" className={className}>{children}</div>
        </RadioGroupContext.Provider>
    );
}

export function RadioGroupItem({
    value,
    className = "",
    id,
}: {
    value: string;
    className?: string;
    id?: string;
}) {
    const { value: selected, onValueChange } = React.useContext(RadioGroupContext);
    const isSelected = selected === value;

    return (
        <button
            type="button"
            role="radio"
            aria-checked={isSelected}
            id={id}
            onClick={() => onValueChange(value)}
            className={`h-4 w-4 rounded-full border-2 transition-colors ${isSelected ? "border-[hsl(32,95%,54%)] bg-[hsl(32,95%,54%)]" : "border-slate-500 bg-transparent"} ${className}`}
        />
    );
}
