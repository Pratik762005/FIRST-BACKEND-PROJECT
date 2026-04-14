import { createSlice } from "@reduxjs/toolkit";

// Counter Slice
export const counterSlice = createSlice({
    name: "counter",
    initialState: 0,
    reducers: {
        increment: (state) => state + 1,
        decrement: (state) => state - 1,
        incrementByAmount: (state, action) => state + action.payload,
    },
});


export const messageSlice = createSlice({
    name: "message",
    initialState: "you are on Home page",
    reducers: {
        setMessage: (state, action) => action.payload, 
    },
});


export const { increment, decrement, incrementByAmount } = counterSlice.actions;
export const { setMessage } = messageSlice.actions;


export const counterReducer = counterSlice.reducer;
export const messageReducer = messageSlice.reducer;