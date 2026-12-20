import Auth from "../models/Auth.js"
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


export const register = async (req, res) => {

    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res.status(400).json({ "message": "All fields required" })
    }

    const existingUser = await Auth.findOne({ email });

    if (email == existingUser?.email) {
        return res.status(400).json({ "message": "Email already exist" });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await Auth.insertOne({
            username: username,
            email: email,
            password: hashedPassword
        });

        const token = jwt.sign(
            { userId: newUser._id },
            process.env.JWT_SECRET_KEY,
            { expiresIn: "1h" }
        )

        // Set token in cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 60 * 60 * 1000 //ms
        });

        res.status(200).json({
            "message": "User created successfully", newUser: {
                id: newUser._id,
                username: newUser.username,
                email: newUser.email,
                createdAt: newUser.createdAt,
                updatedAt: newUser.updatedAt
            }
        }
        )
    }

    catch (error) {
        console.error("Error in creating user", error)
        res.status(500).json({ "message": "Internal Server Error" })
    }
}

export const login = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) return res.status(400).json({ "message": "Email and password are required!" });

    try {
        const user = await Auth.findOne({ email });

        if (!user) {
            return res.status(400).json({ "message": "Invalid email or password" });
        }

        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordValid) {
            return res.status(400).json({ "message": "Invalid email or password" });
        }

        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET_KEY,
            { expiresIn: "1h" }
        )

        // Set token in cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 60 * 60 * 1000 //ms
        });

        res.status(200).json({ "message": "Login successfull" });
    } catch (error) {
        console.error("Error in while user login", error)
        res.status(500).json({ "message": "Internal Server Error" })
    }
}

export const logout = async (req, res) => {
    try {
        res.clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
        });

        res.status(200).json({ "message": "User loged out successfully" })
    } catch (error) {
        console.error("Error in while user logout", error)
        res.status(500).json({ "message": "Internal Server Error" })
    }
}

export const getMe = async (req, res) => {

    try {

        const user = await Auth.findById(req.userId).select("-password")

        if (!user) return res.status(404).json({ "message": "User not found" });

        res.status(200).json({ user });
    } catch (error) {
        console.error("Error in getting current user:", error)
        res.status(500).json({ "message": "Internal server error" })
    }

}


