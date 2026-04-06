import React, { useEffect, useState } from 'react'
import { useAppContext } from '../context/Appcontext'
import Products from '../components/Products';

const AllProducts = () => {
  const { products, searchQuery } = useAppContext();
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    if (searchQuery.length > 0) {
      setFilteredProducts(
        products.filter(product =>
          product.name.toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    } else {
      setFilteredProducts(products);
    }
  }, [products, searchQuery]);

  return (
    <div className="mt-20 mb-16 px-4 sm:px-8 lg:px-16">      
      {/* Heading */}
      <div className="mb-8">
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 border-b-2 border-primary inline-block pb-1">
          All Products
        </h2>
      </div>
      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts
          .filter(product => product.inStock)
          .map((product, index) => (
            <Products key={index} product={product} />
          ))}
      </div>
    </div>
  )
}

export default AllProducts;