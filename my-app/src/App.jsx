import { TrajectoryPanel } from './comp/TrajectoryPanel';
import './App.css'
import { ComponentA } from './comp/CounterA';
import { ComponentB } from './comp/CounterB';
import { ComponentC } from './comp/CounterC';
import { TemperatureComp } from './comp/TemperatureComp';
import { WellTrajectoryComponent_0 } from './comp/WellTrajectoryComponent_0';
import { WellTrajectoryComponent } from './comp/WellTrajectoryComponent';

const App = () => {

    return (
        <div>
            <h2>Counters</h2>
            <div className="container">
                <div className="panel">
                    <ComponentA />
                </div>
                    <div className="panel">
                        <ComponentB />
                    </div>
                     <div className="panel">
                        <ComponentC />
                    </div>
            </div> 

            <div className="container">
                <div className="panel"> <TemperatureComp /></div>
                
                <div className="panel">
                    <TrajectoryPanel />
                </div>
                <div className="panel">
                    <WellTrajectoryComponent_0 />
                </div>
                <div className="panel">
                    <WellTrajectoryComponent />
                </div>
               
            </div>

        </div>
    );
}

export default App;

// <div className="container">
//     <div className="panel"></div>
//     <div className="panel"></div>
// </div>