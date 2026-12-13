import { useCounterViewModel } from "../hook/CounterViewModel";

export function CounterView() {

    const vm = useCounterViewModel();

    return (
        <button onClick={vm.incrementCommand}>
            Count: {vm.count}
        </button>
    );
}