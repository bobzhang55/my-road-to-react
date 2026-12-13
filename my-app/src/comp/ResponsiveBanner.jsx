// import React from 'react';
import { useWindowWidth } from '../hook/windowWidth'; // adjust path as needed

export function ResponsiveBanner() {
    const width = useWindowWidth();
    const isMobile = width < 768;

    return (
        <div>
            <span>Current window width: <strong>{width}px.  </strong></span>
            {isMobile ? (
                <span>Showing mobile layout</span>
            ) : (
                <span>Showing desktop layout</span>
            )}
        </div>
    );
}
