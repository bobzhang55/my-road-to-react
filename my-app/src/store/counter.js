import { create } from 'zustand';

export const useCounterStore = create((set) => ({
    count: 0,

    // 1. Add 1 (uses current state)
    increment: () =>
        set((state) => ({
            count: state.count + 1,
        })),

    // 2. Subtract 1 (uses current state)
    decrement: () =>
        set((state) => ({
            count: state.count - 1,
        })),

    // 3. Reset to 0 (ignores current state, passes object directly)
    reset: () =>
        set({
            count: 0,
        }),

    // 4. Set to a specific number (accepts an argument)
    setCount: (newCount) =>
        set({
            count: newCount,
        }),
}));
