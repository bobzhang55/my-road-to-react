
import './App.css'
import { ComponentA } from './comp/CounterA';
import { ComponentB } from './comp/CounterB';
import { TemperatureComp } from './comp/TemperatureComp';
import { WellTrajectoryComponent } from './comp/WellTrajectoryComponent';

const App = () => {

    return (
        <div>
            <h2>Counters</h2>
            <ComponentA />
            <ComponentB />

            <TemperatureComp />
            <WellTrajectoryComponent />
        </div>
    );
}

export default App;