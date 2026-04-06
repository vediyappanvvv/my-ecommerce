import express from "express"
import authUser from "../middlewares/authUser.js";
import { addAdress, getAddress } from "../controllers/addressController.js";

const addressRoute = express.Router();

addressRoute.post('/add', authUser, addAdress);
addressRoute.get('/get', authUser, getAddress);

export default addressRoute;