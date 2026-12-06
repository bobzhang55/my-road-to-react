import { useState } from 'react';
import { Temperature } from '../model/temperature';

export const useTemperature = (initialValue = 0) => {
    // Pass an initializer function () => new Temperature() so it only runs once on mount
    const [temperature, setTemperature] = useState(() => new Temperature(initialValue, 'C'));

    const increment = () => setTemperature(prev => prev.increase());
    const decrement = () => setTemperature(prev => prev.decrease());
    const reset = () => setTemperature(prev => prev.reset());
    const toggleUnit = () => setTemperature(prev => prev.toggleUnit());

    return {
        temperature,
        increment,
        decrement,
        reset,
        toggleUnit
    };
}