
import { useCounter } from '../hook/counter';

export function ComponentB() {
    const counter = useCounter(0);

    return (
        <button onClick={counter.increment}>
            B: {counter.count}
        </button>
    );
}