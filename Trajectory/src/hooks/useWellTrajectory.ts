import {
    useMemo,
    useState
} from 'react';

import type {
    SurveyStation,
    TrajectoryProfile
} from '../domain/trajectory/types';

import {
    calculateTrajectory
} from '../domain/trajectory/calculations';

export function useWellTrajectory(initialStations: SurveyStation[] = []) {

    // 1. React owns the source data.
    const [stations, setStations] = useState<SurveyStation[]>(() => initialStations.map(s => ({ ...s })));

    // 2. Add a survey station.
    const addStation = (station: SurveyStation) => {

        setStations(previous => [
            ...previous,
            station
        ]);
    };

    // 3. Update a survey station.
    const updateStation = (
        id: string,
        changes: Partial<SurveyStation>
    ) => {

        setStations(previous =>
            previous.map(station =>
                station.id === id
                    ? { ...station, ...changes, id }
                    : station
            )
        );
    };

    // 4. Remove a survey station.
    const removeStation = (id: string) => {

        setStations(previous =>
            previous.filter(
                station => station.id !== id
            )
        );
    };

    // 5. Calculate trajectory.
    const profile: TrajectoryProfile = useMemo(
        () => calculateTrajectory(stations),
        [stations]
    );

    // 6. Expose state and operations.
    return {
        stations,
        profile,

        addStation,
        updateStation,
        removeStation,

        setStations
    };
}
