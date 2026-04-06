import { useEffect, useState } from "react";
import { useAppContext } from "../../context/Appcontext";
import toast from "react-hot-toast";

const SellerLogin = () => {
    const { isSeller, setIsSeller, navigate, axios } = useAppContext();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const onSubmitHandler = async (e) => {
        try {
            e.preventDefault();
            const { data } = await axios.post("/api/seller/login", { email, password });

            if (data.success) {
                setIsSeller(true);               
                navigate("/seller");
                toast.success("Logged in successfully");
            }
            else {
                toast.error(data.message || "Login failed");
            }

        } catch (error) {
            console.error("Login error:", error);
        }

    };


    return (
        !isSeller && (
            <form
                onSubmit={onSubmitHandler}
                className=" mt-36 mb-16 flex flex-col gap-4 m-auto items-start p-8 py-12 w-80 sm:w-[352px] text-gray-500 rounded-lg shadow-xl border border-gray-200 bg-white"
            >
                <p className="text-2xl font-medium m-auto">
                    <span className="text-primary">Seller</span> Login
                </p>

                {/* Email */}
                <div className="w-full">
                    <p>Email</p>
                    <input
                        type="email"
                        placeholder="Enter email"
                        className="border border-gray-200 rounded w-full p-2 mt-1 outline-indigo-500"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                {/* Password */}
                <div className="w-full">
                    <p>Password</p>
                    <input
                        type="password"
                        placeholder="Enter password"
                        className="border border-gray-200 rounded w-full p-2 mt-1 outline-indigo-500"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                {/* Button */}
                <button className="bg-primary hover:bg-primary-dull text-white w-full py-2 rounded-md">
                    Login
                </button>
            </form>
        )
    );
};

export default SellerLogin;