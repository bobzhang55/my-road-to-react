// hooks/useWellTrajectory.ts

import { useMemo, useState } from 'react';

import { WellTrajectory } from '../model/wellTrajectory';

export function useWellTrajectory() {

    const [measuredDepth, setMeasuredDepth] =
        useState(10000);

    const [inclination, setInclination] =
        useState(30);

    const [azimuth, setAzimuth] =
        useState(45);

    const trajectory = useMemo(
        () => new WellTrajectory(
            measuredDepth,
            inclination,
            azimuth
        ),
        [measuredDepth, inclination, azimuth]
    );

    // const tvd = trajectory.calculateTVD();

    return {
        measuredDepth,
        inclination,
        azimuth,

        setMeasuredDepth,
        setInclination,
        setAzimuth,

        // tvd,
        trajectory
    };
}