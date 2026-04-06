import jwt from "jsonwebtoken"

const authSeller=async(req,res,next)=>{
    const {sellerToken}=req.cookies;
    if(!sellerToken){
        return res.json({success:false,message:"Not Authorized"})
    }
    try {
        const tokenDecode=jwt.verify(sellerToken,process.env.JWT_SECRET.trim())
        if(tokenDecode.email===process.env.SELLER_EMAIL){
            next();
        }
        else{
            return res.json({success:false,message:"Not Authorized"})
        }
        
    } catch (error) {
        console.log("🔴 JWT Verification Error:", error.message);
        console.log("JWT_SECRET env exists:", !!process.env.JWT_SECRET);
        return res.json({success:false,message:"Token verification failed"})
    }

}

export default authSeller;