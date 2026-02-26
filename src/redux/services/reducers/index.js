import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    value: 0
}


const counter = createSlice({
    name:"counters",
    initialState,

    reducers:{
        inc:(state)=>{
            state.value += 1
        },
        dec:(state)=>{
            state.value -= 1
        },
        res:(state)=>{
            state.value = 0
        }
    }
})

export const {inc,dec,res} = counter.actions

export default counter.reducer  