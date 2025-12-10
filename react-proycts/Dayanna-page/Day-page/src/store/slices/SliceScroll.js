import { createSlice } from '@reduxjs/toolkit'
export const scrollSlice = createSlice({
    name: 'scroll',
    initialState: {
        scrolled: false
    },
    reducers: {
        setScroll: (state, action ) => {
            state.scrolled=action.payload
        },
    }
});
export const { setScroll } = scrollSlice.actions;