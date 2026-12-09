import { useCounterStore } from "../store/counter";

export function ComponentA() {

    const count = useCounterStore(
        state => state.count
    );

    const increment = useCounterStore(
        state => state.increment
    );

    return (
        <button onClick={increment}>
            A: {count}
        </button>
    );
}