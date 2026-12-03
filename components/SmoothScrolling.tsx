
"use client";

import { ReactLenis, type LenisRef } from "lenis/react";
import { cancelFrame, frame } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

export default function SmoothScroll({
    children,
}: {
    children: ReactNode;
}) {
    const lenisRef = useRef<LenisRef>(null);

    useEffect(() => {
        const update = ({ timestamp }: { timestamp: number }) => {
            lenisRef.current?.lenis?.raf(timestamp);
        };

        frame.setup(update, true);

        return () => cancelFrame(update);
    }, []);

    return (
        <ReactLenis
            root
            options={{
                autoRaf: false,
                anchors: true,
                lerp: 0.03,
            }}
            ref={lenisRef}
        >
            {children}
        </ReactLenis>
    );
}
