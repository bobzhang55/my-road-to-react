import * as React from 'react';
import './App.css'
import { useCounter } from './counter';

const App = () => {
    const {
        count,
        increment,
        decrement,
        reset
    } = useCounter(10);

    return (
        <div>
            <h2>{count}</h2>

            <button onClick={increment}>
                Increment
            </button>

            <button onClick={decrement}>
                Decrement
            </button>

            <button onClick={reset}>
                Reset
            </button>
        </div>
    );
}

export default App;