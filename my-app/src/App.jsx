
import './App.css'
import { ComponentA } from './ComponentA';
import { ComponentB } from './ComponentB';

import { TemperatureComp as TemperatureComp } from './temp/TemperatureComp';

const App = () => {

    return (
        // <div>
        //     <h2>Counters</h2>
        //     <ComponentA />
        //     <ComponentB />         
        // </div>
        <TemperatureComp />

    );
}

export default App;