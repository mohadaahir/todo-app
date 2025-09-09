import { configureStore } from "@reduxjs/toolkit";
import todoReducer from './todoslice';
const store=configureStore({
    reducer:{
        todoslice:todoReducer
    }
})
export default store;