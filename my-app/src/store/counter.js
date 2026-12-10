import { create } from 'zustand';

export const useCounterStore = create((set, get) => ({
    count: 0,

    increment: () =>
        set((state) => ({
            count: state.count + 1,
        })),

    decrement: () =>
        set((state) => ({
            count: state.count - 1,
        })),

    reset: () =>
        set({
            count: 0,
        }),

    setCount: (newCount) =>
        set({
            count: newCount,
        }),

    // 1. Read state for logging or validation without updating
    logCurrentCount: () => {
        const currentCount = get().count;
        console.log('Current count is:', currentCount);
    },

    // 2. Conditional update (guard clause)
    decrementIfPositive: () => {
        if (get().count > 0) {
            set((state) => ({ count: state.count - 1 }));
        }
    },

    // 3. Call another action inside the same store
    doubleAndLog: () => {
        const doubled = get().count * 2;
        set({ count: doubled });
        get().logCurrentCount();
    },
}));
