import { createSlice } from '@reduxjs/toolkit'
export const habSlice = createSlice({
    name: 'hab',
    initialState: {
        habilidades: []
    },
    reducers: {
       setHab:(state,action)=>{
            state.habilidades=action.payload
       }
    }
});
export const { setHab } = habSlice.actions;