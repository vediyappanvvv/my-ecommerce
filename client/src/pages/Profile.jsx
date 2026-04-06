import React, { useEffect } from "react";
import { useAppContext } from "../context/Appcontext";
import toast from "react-hot-toast";

const Profile = () => {
  const { user, navigate } = useAppContext();

  useEffect(() => {
    if (!user) {
      toast.error("Please login to view profile");
      navigate("/");
    }
  }, [user, navigate]);

  if (!user) {
    return null;
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h1 className="text-3xl font-semibold mb-8">My Profile</h1>

        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-gray-600 text-sm font-medium">Full Name</label>
              <p className="text-lg font-semibold text-gray-800 mt-1">{user.name}</p>
            </div>

            <div>
              <label className="text-gray-600 text-sm font-medium">Email</label>
              <p className="text-lg font-semibold text-gray-800 mt-1">{user.email}</p>
            </div>

            {user.phone && (
              <div>
                <label className="text-gray-600 text-sm font-medium">Phone</label>
                <p className="text-lg font-semibold text-gray-800 mt-1">{user.phone}</p>
              </div>
            )}

            {user.address && (
              <div>
                <label className="text-gray-600 text-sm font-medium">Address</label>
                <p className="text-lg font-semibold text-gray-800 mt-1">{user.address}</p>
              </div>
            )}
          </div>

          <div className="border-t pt-6">
            <h2 className="text-xl font-semibold mb-4">Account Information</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Account Status:</span>
                <span className="font-semibold text-green-600">Active</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Member Since:</span>
                <span className="font-semibold">{new Date(user.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          </div>

          <div className="mt-8 flex gap-4">
            <button
              onClick={() => navigate("/add-address")}
              className="px-6 py-2 bg-primary text-white rounded hover:bg-primary-dull transition"
            >
              Add/Edit Address
            </button>
            <button
              onClick={() => navigate("/my-orders")}
              className="px-6 py-2 border border-primary text-primary rounded hover:bg-primary/10 transition"
            >
              My Orders
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
