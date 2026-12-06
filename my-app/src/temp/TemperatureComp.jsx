import { useState } from 'react';

export function TemperatureComp() {

    const [temperature, setTemperature] = useState(
        new Temperature()
    );

    const increase = () => {
        setTemperature(prev => {
            prev.increase();
            return prev;
        });
    };

    return (
        <button onClick={increase}>
            Temperature: {temperature.value}
        </button>
    );
}

class Temperature {
    celsius = 1;

    get value() {
        return this.celsius;
    }

    increase() {
        this.celsius += 1;
    }
}
