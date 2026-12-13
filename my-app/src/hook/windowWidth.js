//a Hook that subscribes to an external event source for window width

// This code defines a custom React hook that tracks the browser window's width in real time 
// and triggers a component re-render whenever the user resizes their screen.
import { useEffect, useState } from 'react';

export function useWindowWidth() {

    const [width, setWidth] =
        useState(window.innerWidth);

    useEffect(() => {

        const handleResize = () => {
            setWidth(window.innerWidth);
        };

        window.addEventListener(
            'resize',
            handleResize
        );

        return () => {
            window.removeEventListener(
                'resize',
                handleResize
            );
        };

    }, []);

    return width;
}