import { Link, useParams } from "react-router-dom";
import { useAppContext } from "../context/Appcontext";
import { useEffect, useState } from "react";
import { assets } from "../assets/assets";
import Products from "../components/Products";

const ProductsDetails = () => {
    const { products, navigate, currency, AddToCart } = useAppContext();
    const { id } = useParams();

    const product = products.find((item) => item._id === id);

    const [relatedProducts, setRelatedProducts] = useState([]);
    const [thumbnail, setThumbnail] = useState(null);

    useEffect(() => {
        if (product) {
            const filtered = products.filter(
                (item) =>
                    item.category === product.category &&
                    item._id !== product._id &&
                    item.inStock !== false // safer check
            );
            setRelatedProducts(filtered.slice(0, 4));
        }
    }, [id, product, products]); // ✅ include id

    // Set thumbnail
    useEffect(() => {
        if (product) {
            setThumbnail(product.image?.[0] || null);
        }
    }, [product]);

    return (
        product && (
            <div className="mt-12 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
                {/* Breadcrumb */}
                <p className="text-sm text-gray-500">
                    <Link to="/" className="hover:underline">
                        Home
                    </Link>{" "}
                    /
                    <Link to="/products" className="hover:underline">
                        {" "}
                        Products
                    </Link>{" "}
                    /
                    <Link
                        to={`/products/category/${product.category}`}
                        className="hover:underline"
                    >
                        {" "}
                        {product.category}
                    </Link>{" "}
                    /
                    <span className="text-gray-800"> {product.name}</span>
                </p>

                {/* Product Section */}
                <div className="flex flex-col md:flex-row gap-12 mt-6">
                    {/* Images */}
                    <div className="flex gap-4">
                        <div className="flex flex-col gap-3">
                            {product.image.map((image, index) => (
                                <div
                                    key={index}
                                    onClick={() => setThumbnail(image)}
                                    className="border max-w-24 border-gray-300 rounded overflow-hidden cursor-pointer"
                                >
                                    <img src={image} alt="thumb" />
                                </div>
                            ))}
                        </div>

                        <div className="border border-gray-300 max-w-md rounded overflow-hidden">
                            <img
                                src={thumbnail}
                                alt="Selected product"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>

                    {/* Details */}
                    <div className="text-sm w-full md:w-1/2">
                        <h1 className="text-3xl font-semibold">{product.name}</h1>

                        {/* Rating */}
                        <div className="flex items-center gap-1 mt-2">
                            {Array(5)
                                .fill("")
                                .map((_, i) => (
                                    <img
                                        key={i}
                                        src={i < 4 ? assets.star_icon : assets.star_dull_icon}
                                        alt="star"
                                        className="w-4"
                                    />
                                ))}
                            <p className="ml-2 text-base">(4)</p>
                        </div>

                        {/* Price */}
                        <div className="mt-6">
                            <p className="text-gray-400 line-through">
                                MRP: {currency}
                                {product.price}
                            </p>
                            <p className="text-2xl font-semibold text-indigo-600">
                                {currency}
                                {product.offerPrice}
                            </p>
                            <span className="text-gray-500 text-sm">
                                (inclusive of all taxes)
                            </span>
                        </div>

                        {/* Description */}
                        <p className="text-base font-medium mt-6">About Product</p>
                        <ul className="list-disc ml-5 text-gray-500 mt-2 space-y-1">
                            {product.description.map((desc, index) => (
                                <li key={index}>{desc}</li>
                            ))}
                        </ul>

                        {/* Buttons */}
                        <div className="flex items-center mt-10 gap-4">
                            <button
                                onClick={() => AddToCart(product._id)}
                                className="w-full py-3.5 font-medium bg-gray-100 hover:bg-gray-200 rounded transition"
                            >
                                Add to Cart
                            </button>
                            <button
                                onClick={() => AddToCart(product._id)}
                                className="w-full py-3.5 font-medium bg-indigo-500 text-white hover:bg-indigo-600 rounded transition"
                            >
                                Buy now
                            </button>
                        </div>
                    </div>
                </div>

               
                {/* Related Products */}
                <div className="mt-16">
                    <div className="mb-6">
                        <p className="text-2xl font-semibold">Related Products</p>
                        <div className="w-16 h-0.5 bg-indigo-500 rounded-full mt-2"></div>
                    </div>

                    {relatedProducts.length > 0 ? (
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                            {relatedProducts.map((item) => (
                                <Products 
                                    key={item._id}
                                    product={item} 
                                />
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-500">No related products available</p>
                    )}
                </div>
                {/* See More Button */}
                <div className="text-center mt-10 mb-5">
                    <button
                        onClick={() => navigate(`/products`)}
                        className="px-8 py-3 bg-indigo-500 text-white rounded-md hover:bg-indigo-600 transition"
                    >
                        See More Products
                    </button>
                </div>
            </div>
        )
    );
};

export default ProductsDetails;