import { use, useState } from "react";
import { dummyOrders } from "../../assets/assets";
import { useAppContext } from "../../context/Appcontext";
import toast from "react-hot-toast";
import { useEffect } from "react";


const Orders = () => {

    const { currency ,axios} = useAppContext();

    const [search, setSearch] = useState("");
    const [paymentFilter, setPaymentFilter] = useState("All");
    const [statusFilter, setStatusFilter] = useState("All");
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const [currentPage, setCurrentPage] = useState(1);
    const [orders, setOrders] = useState([]);

    //Get All Orders : /api/order/seller
    const fetchOrders = async () => {
        try {
            const { data } = await axios.get("/api/order/seller");  
            if (data.success) {
                setOrders(data.orders);
                console.log("Orders:", data.orders);
            } else { 
               toast.error(data.message || "Failed to fetch orders");
                }

        } catch (error) {
            console.error("Error fetching orders:", error);
            toast.error("Failed to fetch orders");
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    // Update Order Status
    const handleUpdateStatus = async (orderId, status) => {
        try {
            const { data } = await axios.post("/api/order/update-status", {
                orderId,
                status
            });

            if (data.success) {
                toast.success("Order status updated");
                fetchOrders(); // Refresh orders
            } else {
                toast.error(data.message || "Failed to update status");
            }
        } catch (error) {
            console.error("Error updating status:", error);
            toast.error("Failed to update order status");
        }
    };

    // 🔍 Search + Filter
    let filteredOrders = orders.filter((order) => {

        const searchText = search.toLowerCase();

        const matchSearch =
            order._id.toLowerCase().includes(searchText) ||
            order.address.firstName.toLowerCase().includes(searchText) ||
            order.address.phone.includes(searchText);

        const matchPayment =
            paymentFilter === "All" || order.paymentType === paymentFilter;

        const matchStatus =
            statusFilter === "All" || order.status === statusFilter;

        return matchSearch && matchPayment && matchStatus;
    });

    // 📄 Pagination
    const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentData = filteredOrders.slice(startIndex, startIndex + itemsPerPage);

    const handleLimitChange = (e) => {
        setItemsPerPage(Number(e.target.value));
        setCurrentPage(1);
    };

    return (
        <div className="md:p-10 p-4 space-y-4">

            {/* Header */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3">

                <h2 className="text-lg font-medium">Orders List</h2>

                <div className="flex flex-wrap gap-2">

                    {/* Search */}
                    <input
                        type="text"
                        placeholder="Search ID / Name / Phone"
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            setCurrentPage(1);
                        }}
                        className="border px-3 py-1 rounded"
                    />

                    {/* Payment Filter */}
                    <select
                        value={paymentFilter}
                        onChange={(e) => setPaymentFilter(e.target.value)}
                        className="border px-3 py-1 rounded"
                    >
                        <option value="All">All Payment</option>
                        <option value="COD">COD</option>
                        <option value="Online">Online</option>
                    </select>

                    {/* Status Filter */}
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="border px-3 py-1 rounded"
                    >
                        <option value="All">All Status</option>
                        <option value="Order Placed">Order Placed</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                    </select>

                    {/* Limit */}
                    <select
                        value={itemsPerPage}
                        onChange={handleLimitChange}
                        className="border px-3 py-1 rounded"
                    >
                        <option value={10}>10</option>
                        <option value={20}>20</option>
                        <option value={50}>50</option>
                    </select>

                </div>
            </div>

            {/* Orders */}
            {currentData.map((order) => (
                <div
                    key={order._id}
                    className="flex flex-col gap-5 p-5 max-w-4xl rounded-md border border-gray-300"
                >

                    {/* Top */}
                    <div className="flex flex-col md:flex-row md:justify-between gap-3 text-sm">
                        <div>
                            <p><span className="font-medium">Order ID:</span> {order._id}</p>
                            <p>
                                <span className="font-medium">Date:</span>{" "}
                                {new Date(order.createdAt).toLocaleString()}
                            </p>
                        </div>

                        <div>
                            <p><span className="font-medium">Payment:</span> {order.paymentType}</p>
                            <p>
                                <span className="font-medium">Status:</span>{" "}
                                <span className={order.isPaid ? "text-green-600" : "text-red-500"}>
                                    {order.isPaid ? "Paid" : "Pending"}
                                </span>
                            </p>
                        </div>
                    </div>

                    {/* Items */}
                    <div className="flex flex-col gap-3">
                        {order.items.map((item) => (
                            <div key={item._id} className="flex items-center gap-4">

                                <img
                                    src={item.product.image[0]}
                                    alt={item.product.name}
                                    className="w-14 h-14 object-cover rounded"
                                />

                                <div className="flex-1">
                                    <p className="font-medium">{item.product.name}</p>
                                    <p className="text-sm text-gray-500">
                                        Qty: {item.quantity}
                                    </p>
                                </div>

                                <p className="font-medium">
                                    {currency}{item.product.offerPrice * item.quantity}
                                </p>

                            </div>
                        ))}
                    </div>

                    {/* Address */}
                    <div className="text-sm">
                        <p className="font-medium">Delivery Address</p>
                        <p>{order.address.firstName} {order.address.lastName}</p>
                        <p>{order.address.street}, {order.address.city}</p>
                        <p>{order.address.state}, {order.address.zipcode}, {order.address.country}</p>
                        <p>📞 {order.address.phone}</p>
                    </div>

                    {/* Bottom */}
                    <div className="flex justify-between items-center border-t pt-3">
                        <p className="font-medium">
                            Total: {currency}{order.amount}
                        </p>
                        <div className="flex items-center gap-3">
                            <p className="text-sm font-medium">
                                Status: <span className="text-blue-600">{order.status}</span>
                            </p>
                            <button
                                onClick={() => handleUpdateStatus(order._id, "Completed")}
                                className="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700 transition text-sm"
                            >
                                Complete
                            </button>
                            <button
                                onClick={() => handleUpdateStatus(order._id, "Not Completed")}
                                className="bg-red-600 text-white px-4 py-1 rounded hover:bg-red-700 transition text-sm"
                            >
                                Not Complete
                            </button>
                        </div>
                    </div>

                </div>
            ))}

            {/* Pagination */}
            <div className="flex justify-center mt-5 gap-2 flex-wrap">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`px-3 py-1 border rounded ${
                            currentPage === page ? "bg-indigo-500 text-white" : ""
                        }`}
                    >
                        {page}
                    </button>
                ))}
            </div>

        </div>
    );
};

export default Orders;