
import { useCounter } from './counter';

export function ComponentA() {
    const counter = useCounter(0);

    return (
        <div>
            <button onClick={counter.increment}>
                A: {counter.count}
            </button>
        </div>

    );
}