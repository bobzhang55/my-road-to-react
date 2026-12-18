
import type { SurveyStation, TrajectoryProfile } from '../domain/trajectory/types';

import { calculateTrajectory } from '../domain/trajectory/calculations';

export class WellTrajectoryModel {

    private surveyStations: SurveyStation[] = [];

    private profile: TrajectoryProfile = calculateTrajectory([]);

    constructor(initialStations: SurveyStation[] = []) {

        this.setSurveyStations(initialStations);
    }

    get stations(): SurveyStation[] {
        return this.surveyStations.map(station => ({ ...station }));
    }

    get results(): TrajectoryProfile { return this.profile; }

    setSurveyStations(stations: SurveyStation[]): void {
        const nextStations = stations.map(station => ({ ...station }));
        const nextProfile = calculateTrajectory(nextStations);

        this.surveyStations = nextStations;
        this.profile = nextProfile;
    }

    addStation(station: SurveyStation): void {
        this.setSurveyStations([...this.surveyStations, station]);
    }

    updateStation(id: string, changes: Partial<SurveyStation>): void {
        this.setSurveyStations(
            this.surveyStations.map(station => station.id === id ? { ...station, ...changes, id } : station)
        );
    }

    removeStation(id: string): void {
        this.setSurveyStations(this.surveyStations.filter(station => station.id !== id));
    }

    getTVD(md: number): number | undefined {
        return this.profile.stations.find(station => station.md === md)?.tvd;
    }

    getDLS(md: number): number | undefined {
        return this.profile.stations.find(station => station.md === md)?.dls;
    }
}
