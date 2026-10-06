import React, { useEffect, useRef } from "react";
import confetti from "canvas-confetti";

interface ConfettiTextProps {
    children: React.ReactNode;
    className?: string;
}

export default function ConfettiText({ children, className }: ConfettiTextProps) {
    const spanRef = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const el = spanRef.current;
        if (!el) return;

        const rect = el.getBoundingClientRect();

        // canvas-confetti's origin is 0–1, relative to the viewport
        const origin = {
            x: (rect.left + rect.width / 2) / window.innerWidth,
            y: (rect.top + rect.height / 2) / window.innerHeight,
        };

        confetti({
            particleCount: 100,
            spread: 70,
            origin,
        });
    }, []); // runs once, when this component mounts (i.e. every page load)

    return (
        <span ref={spanRef} className={className}>
      {children}
    </span>
    );
}