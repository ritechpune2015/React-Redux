import { createSlice } from "@reduxjs/toolkit";
const CounterSlice=createSlice({
    name:'counter',
    initialState:{value:10},
    reducers:{
      increment(state)
      {
        state.value++;
      },
      decrement(state)
      {
        state.value--;
      }
    }
});
export const {increment,decrement}=CounterSlice.actions;
export default CounterSlice.reducer;
