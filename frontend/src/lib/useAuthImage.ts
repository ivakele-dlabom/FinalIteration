import {useEffect, useState} from "react";
import {BASE_URL} from "./constants.ts";

/**
 * Fetches an image from a protected backend endpoint using the JWT token,
 * and returns a blob object URL that can be used directly in an <img src>.
 *
 * The backend image endpoints (species photos, range maps, first photo) require
 * an Authorization header, which a plain <img src> cannot send. This hook fetches
 * the bytes with the token and converts the response to an object URL.
 *
 * @param path A path relative to the backend (e.g. "/api/species/1/photos/first")
 *             or a full URL. Pass null/empty to skip fetching.
 */
export function useAuthImage(path: string | null | undefined): string | null {
    const [objectUrl, setObjectUrl] = useState<string | null>(null);

    useEffect(() => {
        let revoked = false;
        let createdUrl: string | null = null;

        if (!path) {
            setObjectUrl(null);
            return;
        }

        const url = path.startsWith("http") ? path : `${BASE_URL}${path}`;

        async function fetchImage() {
            try {
                const token = localStorage.getItem("token");
                const response = await fetch(url, {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                if (!response.ok) {
                    if (!revoked) setObjectUrl(null);
                    return;
                }

                const blob = await response.blob();
                createdUrl = URL.createObjectURL(blob);

                if (!revoked) {
                    setObjectUrl(createdUrl);
                } else {
                    URL.revokeObjectURL(createdUrl);
                }
            } catch (err) {
                console.error("Could not load image:", err);
                if (!revoked) setObjectUrl(null);
            }
        }

        fetchImage();

        return () => {
            revoked = true;
            if (createdUrl) {
                URL.revokeObjectURL(createdUrl);
            }
        };
    }, [path]);

    return objectUrl;
}

/**
 * Fetches an image with the JWT token and returns an object URL (promise-based),
 * for use when you need to load images imperatively (e.g. a list of photos).
 * Caller is responsible for revoking the returned URL with URL.revokeObjectURL.
 */
export async function fetchAuthImage(path: string): Promise<string | null> {
    try {
        const url = path.startsWith("http") ? path : `${BASE_URL}${path}`;
        const token = localStorage.getItem("token");
        const response = await fetch(url, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (!response.ok) {
            return null;
        }

        const blob = await response.blob();
        return URL.createObjectURL(blob);
    } catch (err) {
        console.error("Could not load image:", err);
        return null;
    }
}
