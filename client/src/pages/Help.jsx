import React, { useState, useEffect } from "react";
import { useAppContext } from "../context/Appcontext";
import toast from "react-hot-toast";

const Help = () => {

  const { axios, user, navigate } = useAppContext();

  useEffect(() => {
    if (!user) {
      toast.error("Please login to submit an issue");
      navigate("/");
    }
  }, [user, navigate]);

  const [formData, setFormData] = useState({
    issueType: "",
    orderId: "",
    description: "",
    image: null
  });

  const handleChange = (e) => {

    const { name, value, files } = e.target;

    if (files) {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const data = new FormData();

      data.append("issueType", formData.issueType);
      data.append("orderId", formData.orderId);
      data.append("description", formData.description);
      data.append("image", formData.image);

      const response = await axios.post("/api/support/create", data);

      if (response.data.success) {
        toast.success("Issue submitted successfully");

        setFormData({
          issueType: "",
          orderId: "",
          description: "",
          image: null
        });
      }

    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }

  };

  if (!user) {
    return null;
  }

  return (
    <div className="max-w-3xl mx-auto p-6">

      <h2 className="text-2xl font-semibold mb-6">
        Help & Support
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        <select
          name="issueType"
          value={formData.issueType}
          onChange={handleChange}
          required
          className="w-full border p-2 rounded"
        >
          <option value="">Select Issue</option>
          <option>Payment Issue</option>
          <option>Order Issue</option>
          <option>Delivery Issue</option>
          <option>Refund Issue</option>
        </select>

        <input
          type="text"
          name="orderId"
          placeholder="Order ID"
          value={formData.orderId}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />

        <textarea
          name="description"
          placeholder="Describe issue"
          value={formData.description}
          onChange={handleChange}
          required
          className="w-full border p-2 rounded"
        />

        <input
          type="file"
          name="image"
          onChange={handleChange}
        />

        <button
          type="submit"
          className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition"
        >
          Submit
        </button>

      </form>

    </div>
  );
};

export default Help;