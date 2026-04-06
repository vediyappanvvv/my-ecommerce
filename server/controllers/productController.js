import { cloudinary } from "../configs/cloudinary.js";
import Product from"../models/Product.js"

//Add product - POST : /api/product/add
export const addProduct = async (req, res) => {
    try {
      
        let productData = JSON.parse(req.body.productData)
        const images = req.files;

        let imageUrl = await Promise.all(
            images.map(async (item) => {              
                let result = await cloudinary.uploader.upload(item.path);
                return result.secure_url;
            })
        )
  
        const product = await Product.create({
            ...productData,
            image: imageUrl
        })

        res.json({ success: true, message: "Product Added", product })

    } catch (error) {
        console.log("ERROR:", error); // 👈 important
        console.log(error.response?.data);  // ✅ Correct location
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

//Get product - GET : /api/product/get
export const productList = async (req, res) => {
    try {

        const products = await Product.find()

        res.json({
            success: true,
            products
        })

    } catch (error) {
        res.json({
            success: false,
            message: error.message
        })
    }
}


//Get Single Product : /api/product/:id
export const productById = async (req, res) => {
    try {

        const { id } = req.params;

        const product = await Product.findById(id)

        res.json({
            success: true,
            product
        })

    } catch (error) {
        res.json({
            success: false,
            message: error.message
        })
    }
}
// stack stat : /api/product/list
export const changeStock = async (req, res) => {
    try {

        const { id, inStock } = req.body;
       

        await Product.findByIdAndUpdate(id, { inStock });

        res.json({
            success: true,
            message: "Stock Updated"
        });

    } catch (error) {
        res.json({
            success: false,
            message: error.message
        });
    }
};