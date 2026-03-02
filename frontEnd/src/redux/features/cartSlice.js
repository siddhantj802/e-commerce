import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchCartData = createAsyncThunk("fetchCartData",
    async(userId)=>{
        const response = await fetch(`https://dummyjson.com/carts/user/${userId}`)
        const data = await response.json()
        return data.carts
    }
) 
const initialState = {
  items: [],
  loading: false,
  error: null
};
const cartSlice = createSlice({
    name: 'Cart',
    initialState,
    reducers:{
        addItem:(state , action)=>{
             state.items.push(action.payload);
        },
    },
    extraReducers: (builder)=>{
        builder
        .addCase(fetchCartData.pending , state=>{
            state.loading = true,
            state.error = null
        })
        .addCase(fetchCartData.fulfilled , (state,action)=>{
            state.loading = false,
            state.items = action.payload
        })
        .addCase(fetchCartData.rejected , (state,action)=>{
            state.loading = false,
            state.error = action.error.message
        })
    }
})
export const {addItem} = cartSlice.actions 
export default cartSlice.reducer