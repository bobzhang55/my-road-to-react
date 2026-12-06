
import './App.css'
import { ComponentA } from './comp/CounterA';
import { ComponentB } from './comp/CounterB';
import { TemperatureComp } from './comp/TemperatureComp';

const App = () => {

    return (
        <div>
            <h2>Counters</h2>
            <ComponentA />
            <ComponentB />

            <TemperatureComp />
        </div>
    );
}

export default App;