import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
    product: null,
    products : null,
    filterProducts:null,
    status: false
}

export const productSlice = createSlice({
    name:'product',
    initialState,
    reducers: {
        setProducts: (state,action) => {
            state.products = action.payload
            state.filterProducts = action.payload;
            state.status = true
        },
        setProduct: (state,action) => {
            state.product = action.payload
            state.status = true
        },
        setFilterProducts:(state,action)=>{
            state.filterProducts = action.payload
        }
    }
})

export const {setProducts,setProduct,setFilterProducts} = productSlice.actions

export const fetchProducts = (amount) => async(dispatch) => {
    try{
    const response = await axios.get('https://fakestoreapi.com/products')
    dispatch(setProducts(response.data))
    }catch(error){
        console.log(error.message);
    }
}
export const fetchProduct = (amount) => async(dispatch) => {
    try{
        const response = await axios.get('https://fakestoreapi.com/products/'+amount)
        dispatch(setProduct(response.data))
    }catch(error){
        console.log(error.message);
    }
}

export default productSlice.reducer;