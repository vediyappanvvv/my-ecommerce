import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import sendWelcomeEmail from "../utils/sendWelcomeEmail.js";

//Register User : /api/user/register
export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.json({ success: false, message: 'Missing Details' })
        }
        const exitingUser = await User.findOne({ email })
        if (exitingUser)
            return res.json({ success: false, message: "User already exists" })

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({ name, email, password: hashedPassword });
        
        // Send welcome email to new user
        try {
            await sendWelcomeEmail({ userName: name, email });
        } catch (emailError) {
            console.log("Error sending welcome email:", emailError.message);
            // Don't fail the registration if email send fails
        }
        
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET.trim(), { expiresIn: '7d' });

        res.cookie('token', token, {
            httpOnly: true,     //Prevent javaScript to Acess cookie
            secure: process.env.NODE_ENV === "production",  //Use secure cookies in production
            sameSite: process.env.NODE_ENV === "production" ? 'none' : 'strict', //CSRF production
            maxAge: 7 * 24 * 60 * 60 * 1000, //cookie expiration time
        })
        return res.json({ success: true, user: { email: user.email, name: user.name } })

    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })
    }
}

//Login  /api/user/login
export const Login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.json({ success: false, message: 'Email and password Required' })
        }
        const user = await User.findOne({ email });
        if (!user) {
            return res.json({ success: false, message: 'Email invaild' })
        }
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.json({ success: false, message: 'password invaild' })
        }
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET.trim(), { expiresIn: "7d" });
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000,
        })
        return res.json({ success: true, user: { email: user.email, name: user.name } })
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })
    }
}

//Check Auth : /api/user/is-auth
export const isAuth = async (req, res) => {
    try {
        const user = await User.findById(req.userId).select("-password");
        return res.json({success: true,user})

    } catch (error) {
        console.log(error.message);
        res.json({success: false,message: error.message})
    }
}

//Logout User : /api/user/logout

export const logout = async (req, res) => {
    try {
        res.clearCookie('token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : "strict",
        });

        return res.json({ success: true, message: "logout" })
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })
    }
}