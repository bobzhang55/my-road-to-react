import { TrajectoryPanel } from './comp/TrajectoryPanel';
import './App.css'
import { ComponentA } from './comp/CounterA';
import { ComponentB } from './comp/CounterB';
import { TemperatureComp } from './comp/TemperatureComp';
import { WellTrajectoryComponent_0 } from './comp/WellTrajectoryComponent_0';
import { WellTrajectoryComponent } from './comp/WellTrajectoryComponent';

const App = () => {

    return (
        <div>
            <h2>Counters</h2>
            <div class="container">
                <div class="panel">
                    <ComponentA />
                </div>
                <div class="panel">
                    <ComponentB />
                </div>
            </div> 

            <div class="container">
                <div class="panel"> <TemperatureComp /></div>
                
                <div class="panel">
                    <TrajectoryPanel />
                </div>
                <div class="panel">
                    <WellTrajectoryComponent_0 />
                </div>
                <div class="panel">
                    <WellTrajectoryComponent />
                </div>
               
            </div>

        </div>
    );
}

export default App;

// <div class="container">
//     <div class="panel"></div>
//     <div class="panel"></div>
// </div>