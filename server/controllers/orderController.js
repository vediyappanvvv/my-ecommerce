import Product from "../models/Product.js";
import Order from "../models/Order.js";
import razorpay from "../configs/razorpay.js";
import crypto from "crypto";

// Place Order COD : /api/order/cod
export const placeOrderCOD = async (req, res) => {
    try {
        const userId = req.userId;  // ✅ Get from middleware
        const { items, address } = req.body;
        if (!address || !items || !Array.isArray(items) || items.length === 0) {
            return res.status(400).json({ success: false, message: "Invalid data" });
        }

        let amount = 0;

        for (const item of items) {
            if (!item.product || typeof item.quantity !== "number") {
                return res.status(400).json({ success: false, message: "Invalid item data" });
            }

            const product = await Product.findById(item.product);
            if (!product) {
                return res.status(404).json({ success: false, message: `Product not found: ${item.product}` });
            }

            amount += product.offerPrice * item.quantity;
        }

        amount += Math.floor(amount * 0.02);

        const order = await Order.create({
            userId,
            items,
            amount,
            address,
            paymentType: "COD"
        });

        return res.json({ success: true, message: "Order placed successfully", order });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ success: false, message: error.message || "Server error" });
    }
};

// Place Order ONLINE (Razorpay) : /api/order/online
export const placeOrderOnline = async (req, res) => {
    try {
        const userId = req.userId;  // ✅ Get from middleware
        const { items, address, paymentId } = req.body;
        if (!address || !items || !Array.isArray(items) || items.length === 0) {
            return res.status(400).json({ success: false, message: "Invalid data" });
        }

        let amount = 0;

        for (const item of items) {
            if (!item.product || typeof item.quantity !== "number") {
                return res.status(400).json({ success: false, message: "Invalid item data" });
            }

            const product = await Product.findById(item.product);
            if (!product) {
                return res.status(404).json({ success: false, message: `Product not found: ${item.product}` });
            }

            amount += product.offerPrice * item.quantity;
        }

        amount += Math.floor(amount * 0.02);

        const order = await Order.create({
            userId,
            items,
            amount,
            address,
            paymentType: "ONLINE",
            isPaid: true,
            paymentId
        });

        return res.json({ success: true, message: "Order placed successfully", order });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ success: false, message: error.message || "Server error" });
    }
};

// Get Order By user Id : /api/order/user
export const getUserOrder = async (req, res) => {
    try {

        const userId = req.userId;

        const orders = await Order.find({ userId })
        .populate("items.product address")
        .sort({ createdAt: -1 });

        res.json({ success: true, orders });

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

// Get All user Order(for sale /admin) : /api/order/seller
export const getAllOrder = async (req, res) => {
    try {
        const orders = await Order.find({
            $or: [{ paymentType: "COD" }, { isPaid: true }]
        }).populate("items.product address").sort({ createdAt: -1 });

        res.json({ success: true, orders });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: error.message || "Server error" });
    }
};


//razorpay order creation : /api/order/razorpay

export const createOrder = async (req, res) => {
  try {
    const { amount } = req.body;

    const options = {
      amount: amount * 100, // paise
      currency: "INR",
      receipt: "receipt_order_1"
    };

    const order = await razorpay.orders.create(options);

    res.json({
      success: true,
      order
    });

  } catch (error) {
    res.json({
      success: false,
      message: error.message
    });
  }
};

//razorpay payment verification : /api/order/verify
export const verifyPayment = async (req, res) => {
  try {

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    } = req.body;

    const sign = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSign = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(sign.toString())
      .digest("hex");

    if (razorpay_signature === expectedSign) {
      res.json({ success: true });
    } else {
      res.json({ success: false });
    }

  } catch (error) {
    res.json({
      success: false,
      message: error.message
    });
  }
};

// Update Order Status : /api/order/update-status
export const updateOrderStatus = async (req, res) => {
    try {
        const { orderId, status } = req.body;

        if (!orderId || !status) {
            return res.json({ success: false, message: "Order ID and Status are required" });
        }

        const order = await Order.findByIdAndUpdate(
            orderId,
            { status },
            { new: true }
        ).populate("items.product address");

        if (!order) {
            return res.json({ success: false, message: "Order not found" });
        }

        res.json({ success: true, message: "Order status updated", order });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: error.message || "Server error" });
    }
};