import 'dotenv/config';
import cookieParser from 'cookie-parser';
import express from 'express'
import cors from'cors';
import ConnectDB from './configs/db.js';
import userRoute from './routes/userRoute.js';
import sellerRoute from './routes/sellerRoute.js';
import connectCloudinary from './configs/cloudinary.js';
import productRoute from './routes/productRoute.js';
import cartRouter from './routes/cartRoute.js';
import addressRoute from './routes/addressRoute.js';
import orderRouter from './routes/orderRoute.js';
import paymentRoute from './routes/paymentRoute.js';
import supportRoute from "./routes/supportRoute.js";

const app = express();
const port= process.env.PORT || 4000;

await ConnectDB();
connectCloudinary();

//Allow Multiple Orgins
const allowedOrigins=['http://localhost:5173']

//Middleware configuration 
app.use(express.json())
app.use(cookieParser());
app.use(cors({ origin: allowedOrigins, credentials: true }));

app.get('/',(req,res)=>res.send("API is working"));
app.use('/api/user',userRoute)
app.use('/api/seller',sellerRoute)
app.use('/api/product',productRoute)
app.use('/api/cart',cartRouter)
app.use('/api/address',addressRoute)
app.use('/api/order',orderRouter)
app.use("/api/payment", paymentRoute);
app.use("/api/support", supportRoute);



app.listen(port,()=>{
    console.log(`Server is Runing on http://localhost:${port}`)
})

