import { useState } from 'react';

export function TemperatureComp() {

    const [temperature] = useState(
        new Temperature()
    );

    const increase = () => {
        temperature.increase();
    };

    return (
        <button onClick={increase}>
            Temperature: {temperature.value}
        </button>
    );
}

class Temperature {
    celsius = 10;

    get value() {
        return this.celsius;
    }

    increase() {
        this.celsius += 1;
    }
}
