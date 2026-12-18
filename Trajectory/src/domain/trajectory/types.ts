
export interface SurveyStation {
    id: string;
    md: number;
    inclination: number;
    azimuth: number;
}

export interface TrajectoryResult extends SurveyStation {
    tvd: number;
    dls: number;
}

export interface TrajectoryProfile {
    stations: TrajectoryResult[];
    totalMeasuredDepth: number;
    totalTVD: number;
    maximumDLS: number;
}
