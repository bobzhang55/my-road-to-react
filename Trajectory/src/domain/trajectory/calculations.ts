
import type {
    SurveyStation,
    TrajectoryResult,
    TrajectoryProfile
} from './types';

const DEG_TO_RAD = Math.PI / 180;
const RAD_TO_DEG = 180 / Math.PI;

function clamp(value: number): number {
    return Math.max(-1, Math.min(1, value));
}

function toRadians(degrees: number): number {
    return degrees * DEG_TO_RAD;
}

export function calculateDogleg(
    inc1: number,
    azi1: number,
    inc2: number,
    azi2: number
): number {

    const i1 = toRadians(inc1);
    const i2 = toRadians(inc2);

    const a1 = toRadians(azi1);
    const a2 = toRadians(azi2);

    const cosDogleg =
        Math.cos(i1) * Math.cos(i2) +
        Math.sin(i1) * Math.sin(i2) *
        Math.cos(a2 - a1);

    return Math.acos(clamp(cosDogleg));
}

export function calculateRatioFactor(
    dogleg: number
): number {

    if (Math.abs(dogleg) < 1e-10) {
        return 1;
    }

    return (
        2 * Math.tan(dogleg / 2) / dogleg
    );
}

export function calculateTrajectory(
    input: SurveyStation[]
): TrajectoryProfile {

    if (input.length === 0) {
        return {
            stations: [],
            totalMeasuredDepth: 0,
            totalTVD: 0,
            maximumDLS: 0
        };
    }

    const sorted = [...input].sort(
        (a, b) => a.md - b.md
    );

    for (let i = 0; i < sorted.length; i++) {

        const station = sorted[i];

        if (
            !Number.isFinite(station.md) ||
            !Number.isFinite(station.inclination) ||
            !Number.isFinite(station.azimuth)
        ) {
            throw new Error(
                `Invalid survey values at station ${i + 1}`
            );
        }

        if (station.md < 0) {
            throw new Error('MD cannot be negative.');
        }

        if (
            station.inclination < 0 ||
            station.inclination > 180
        ) {
            throw new Error(
                'Inclination must be between 0 and 180 degrees.'
            );
        }

        if (
            station.azimuth < 0 ||
            station.azimuth >= 360
        ) {
            throw new Error(
                'Azimuth must be between 0 and 360 degrees.'
            );
        }

        if (
            i > 0 &&
            station.md <= sorted[i - 1].md
        ) {
            throw new Error(
                'Measured depths must be unique and increasing.'
            );
        }
    }

    let currentTVD = 0;
    let maximumDLS = 0;

    const results: TrajectoryResult[] = [];

    for (let i = 0; i < sorted.length; i++) {

        const current = sorted[i];

        let dls = 0;

        if (i > 0) {

            const previous = sorted[i - 1];

            const deltaMD =
                current.md - previous.md;

            const dogleg = calculateDogleg(
                previous.inclination,
                previous.azimuth,
                current.inclination,
                current.azimuth
            );

            const ratioFactor =
                calculateRatioFactor(dogleg);

            const inc1 = toRadians(
                previous.inclination
            );

            const inc2 = toRadians(
                current.inclination
            );

            const deltaTVD =
                (deltaMD / 2) *
                (Math.cos(inc1) + Math.cos(inc2)) *
                ratioFactor;

            currentTVD += deltaTVD;

            dls =
                dogleg * RAD_TO_DEG /
                deltaMD * 100;

            maximumDLS = Math.max(
                maximumDLS,
                dls
            );
        }

        results.push({
            ...current,
            tvd: currentTVD,
            dls
        });
    }

    const last = results[results.length - 1];

    return {
        stations: results,
        totalMeasuredDepth: last.md,
        totalTVD: last.tvd,
        maximumDLS
    };
}
