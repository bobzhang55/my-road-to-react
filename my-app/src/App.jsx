import * as React from 'react';
import './App.css'

function useCounter(initialValue = 0) {
    const [count, setCount] = React.useState(initialValue);

    const increment = () => {
        setCount(prev => prev + 1);
    };

    const decrement = () => {
        setCount(prev => prev - 1);
    };

    const reset = () => {
        setCount(initialValue);
    };

    return {
        count,
        increment,
        decrement,
        reset
    };
}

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