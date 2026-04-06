import { assets } from "../assets/assets";
import { useEffect, useState } from "react";
import { useAppContext } from "../context/Appcontext";
import toast from "react-hot-toast";

// Input Component
const Input = ({ type, placeholder, name, handleChange, address }) => {
  return (
    <input
      className="border p-2.5 rounded-lg outline-none focus:ring-2 focus:ring-primary w-full text-sm md:text-base"
      type={type}
      placeholder={placeholder}
      onChange={handleChange}
      name={name}
      value={address[name]}
      required
    />
  );
};

const AddAddress = () => {

  const { user, navigate, axios } = useAppContext();

  const [address, setAddress] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    street: "",
    city: "",
    state: "",
    country: "",
    pincode: "",
    zip: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAddress(prev => ({ ...prev, [name]: value }));
  };

  const onSubmithandler = async (e) => {
    e.preventDefault();
    console.log(address);

    try {
      const { data } = await axios.post("/api/address/add", { address });

      if (data.success) {
        toast.success("Address added successfully!");
        navigate("/cart");
      }

      console.log("Address Added:", data);

    } catch (error) {
      toast.error("Failed to add address");
    }
  };

  // ✅ Must be inside component
  useEffect(() => {
    if (!user) {
      navigate("/cart");
    }
  }, [user]);

  return (
    <div className="mt-16 mb-16 p-10 md:mt-16 pb-16 px-4 sm:px-6 md:px-16 lg:px-24 bg-gray-50 min-h-screen">

      {/* Title */}
      <p className="text-xl sm:text-2xl md:text-3xl text-gray-600 mb-6 md:mb-8">
        Add Shipping
        <span className="font-semibold text-primary ml-2">Address</span>
      </p>

      {/* Layout */}
      <div className="flex flex-col-reverse md:flex-row items-center gap-6 md:gap-10">

        {/* FORM */}
        <div className="w-full md:flex-1 max-w-full md:max-w-md bg-white p-4 sm:p-5 md:p-6 rounded-2xl shadow-md border">
          <form
            onSubmit={onSubmithandler}
            className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4"
          >

            <Input type="text" name="firstName" placeholder="First Name" handleChange={handleChange} address={address} />
            <Input type="text" name="lastName" placeholder="Last Name" handleChange={handleChange} address={address} />

            <div className="sm:col-span-2">
              <Input type="email" name="email" placeholder="Email" handleChange={handleChange} address={address} />
            </div>

            <div className="sm:col-span-2">
              <Input type="text" name="phone" placeholder="Phone Number" handleChange={handleChange} address={address} />
            </div>

            <div className="sm:col-span-2">
              <Input type="text" name="street" placeholder="Street Address" handleChange={handleChange} address={address} />
            </div>

            <Input type="text" name="city" placeholder="City" handleChange={handleChange} address={address} />
            <Input type="text" name="state" placeholder="State" handleChange={handleChange} address={address} />

            <Input type="text" name="country" placeholder="Country" handleChange={handleChange} address={address} />
            <Input type="text" name="pincode" placeholder="Pincode" handleChange={handleChange} address={address} />

            <div className="sm:col-span-2">
              <Input type="text" name="zip" placeholder="Zip Code" handleChange={handleChange} address={address} />
            </div>

            <button
              type="submit"
              className="col-span-1 sm:col-span-2 bg-primary text-white py-2.5 rounded-lg hover:bg-primary-dull transition text-sm md:text-base"
            >
              Save Address
            </button>

          </form>
        </div>

        {/* IMAGE */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src={assets.add_address_iamge}
            alt="add address"
            className="w-3/4 sm:w-2/3 md:w-full max-w-sm md:max-w-md object-contain"
          />
        </div>

      </div>
    </div>
  );
};

export default AddAddress;