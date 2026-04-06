import express from "express"
import { upload } from "../configs/multer.js";
import authSeller from "../middlewares/authSeller.js";
import { addProduct, changeStock, productById, productList } from "../controllers/productController.js";

const productRoute = express.Router();

productRoute.post('/add', upload.array('images'), authSeller, addProduct);
productRoute.get('/list', productList);
productRoute.post('/stock', authSeller, changeStock);

// Always keep dynamic route last
productRoute.get('/:id', productById);

export default productRoute;