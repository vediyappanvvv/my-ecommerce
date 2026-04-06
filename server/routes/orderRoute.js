import express from "express";
import { getAllOrder, getUserOrder, placeOrderCOD, placeOrderOnline, updateOrderStatus } from "../controllers/orderController.js";
import authUser from "../middlewares/authUser.js";
import authSeller from "../middlewares/authSeller.js"

const orderRouter = express.Router();


orderRouter.post('/cod', authUser, placeOrderCOD);
orderRouter.post('/online', authUser, placeOrderOnline);
orderRouter.get('/user', authUser, getUserOrder);
orderRouter.get('/seller', authSeller, getAllOrder);
orderRouter.post('/update-status', authSeller, updateOrderStatus);

export default orderRouter;