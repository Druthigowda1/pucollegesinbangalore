import React, { useState, useEffect } from "react";
import { useSpring, animated } from "@react-spring/web";

// FollowCursor component
const FollowCursor = ({ children, hoverScale = 1.5 }) => {
    const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
    const [hovered, setHovered] = useState(false);

    // Use spring for smooth cursor effect
    const [{ x, y, scale }, api] = useSpring(() => ({
        x: 0,
        y: 0,
        scale: 1,
    }));

    // Mouse move handler
    const onMouseMove = (e) => {
        setCursorPos({
            x: e.clientX,
            y: e.clientY,
        });
    };

    // Mouse enter handler for scaling
    const onMouseEnter = () => {
        setHovered(true);
        api.start({ scale: hoverScale });
    };

    // Mouse leave handler for resetting scale
    const onMouseLeave = () => {
        setHovered(false);
        api.start({ scale: 1 });
    };

    useEffect(() => {
        window.addEventListener("mousemove", onMouseMove);

        return () => {
            window.removeEventListener("mousemove", onMouseMove);
        };
    }, []);

    // Update cursor position smoothly with spring
    useEffect(() => {
        api.start({
            x: cursorPos.x - 10, // offset by 10px
            y: cursorPos.y - 10,
        });
    }, [cursorPos, api]);

    return (
        <>
            <animated.div
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    zIndex: 1000,
                    pointerEvents: "none",
                    borderRadius: "50%",
                    width: "20px",
                    height: "20px",
                    backgroundColor: hovered ? "blue" : "gray",
                    transform: `translate3d(${x}px, ${y}px, 0) scale(${scale})`,
                    transition: "transform 0.1s ease",
                }}
            ></animated.div>

            <div
                onMouseEnter={onMouseEnter}
                onMouseLeave={onMouseLeave}
                style={{ display: "inline-block" }}
            >
                {children}
            </div>
        </>
    );
};

export default FollowCursor;
