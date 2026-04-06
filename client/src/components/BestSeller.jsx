import React from 'react'
import Products from './Products'
import { useAppContext } from '../context/Appcontext'

const BestSeller = () => {
    const {products} = useAppContext();
  return (
    <div>
        <h1 className="text-2xl font-bold text-center mb-6 font-medium">Best Seller</h1>
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4'>
            {products.filter((product)=>product.inStock).slice(0,5).map((product,index)=>(
                <Products key={product._id} product={product}/>
            ))}
        </div>
      
    </div>
  )
}

export default BestSeller
