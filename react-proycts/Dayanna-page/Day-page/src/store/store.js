import { configureStore } from "@reduxjs/toolkit";
import { scrollSlice } from "./slices/SliceScroll";
import { habSlice } from "./slices/Habilities";

const store= configureStore({
    reducer:{
        scroll:scrollSlice.reducer,
        habilities:habSlice.reducer
    }
}) 
export default store 