import { createContext, useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";

axios.defaults.withCredentials = true;
axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {

    const navigate = useNavigate();
    const currency = import.meta.env.VITE_CURRENCY;

    const [user, setUser] = useState(null);
    const [isseller, setIsSeller] = useState(false);
    const [showuserlogin, setShowuserlogin] = useState(false);
    const [products, setProducts] = useState([]);
    const [cartItems, setCartItems] = useState({});
    const [searchQuery, setSearchQuery] = useState("");
    const [isCartLoaded, setIsCartLoaded] = useState(false); // ✅ Fix


    // ✅ Fetch User
    const fetchUser = async () => {
        try {
            const { data } = await axios.get("/api/user/is-auth");

            if (data.success) {
                setUser(data.user);
                setCartItems(data.user.cartItems || {});
                setIsCartLoaded(true); // ✅ important
            }

        } catch (error) {
            setUser(null);
        }
    };


    // ✅ Fetch Seller
    const fetchSeller = async () => {
        try {
            const { data } = await axios.get("/api/seller/is-auth");

            if (data.success) {
                setIsSeller(true);
            } else {
                setIsSeller(false);
            }

        } catch (error) {
            setIsSeller(false);
            console.error("Error fetching seller:", error);
        }
    };


    // ✅ Fetch Products
    const fetchProducts = async () => {
        try {

            const { data } = await axios.get("/api/product/list");

            if (data.success) {
                setProducts(data.products);
            } else {
                toast.error(data.message || "Failed to fetch products");
            }

        } catch (error) {
            toast.error("Failed to fetch products");
            console.error(error);
        }
    };


    // ✅ Initial Load
    useEffect(() => {
        fetchProducts();
        fetchSeller();
        fetchUser();
    }, []);


    // ✅ Add to Cart
    const AddToCart = (itemId) => {

        if (!user) {
            toast.error("Please login to add items to cart");
            setShowuserlogin(true);
            return;
        }

        let cartData = structuredClone(cartItems);

        if (cartData[itemId]) {
            cartData[itemId] += 1;
        } else {
            cartData[itemId] = 1;
        }

        setCartItems(cartData);
        toast.success("Added to Cart");
    };


    // ✅ Update Cart
    const UpdatecartItem = (itemId, quantity) => {

        let cartData = structuredClone(cartItems);
        cartData[itemId] = quantity;

        setCartItems(cartData);
        toast.success("Cart Updated");
    };


    // ✅ Remove Cart Item
    const RemoveCartItem = (itemId) => {

        let cartData = structuredClone(cartItems);

        if (cartData[itemId]) {
            cartData[itemId] -= 1;

            if (cartData[itemId] === 0) {
                delete cartData[itemId];
            }
        }

        setCartItems(cartData);
        toast.success("Product Removed");
    };


    // ✅ Cart Count
    const getCartCount = () => {
        return Object.values(cartItems).reduce((a, b) => a + b, 0);
    };


    // ✅ Cart Amount
    const getCartAmount = () => {

        let total = 0;

        for (const itemId in cartItems) {

            const product = products.find(
                (p) => p._id === itemId
            );

            if (product) {
                total += product.offerPrice * cartItems[itemId];
            }
        }

        return total;
    };


    // ✅ Update cart in database
    useEffect(() => {

        const updateCart = async () => {

            try {

                const { data } = await axios.post(
                    "/api/cart/update",
                    { cartItems }
                );

                console.log("Cart Updated:", data);

                if (!data.success) {
                    toast.error(
                        data.message || "Failed to update cart"
                    );
                }

            } catch (error) {
                toast.error(
                    error.message || "Cart update failed"
                );
            }
        };

        if (user && isCartLoaded) {
            updateCart();
        }

    }, [cartItems]);


    const value = {
        navigate,
        user,
        setUser,
        isseller,
        setIsSeller,
        showuserlogin,
        setShowuserlogin,
        products,
        currency,
        AddToCart,
        UpdatecartItem,
        RemoveCartItem,
        cartItems,
        searchQuery,
        setSearchQuery,
        getCartCount,
        getCartAmount,
        axios,
        fetchProducts,
        fetchUser,
        setCartItems
    };


    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
};


export const useAppContext = () => {
    return useContext(AppContext);
};