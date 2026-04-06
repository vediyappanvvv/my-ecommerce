import jwt from 'jsonwebtoken'

const authUser = async (req, res, next) => {
    const { token } = req.cookies;

    if (!token) {
        return res.json({ success: false, message: "Not Authorized" })
    }

    try {
        const tokenDecode = jwt.verify(token, process.env.JWT_SECRET.trim())

        if (tokenDecode.id) {
            req.userId = tokenDecode.id   // ✅ FIXED
        } else {
            return res.json({ success: false, message: "Not Authorized" })
        }

        next();

    } catch (error) {
        console.log("🔴 JWT Verification Error:", error.message);
        console.log("JWT_SECRET env exists:", !!process.env.JWT_SECRET);
        return res.json({ success: false, message: "Token verification failed" })
    }
}

export default authUser;