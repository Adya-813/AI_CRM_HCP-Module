
import {createSlice} from "@reduxjs/toolkit"

const slice = createSlice({
 name:"interaction",
 initialState:{
   hcp_name:"",
   date:"",
   sentiment:"",
   materials_shared:[]
 },
 reducers:{
   setInteraction:(state,action)=>{
     return {...state,...action.payload}
   }
 }
})

export const {setInteraction} = slice.actions
export default slice.reducer
