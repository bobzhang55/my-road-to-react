import './App.css'


import { useState } from 'react';

import { WellTrajectoryModel } from './oop/WellTrajectoryModel';

// import type { SurveyStation } from'./domain/trajectory/types';

const initialStations//: SurveyStation[] 
    = [
        { id: '1', md: 0, inclination: 0, azimuth: 0 },
        { id: '2', md: 1000, inclination: 0, azimuth: 0 },
        { id: '3', md: 2000, inclination: 10, azimuth: 0 },
        { id: '4', md: 3000, inclination: 20, azimuth: 30 },
        { id: '5', md: 4000, inclination: 35, azimuth: 60 },
        { id: '6', md: 5000, inclination: 45, azimuth: 90 }
    ];

export default function App() {

    const [model] = useState(() => new WellTrajectoryModel(initialStations));

    const [, forceRender] = useState(0);

    const refresh = () => {
        forceRender(value => value + 1);
    };

    const handleAddStation = () => {

        model.addStation({
            id: crypto.randomUUID(),
            md: 6000,
            inclination: 50,
            azimuth: 100
        });

        refresh();
    };

    const profile = model.results;

    return (
        <div>
            <h2>Well Trajectory - OOP</h2>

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
                    </tr>
                </thead>

                <tbody>
                    {profile.stations.map(station => (
                        <tr key={station.id}>
                            <td>{station.md}</td>
                            <td>{station.inclination}</td>
                            <td>{station.azimuth}</td>
                            <td>{station.tvd.toFixed(2)}</td>
                            <td>{station.dls.toFixed(3)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}


// export default App
