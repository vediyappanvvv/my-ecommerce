import { useEffect, useState } from "react";
import { useAppContext } from "../context/Appcontext";
import { assets } from "../assets/assets";
import toast from "react-hot-toast";


const Cart = () => {
    const {
        products,
        currency,
        cartItems,
        RemoveCartItem,
        UpdatecartItem,
        getCartCount,
        getCartAmount,
        navigate,
        axios,
        user,
        setCartItems,
    } = useAppContext();

    const [cartArray, setCartArray] = useState([]);
    const [address, setAddress] = useState([]);
    const [selectedAddress, setSelectedAddress] = useState(null);
    const [paymentOption, setPaymentOption] = useState("COD");
    const [showAddress, setShowAddress] = useState(false);

    // Build cart array
    const getCart = () => {
        let tempArray = [];

        for (const key in cartItems) {
            const product = products.find(item => item._id === key);

            if (product) {
                tempArray.push({
                    ...product,
                    quantity: cartItems[key]
                });
            }
        }

        setCartArray(tempArray);
    };

    // Get address from backend
    const getUserAddress = async () => {
        try {
            const { data } = await axios.get('/api/address/get');

            if (data.success) {
                setAddress(data.address);

                if (data.address.length > 0 && !selectedAddress) {
                    setSelectedAddress(data.address[0]);
                }

            } else {
                toast.error("Failed to fetch address");
            }

        } catch (error) {
            toast.error("Failed to fetch address");
        }
    };

    useEffect(() => {
        if (products.length > 0) {
            getCart();
        }
    }, [products, cartItems]);

    useEffect(() => {
        if (user) {
            getUserAddress();
        }
    }, [user]);

    const placeOrder = async () => {
        try {
            if (!selectedAddress) {
                toast.error("Please select a delivery address");
                return;
            }

            // COD
            if (paymentOption === "COD") {
                const { data } = await axios.post('/api/order/cod', {
                    items: cartArray.map(item => ({
                        product: item._id,
                        quantity: item.quantity
                    })),
                    address: selectedAddress._id
                });

                if (data.success) {
                    toast.success("Order placed successfully!");
                    setCartItems({});
                    navigate("/my-orders");
                }
            }

            // ONLINE PAYMENT
            else if (paymentOption === "ONLINE") {

                // create order
                const { data } = await axios.post("/api/payment/create-order", {
                    amount: getCartAmount()
                });

                const order = data.order;

                // 👇 ADD OPTIONS HERE
                const options = {
                    key: import.meta.env.VITE_RAZORPAY_KEY_ID,
                    amount: order.amount,
                    currency: "INR",
                    name: "Online Store",
                    description: "Order Payment",
                    order_id: order.id,

                    method: {
                        upi: true,
                        card: true,
                        netbanking: true,
                        wallet: true
                    },

                    handler: async function (response) {
                        const verify = await axios.post("/api/payment/verify-payment", response);

                        if (verify.data.success) {
                            toast.success("Payment Successful");
                            setCartItems({});
                            navigate("/my-orders");
                        }
                    },

                    theme: {
                        color: "#6366f1"
                    }
                };

                const razor = new window.Razorpay(options);
                razor.open();
            }

        } catch (error) {
            toast.error("Failed to place order");
        }
    };


    return products.length > 0 && Object.keys(cartItems).length > 0 ? (
        <div className="flex flex-col md:flex-row m-16">

            {/* LEFT */}
            <div className="flex-1 max-w-4xl">
                <h1 className="text-3xl font-medium mb-6">
                    Shopping Cart
                    <span className="text-sm text-indigo-700"> ({getCartCount()})</span>
                </h1>

                <div className="grid grid-cols-[2fr_1fr_1fr] text-gray-600 font-medium pb-2 mb-3">
                    <p>Product</p>
                    <p className="text-center">Subtotal</p>
                    <p className="text-center">Remove</p>
                </div>

                {cartArray.map((product, index) => (
                    <div key={index} className="grid grid-cols-[2fr_1fr_1fr] items-center pt-3">

                        <div className="flex gap-4">
                            <img
                                onClick={() => {
                                    navigate(`/products/${product.category.toLowerCase()}/${product._id}`);
                                    window.scrollTo(0, 0);
                                }}
                                className="w-20 h-20 object-cover cursor-pointer"
                                src={product.image[0]}
                                alt=""
                            />

                            <div>
                                <p className="font-semibold">{product.name}</p>

                                <div className="flex items-center gap-2">
                                    <p>Qty:</p>
                                    <select
                                        value={product.quantity}
                                        onChange={(e) =>
                                            UpdatecartItem(product._id, Number(e.target.value))
                                        }
                                    >
                                        {[...Array(10)].map((_, i) => (
                                            <option key={i} value={i + 1}>
                                                {i + 1}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>

                        <p className="text-center">
                            {currency}{product.offerPrice * product.quantity}
                        </p>

                        <button
                            onClick={() => RemoveCartItem(product._id)}
                            className="mx-auto"
                        >
                            <img src={assets.remove_icon} className="w-6" />
                        </button>
                    </div>
                ))}

                <button
                    onClick={() => {
                        navigate("/products");
                        window.scrollTo(0, 0);
                    }}
                    className="mt-6 text-indigo-500"
                >
                    Continue Shopping
                </button>
            </div>

            {/* RIGHT */}
            <div className="max-w-[360px] w-full p-4 border rounded-2xl shadow-md h-fit">

                <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

                {/* Address Section */}
                <div className="mb-5">
                    <div className="flex justify-between items-center">
                        <p className="text-sm font-medium">Delivery Address</p>
                        <button
                            onClick={() => setShowAddress(!showAddress)}
                            className="text-indigo-500 text-xs hover:underline"
                        >
                            Change
                        </button>
                    </div>

                    {/* Selected Address */}
                    <div className="mt-2 p-3 border rounded-lg bg-gray-50 text-sm text-gray-700 space-y-1">
                        <p className="font-medium text-gray-800">
                            {selectedAddress?.name || "Customer Name"}
                        </p>

                        <p>
                            {selectedAddress?.street || "Street not available"}
                        </p>

                        <p>
                            {selectedAddress?.city || "City"}, {selectedAddress?.state || "State"} - {selectedAddress?.pincode || "000000"}
                        </p>

                        <p>
                            {selectedAddress?.country || "Country"}
                        </p>

                        <p className="text-indigo-600 font-medium">
                            📞 {selectedAddress?.phone || "No phone number"}
                        </p>
                    </div>

                    {/* Address Dropdown */}
                    {showAddress && (
                        <div className="mt-2 border rounded-lg overflow-hidden">
                            {address.map((addr, index) => (
                                <div
                                    key={index}
                                    onClick={() => {
                                        setSelectedAddress(addr);
                                        setShowAddress(false);
                                    }}
                                    className={`p-2 text-sm cursor-pointer border-b 
                                    ${selectedAddress?._id === addr._id
                                            ? "bg-indigo-50"
                                            : "hover:bg-indigo-50"
                                        }`}
                                >
                                    {addr.name} - {addr.street}, {addr.city}
                                </div>
                            ))}

                            <button
                                className="w-full p-2 text-indigo-500 text-sm hover:bg-gray-100"
                                onClick={() => navigate('add-address')}
                            >
                                + Add New Address
                            </button>
                        </div>
                    )}
                </div>

                {/* Payment */}
                <div className="mb-5">
                    <p className="text-sm font-medium mb-2">Payment Method</p>
                    <select
                        onChange={(e) => setPaymentOption(e.target.value)}
                        className="w-full border p-2 rounded-lg text-sm"
                    >
                        <option value="COD">Cash On Delivery</option>
                        <option value="ONLINE">Online Payment</option>
                    </select>
                </div>

                {/* Price */}
                <div className="text-sm space-y-3">
                    <div className="flex justify-between text-green-600">
                        <span>Delivery</span>
                        <span>Free</span>
                    </div>

                    <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span>{currency}{getCartAmount()}</span>
                    </div>

                    <div className="flex justify-between">
                        <span>Tax (2%)</span>
                        <span>{currency}{(getCartAmount() * 0.02).toFixed(2)}</span>
                    </div>

                    <hr />

                    <div className="flex justify-between font-semibold text-lg">
                        <span>Total</span>
                        <span>
                            {currency}{(getCartAmount() * 1.02).toFixed(2)}
                        </span>
                    </div>
                </div>

                <button
                    onClick={placeOrder}
                    className="w-full mt-6 bg-indigo-500 hover:bg-indigo-600 transition text-white py-2.5 rounded-lg font-medium"
                >
                    {paymentOption === "COD" ? "Place Order" : "Proceed to Payment"}
                </button>

            </div>
        </div>
    ) : (
        <p className="text-center mt-10">Your Cart is Empty</p>
    );
};

export default Cart;