import { useCounterStore } from "../store/counter";

export function ComponentB() {

    const count = useCounterStore(
        state => state.count
    );

    return <div>B: {count}</div>;
}