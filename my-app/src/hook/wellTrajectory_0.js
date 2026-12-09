import { useState } from 'react';

export function useWellTrajectory_0() {

    const [measuredDepth, setMeasuredDepth] =
        useState(10000);

    const [inclination, setInclination] =
        useState(30);

    const [azimuth, setAzimuth] =
        useState(45);

    const tvd =
        measuredDepth *
        Math.cos(inclination * Math.PI / 180);

    return {
        measuredDepth,
        inclination,
        azimuth,

        setMeasuredDepth,
        setInclination,
        setAzimuth,

        tvd
    };
}