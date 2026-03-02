import { create } from 'zustand';

export const useDataStore = create((set) => ({
    myData: [],
    lodejson: async () => {
        const res = await fetch('/products.json');
        const data = await res.json();
        set({ myData: data });

    },
    count: 0,
    increeasePopulation: () => set((state) => ({ count: state.count + 1 })),
    decreasePopulation: () => set((state) => ({ count: state.count - 1 })),
    removeAllCount: () => set({ count: 0 }),
    updateCount: (newCount) => set({ count: newCount }),
    cart: [],
    addToCart: (item) => set((state) => ({ cart: [...state.cart, item] })),
    removeFromCart: (itemId) => set((state) => ({ cart: state.cart.filter(item => item.id !== itemId) })),


}))