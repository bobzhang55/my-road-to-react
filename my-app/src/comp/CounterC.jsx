import { useCounterStore } from "../store/counter";

export function ComponentC() {
    const decrement = useCounterStore((state) => state.decrement);
    const reset = useCounterStore((state) => state.reset);
    const setCount = useCounterStore((state) => state.setCount);

    return (
        <div>
            <button onClick={decrement}>-1</button>
            <button onClick={reset}>Reset</button>
            <button onClick={() => setCount(100)}>Set to 100</button>
        </div>
    );
}