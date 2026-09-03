import {useAuthImage} from "@/lib/useAuthImage.ts";
import type {CSSProperties} from "react";

interface AuthImageProps {
    path: string | null | undefined;
    alt: string;
    className?: string;
    style?: CSSProperties;
}

/**
 * An <img> that loads its source from a protected backend endpoint using the JWT token.
 * Renders nothing until the image has loaded.
 */
export default function AuthImage({path, alt, className, style}: AuthImageProps) {
    const src = useAuthImage(path);

    if (!src) return null;

    return <img src={src} alt={alt} className={className} style={style}/>;
}
