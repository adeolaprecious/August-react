import { createSlice } from "@reduxjs/toolkit";

export const counterSlice = createSlice({
  name: "counter",
  initialState: {
    count: 0, 
    allUsers: []
  },
  reducers: {
    increment: (state) => { state.count += 1 },
    decrement: (state) => { state.count -= 1 },
    incrementByAmount: (state, action) => {state.counter += action.payload}}
     
});

export const { increment, decrement, incrementByAmount } = counterSlice.actions;

// export const counterReducer = counterSlice.reducer;
export default counterSlice.reducer;
