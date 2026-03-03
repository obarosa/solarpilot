"use client";

import * as React from "react";
import { Controller, FormProvider, type FieldValues, type FieldPath, type Control } from "react-hook-form";

// Form wrapper - wraps react-hook-form's FormProvider
export function Form<TFieldValues extends FieldValues>({
    children,
    ...methods
}: React.PropsWithChildren<ReturnType<typeof import("react-hook-form").useForm<TFieldValues>>>) {
    return <FormProvider {...methods}>{children}</FormProvider>;
}

// FormField
export function FormField<
    TFieldValues extends FieldValues = FieldValues,
    TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>({
    control,
    name,
    render,
}: {
    control: Control<TFieldValues>;
    name: TName;
    render: (props: { field: { value: unknown; onChange: (...args: unknown[]) => void; onBlur: () => void; name: string } }) => React.ReactElement;
}) {
    return (
        <Controller
            control={control}
            name={name}
            render={({ field }) => render({ field: field as unknown as { value: unknown; onChange: (...args: unknown[]) => void; onBlur: () => void; name: string } })}
        />
    );
}

// FormItem
export function FormItem({ children, className = "" }: { children: React.ReactNode; className?: string }) {
    return <div className={`space-y-2 ${className}`}>{children}</div>;
}

// FormLabel
export function FormLabel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
    return <label className={`text-sm font-medium ${className}`}>{children}</label>;
}

// FormControl
export function FormControl({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}

// FormMessage
export function FormMessage({ className = "", children }: { className?: string; children?: React.ReactNode }) {
    return children ? <p className={`text-xs ${className}`}>{children}</p> : null;
}
