/**
 * A simple state management store.
 */
export const store = {
    state: {} as Record<string, any>,
    initial_state: {} as Record<string, any>,
    subscribers: [] as Array<(state: Record<string, any>) => void>,

    /**
     * Creates a new state key with an initial value.
     * @param key - The key for the state.
     * @param initialValue - The initial value for the state.
     */
    create: (key: string, initialValue: any): void => {
        store.state[key] = initialValue;
        store.initial_state[key] = initialValue;
    },

    /**
     * Get the value of a state key.
     * @param key - The key to retrieve.
     * @returns The value of the state key.
     */
    get: (key: string): any => {
        return store.state[key];
    },

    /**
     * Updates the value of a state key.
     * @param key - The key to update.
     * @param value - The new value.
     */
    update: (key: string, value: any): void => {
        store.state[key] = value;
        store.notify();
    },

    /**
     * Subscribes a function to state changes.
     * @param subscriberFn - The function to call on state updates.
     */
    subscribe: (subscriberFn: (state: Record<string, any>) => void): void => {
        store.subscribers.push(subscriberFn);
    },

    /**
     * Notifies all subscribers of a state change.
     */
    notify: (): void => {
        store.subscribers.forEach(sub => sub(store.state));
    },

    /**
     * Resets the state to its initial values.
     */
    reset: (): void => {
        store.state = { ...store.initial_state };
        store.notify();
    }
};

/**
 * Creates a new store instance with an initial state.
 * @param initialState - The initial state for the store.
 * @returns A new store instance.
 */
export const createStore = (initialState: Record<string, any>): typeof store => {
    return { ...store, state: initialState };
};

/**
 * Default export for convenience.
 */
export default store;
