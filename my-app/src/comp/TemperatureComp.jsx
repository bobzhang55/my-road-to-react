import { useTemperature } from '../hook/temperature';

export function TemperatureComp() {
    const { temperature, increment, decrement, reset, toggleUnit } = useTemperature(0);

    return (
        <div>
            <h2>
                {temperature.value} °{temperature.unit}
                {/* temperature.celsius} °{temperature.unit} */}
            </h2>

            <button onClick={increment}>
                Increment
            </button>

            <button onClick={decrement}>
                Decrement
            </button>

            <button onClick={reset}>
                Reset
            </button>

            <button onClick={toggleUnit}>
                Switch to {temperature.unit === 'C' ? 'Fahrenheit (°F)' : 'Celsius (°C)'}
            </button>
        </div>
    );
}
