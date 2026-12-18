
// import { useWellTrajectory } from  './hooks/useWellTrajectory';
// import type { SurveyStation } from    './domain/trajectory/types';

import { useWellTrajectory } from './hooks/useWellTrajectory';

const initialStations = [
    { id: '1', md: 0, inclination: 0, azimuth: 0 },
    { id: '2', md: 1000, inclination: 0, azimuth: 0 },
    { id: '3', md: 2000, inclination: 10, azimuth: 0 },
    { id: '4', md: 3000, inclination: 20, azimuth: 30 },
    { id: '5', md: 4000, inclination: 35, azimuth: 60 },
    { id: '6', md: 5000, inclination: 45, azimuth: 90 }
];

export default function App() {

    const {
        // stations,
        profile,
        addStation,
        updateStation,
        removeStation
    } = useWellTrajectory(initialStations);

    const handleAddStation = () => {

        addStation({
            id: crypto.randomUUID(),
            md: 6000,
            inclination: 50,
            azimuth: 100
        });
    };

    return (
        <div>
            <h2>Well Trajectory - Custom Hook</h2>

            <button onClick={handleAddStation}>
                Add Station
            </button>

            <table>
                <thead>
                    <tr>
                        <th>MD</th>
                        <th>Inc</th>
                        <th>Azi</th>
                        <th>TVD</th>
                        <th>DLS</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {profile.stations.map(station => (
                        <tr key={station.id}>
                            <td>
                                {station.md}
                            </td>

                            <td>
                                {station.inclination}
                            </td>

                            <td>
                                {station.azimuth}
                            </td>

                            <td>
                                {station.tvd.toFixed(2)}
                            </td>

                            <td>
                                {station.dls.toFixed(3)}
                            </td>

                            <td>
                                <button onClick={() => updateStation(station.id, { inclination: station.inclination + 1 })} >
                                    Increase Inc
                                </button>
                                <button onClick={() => removeStation(station.id)} >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <h3>Summary</h3>

            <p>
                Total MD: {profile.totalMeasuredDepth}
            </p>

            <p>
                Total TVD: {profile.totalTVD.toFixed(2)}
            </p>

            <p>
                Maximum DLS: {profile.maximumDLS.toFixed(3)}
            </p>
        </div>
    );
}
