// import { createAsyncThunk, createSlice} from '@reduxjs/toolkit'
// import { axiosInstance } from '../api/axiosInstance'

// export const registerUser=createAsyncThunk(
//     'user/registerUser',
//     async({name,email,password})=>{
//         const resp=await axiosInstance.post('/register',{name,email,password})
//         return resp.data;
//     }
// )

// const initialState={
//    user:null
// }

// const userSlice=createSlice({
//     name:'users',
//     initialState,
//     reducers:{},
//     extraReducers:(builder)=>{
//         builder.addCase(registerUser.fulfilled,(state,action)=>{
//             state.user=action.payload
//         })
//     }
// })

// export default userSlice.reducer