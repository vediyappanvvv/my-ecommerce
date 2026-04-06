import { useEffect, useState } from "react";
import { useAppContext } from "../context/Appcontext";
import { dummyOrders } from "../assets/assets";
import toast from "react-hot-toast";

const MyOrder = () => {
  const [myorder, setMyorder] = useState([]);
  const { currency,user,axios } = useAppContext();

  const fetchMyorder = async () => {
    try {
      const { data } = await axios.get("/api/order/user");

      if (data.success) {
        setMyorder(data.orders);
      } else {
        toast.error(data.message || "Failed to fetch orders");
      }
    } catch (error) {
      toast.error("Failed to fetch orders");
    }
  };

  useEffect(() => {
    if (user) {
      fetchMyorder();
      console.log("My Orders:", myorder);
    }
  }, [user]);


  return (
    <div className="mt-16 mb-16 px-4 md:px-16 lg:px-24">

      {/* Title */}
      <div className="mb-8">
        <p className="text-2xl md:text-3xl font-semibold">My Orders</p>
        <div className="w-16 h-1 bg-primary mt-1 rounded"></div>
      </div>

      {/* Empty */}
      {myorder.length === 0 ? (
        <p className="text-gray-500">No Orders Found</p>
      ) : (
        myorder.map((order, index) => (
          <div
            key={index}
            className="border rounded-xl p-4 mb-6 shadow-sm bg-white"
          >

            {/* Top Row */}
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-2 mb-4">
              <p className="text-sm text-gray-500">
                Order ID:{" "}
                <span className="font-medium text-black">{order._id}</span>
              </p>

              <p className="text-sm text-gray-500">
                {new Date(order.createdAt).toLocaleString("en-IN", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>

            {/* Products */}
            <div className="space-y-3">
              {order.items.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 border-b pb-3"
                >
                  <img
                    src={item.product.image[0]}
                    alt={item.product.name}
                    className="w-16 h-16 object-cover rounded"
                  />

                  <div className="flex-1">
                    <p className="font-medium">{item.product.name}</p>
                    <p className="text-sm text-gray-500">
                      Qty: {item.quantity}
                    </p>
                  </div>

                  <p className="font-medium">
                    {currency}
                    {item.product.offerPrice * item.quantity}
                  </p>
                </div>
              ))}
            </div>

            {/* Bottom Row */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mt-4 gap-2">

              <p className="text-sm">
                Status:{" "}
                <span className="text-green-600 font-medium">
                  {order.status}
                </span>
              </p>

              <p className="text-sm text-gray-500">
                Payment: {order.paymentType}{" "}
                {order.isPaid ? (
                  <span className="text-green-600">(Paid)</span>
                ) : (
                  <span className="text-red-500">(Pending)</span>
                )}
              </p>

              <p className="font-semibold text-lg">
                Total: {currency}
                {order.amount}
              </p>
            </div>

          </div>
        ))
      )}
    </div>
  );
};

export default MyOrder;