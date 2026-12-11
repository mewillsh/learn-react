import { createSlice } from "@reduxjs/toolkit";

let initialState = {
    postData : []
}

let postSlice = createSlice({
    name:"Post",
    initialState,
    reducers: ({
        setPosts :(state,action)=>{
            state.postData = action.payload
        },
        emptyPost :(state,action)=>{
            state.postData = []
        }
    })
})

export const {setPosts,emptyPost} = postSlice.actions
export default postSlice.reducer