import { useState } from "react";

export function useCounterViewModel() {

    const [count, setCount] = useState(0);

    const incrementCommand = () => {
        setCount(previous => previous + 1);
    };

    return {
        count,
        incrementCommand
    };
}