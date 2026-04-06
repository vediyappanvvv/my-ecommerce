import React, { useEffect, useState } from 'react'
import { useAppContext } from '../context/Appcontext'
import { useParams } from 'react-router-dom'
import { categories } from '../assets/assets.js'
import Products from '../components/Products'

const ProductsCategories = () => {

    const { products } = useAppContext()
    const { category } = useParams()

    const [filteredProducts, setFilteredProducts] = useState([])

    // Find Category Heading
    const searchCategory = categories.find(
        (item) => item.path.toLowerCase() === category?.toLowerCase()
    )

    // Filter Products
    useEffect(() => {

        if (products && products.length > 0) {

            const filtered = products.filter(
                (product) =>
                    product.category?.toLowerCase() === category?.toLowerCase()
            )

            setFilteredProducts(filtered)
        }

    }, [products, category])

    // Loading UI
    if (!products || products.length === 0) {
        return (
            <div className="text-center mt-20">
                <p className="text-gray-500 text-lg">
                    Loading products...
                </p>
            </div>
        )
    }

    return (
        <div className="py-10 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">

            {/* Heading */}
            {searchCategory && (
                <div className="mb-8">
                    <p className="text-2xl md:text-3xl font-semibold">
                        {searchCategory.text.toUpperCase()}
                    </p>
                    <div className="w-16 h-0.5 bg-green-500 mt-2 rounded-full"></div>
                </div>
            )}

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                    {filteredProducts.map((product) => (
                        <Products 
                            key={product._id} 
                            product={product} 
                        />
                    ))}
                </div>
            ) : (
                <p className="text-center text-primary text-2xl font-semibold mt-10 p-16">
                    No products available in this category.
                </p>
            )}

        </div>
    )
}

export default ProductsCategories