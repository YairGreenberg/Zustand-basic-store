import {create} from 'zustand';

export const useDataStore = create((set)=>({
    myData: [],
    lodejson: async ()=>{
        const res = await fetch('/products.json');
        const data = await res.json();
        set({myData: data});

    },

    
}))