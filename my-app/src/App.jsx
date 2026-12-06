
import './App.css'
import { ComponentA } from './ComponentA';
import { ComponentB } from './ComponentB';

const App = () => {

    return (
        <div>
            <h2>Counters</h2>
            <ComponentA />
            <ComponentB />         
        </div>
    );
}

export default App;