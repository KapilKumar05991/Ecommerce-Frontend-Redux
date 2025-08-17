import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router'
import { fetchProduct } from '../features/productSlice';

const Product = () => {
  const {id} = useParams();
  const product = useSelector(state=>state.product.product)
  const dispatch = useDispatch();
  useEffect(()=>{
    dispatch(fetchProduct(id))
  },[id])
  return (
    <div>
        {product ?product.title:<h1>Loading</h1>}
    </div>
  )
}

export default Product