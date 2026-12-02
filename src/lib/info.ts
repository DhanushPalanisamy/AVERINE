import {useSyncExternalStore} from 'react';

let activeKey: string | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};

export const infoStore = {
  open(key: string) {
    activeKey = key;
    emit();
  },
  close() {
    activeKey = null;
    emit();
  },
};

export const useInfoKey = () => useSyncExternalStore(subscribe, () => activeKey);
