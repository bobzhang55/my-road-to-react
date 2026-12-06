import { useState } from 'react';

export function TemperatureComp() {
    // Pass a function to useState so `new Temperature()` only runs on initial mount
    const [temperature, setTemperature] = useState(() => new Temperature());

    const increase = () => {
        setTemperature(prev => prev.increase());
    };

    return (
        <button onClick={increase}>
            Temperature: {temperature.value}
        </button>
    );
}

class Temperature {
    constructor(celsius = 1) {
        this.celsius = celsius;
    }

    get value() {
        return this.celsius;
    }

    increase() {
        return new Temperature(this.celsius + 1);
    }
}
