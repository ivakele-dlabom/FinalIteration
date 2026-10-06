import React from "react";

interface ShimmerAttentionProps {
    children: React.ReactNode;
    className?: string;
    active?: boolean; // toggle the effect on/off, e.g. only while unread
}

export default function ShimmerAttention({
                                             children,
                                             className = "",
                                             active = true,
                                         }: ShimmerAttentionProps) {
    return (
        <div className={`relative overflow-hidden ${className}`}>
            {children}
            {active && (
                <div className="pointer-events-none absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/40 to-transparent" />
            )}
        </div>
    );
}