import { useState, useCallback } from 'react';
import { Temperature } from '../model/temperature';

export const useTemperature = (initialValue = 0) => {
    // Pass an initializer function () => new Temperature() so it only runs once on mount
    const [temperature, setTemperature] = useState(() => new Temperature(initialValue, 'C'));

    // Use the functional updater (prev => ...) so handlers stay stable and never use stale state
    const increment = useCallback(() => {
        setTemperature((prev) => prev.increase());
    }, []);

    const decrement = useCallback(() => {
        setTemperature((prev) => prev.decrease());
    }, []);

    const reset = useCallback(() => {
        setTemperature((prev) => prev.reset());
    }, []);

    const toggleUnit = useCallback(() => {
        setTemperature((prev) => prev.toggleUnit());
    }, []);

    return {
        temperature,
        increment,
        decrement,
        reset,
        toggleUnit
    };
}