import jwt from 'jsonwebtoken'

//Login Seller : /api/seller/login

export const sellerLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (password === process.env.SELLER_PASSWORD && email === process.env.SELLER_EMAIL) {
            const token = jwt.sign(
                { email },
                process.env.JWT_SECRET.trim(),
                { expiresIn: "7d" }
            );

            const isProduction = process.env.NODE_ENV === "production";
            res.cookie('sellerToken', token, {
                httpOnly: true,
                secure: isProduction,
                sameSite: isProduction ? 'none' : 'strict',
                maxAge: 7 * 24 * 60 * 60 * 1000,
            });

            return res.json({ success: true, message: "Logged In" });
        } else {
            return res.json({ success: false, message: "Invalid Credentials" });
        }

    } catch (error) {
        console.log(error.message);
        return res.json({ success: false, message: error.message });
    }
}



//seller isAuth : /api/seller/is-auth
export const isSellerAuth = async (req, res) => {
    try {
   
        return res.json({success: true})

    } catch (error) {
        console.log(error.message);
        res.json({success: false,message: error.message})
    }
}

// Seller Logout: /api/seller/logout

export const Sellerlogout = async (req, res) => {
    try {
        const isProduction = process.env.NODE_ENV === 'production';
        res.clearCookie('sellerToken', {
            httpOnly: true,
            secure: isProduction,
            sameSite: 'none',
        });

        return res.json({ success: true, message: "logout" })
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })
    }
}