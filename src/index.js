export const neutron = {
    state: {},
    initial_state: {},
    suscribers: [],
    register: (key, initialValue) => {
        neutron.state[key] = initialValue;
        neutron.initial_state[key] = initialValue;
    },
    update: (key, value) => {
        neutron.state[key] = value;
        neutron.notify();
    },
    suscribe: (suscriber_fn) => {
        neutron.suscribers.push(suscriber_fn);
    },
    notify: () => {
        neutron.suscribers.forEach(sub => sub(neutron.state));
    },
    reset: () => {
        neutron.state = {...neutron.initial_state};
        neutron.notify();
    }
}
