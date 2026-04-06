import { useState } from "react";
import { useAppContext } from "../../context/Appcontext";
import toast from "react-hot-toast";
const ProductList = () => {

    const { products, currency, axios, fetchProducts } = useAppContext();

    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);

    // Pagination logic
    const totalPages = Math.ceil(products.length / itemsPerPage);

    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentProducts = products.slice(startIndex, startIndex + itemsPerPage);

    // Change page
    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    // Change items per page
    const handleLimitChange = (e) => {
        setItemsPerPage(Number(e.target.value));
        setCurrentPage(1); // reset page
    };

// Toggle stock status
const toggleStock = async (id, inStock) => {
    try {
        const { data } = await axios.post("/api/product/stock", { id, inStock });

        if (data.success) {
            fetchProducts();
            toast.success("Stock status updated");
        }
        else {
            toast.error(data.message || "Failed to update stock status");
        }
    } catch (error) {
        toast.error(error.message || "Failed to update stock status");
    }
}

    return (
        <div className="mt-0 mb-16 flex flex-col justify-between bg-white">
            <div className="w-full md:p-10 p-4">

                {/* Header */}
                <div className="flex justify-between items-center pb-4">
                    <h2 className="text-lg font-medium">All Products</h2>

                    {/* Select limit */}
                    <select
                        value={itemsPerPage}
                        onChange={handleLimitChange}
                        className="border px-3 py-1 rounded mr-60"
                    >
                        <option value={10}>10</option>
                        <option value={20}>20</option>
                        <option value={50}>50</option>
                    </select>
                </div>

                {/* Table */}
                <div className="flex flex-col items-center max-w-4xl w-full overflow-hidden rounded-md bg-white border border-gray-500/20">
                    <table className="md:table-auto table-fixed w-full">
                        <thead className="text-gray-900 text-sm text-left">
                            <tr>
                                <th className="px-4 py-3 font-semibold">Product</th>
                                <th className="px-4 py-3 font-semibold">Category</th>
                                <th className="px-4 py-3 font-semibold hidden md:block">Selling Price</th>
                                <th className="px-4 py-3 font-semibold">In Stock</th>
                            </tr>
                        </thead>

                        <tbody className="text-sm text-gray-500">
                            {currentProducts.map((product) => (
                                <tr key={product._id} className="border-t border-gray-500/20">
                                    <td className="md:px-4 pl-2 md:pl-4 py-3 flex items-center space-x-3">
                                        <div className="border border-gray-300 rounded overflow-hidden">
                                            <img src={product.image?.[0]} alt="Product" className="w-16" />
                                        </div>
                                        <span className="truncate max-sm:hidden">{product.name}</span>
                                    </td>

                                    <td className="px-4 py-3">{product.category}</td>

                                    <td className="px-4 py-3 max-sm:hidden">
                                        {currency}{product.offerPrice}
                                    </td>

                                    <td className="px-4 py-3">
                                        <label className="relative inline-flex items-center cursor-pointer gap-3">
                                            <input
                                                type="checkbox"
                                                onChange={() => toggleStock(product._id, !product.inStock)}
                                                checked={product.inStock}
                                                className="sr-only peer"
                                            />
                                            <div className="w-12 h-7 bg-slate-300 rounded-full peer-checked:bg-blue-600"></div>
                                            <span className="absolute left-1 top-1 w-5 h-5 bg-white rounded-full peer-checked:translate-x-5 transition"></span>
                                        </label>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="flex justify-center mt-5 gap-2 flex-wrap">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <button
                            key={page}
                            onClick={() => handlePageChange(page)}
                            className={`px-3 py-1 border rounded ${currentPage === page
                                    ? "bg-indigo-500 text-white"
                                    : "bg-white"
                                }`}
                        >
                            {page}
                        </button>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default ProductList;