import {createSlice } from "@reduxjs/toolkit";

const initialState={
    numOfIceCreams:20
}

const iceCreamSlice=createSlice({
    name:'iceCream',
    initialState,
    reducers:{
        orderedIceCream:(state)=>{
            state.numOfIceCreams--
        },
        restockedIceCream:(state)=>{
          state.numOfIceCreams++
        }
    }
})

export default iceCreamSlice.reducer
export const{orderedIceCream,restockedIceCream}=iceCreamSlice.actions