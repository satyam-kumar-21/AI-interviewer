import { useEffect, useRef } from "react";

export const useCamera = () => {
    const videoRef = useRef();

    useEffect(() => {
        const startCam = async() => {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ video: true });
                videoRef.current.srcObject = stream;
            } catch (err) {
                console.error("Camera error:", err);
            }
        };
        startCam();
    }, []);

    return videoRef;
};