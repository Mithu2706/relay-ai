// tiny pub-sub store, lives outside React state on purpose.
// if this used useState/context, every setState would re-render the whole
// pricing tree and we'd fail the no-re-render requirement
export function createPriceStore(initial) {
  let state = { ...initial };
  const listeners = new Set();

  return {
    getState() {
      return state;
    },
    setState(partial) {
      state = { ...state, ...partial };
      listeners.forEach((listener) => listener(state));
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}
