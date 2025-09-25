import jwt from 'jsonwebtoken'
import { User } from '../models/user.model';
import bcrypt from "bcryptjs"
import { Request, Response } from 'express';
import { hasSubscribers } from 'diagnostics_channel';

export const login = async (req: Request, res: Response) => {
    try {
        const { firstname, lastname, password } = req.body;
        if (!firstname || !lastname || !password) return res.status(404).json({ 'msg': "Provide all credentials", success: true });
        const user = await User.findOne({ firstname: firstname });
        if (!user) return res.status(404).json({ msg: "Invalid Username or Password", success: false });

        const isCorrectPass = await bcrypt.compare(password, user.password);

        if (!isCorrectPass) return res.status(404).json({ msg: "Invalid Username or Password", success: false });

        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET as string,
            { expiresIn: '2h' }
        )
        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
            maxAge: 4 * 60 * 60 * 1000
        })
        return res.status(200).json({
            msg: "Logged in successfully",
            success: true,
            user
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({ msg: "Server Error", success: false });
    }
}

//signup
export const signup = async (req: Request, res: Response) => {
    try {
        const { firstname, lastname, password } = req.body;
        if (!firstname || !lastname || !password) return res.status(404).json({ 'msg': "Provide all credentials", success: true });
        const isMatch = await User.findOne({ firstname: firstname });
        if (isMatch) return res.status(404).json({ msg: "Firstname is already taken by other user", success: false });

        const hashedPass = await bcrypt.hash(password, 10);
        const user = await User.create({
            firstname: firstname,
            lastname: lastname,
            password: hashedPass
        })

        return res.status(200).json({
            msg: 'User register Successfully',
            success: true,
            user
        })

    } catch (error) {
        console.log(error);
        return res.status(500).json({ msg: "Server Error", success: false })
    }
}

//updateProfile
export const updateProfile = async (req: Request, res: Response) => {
    try {
        const userId = req.id;
        const { firstname, lastname, password } = req.body;

        const user = await User.findById({ _id: userId });
        if (!user) return res.status(404).json({ msg: "User not authenticated" });

        const isMatch = await User.findOne({ firstname: firstname });
        if (isMatch) return res.status(404).json({ msg: "This firstname already taken by other", success: false })
        let hashedPass;
        if (password) { hashedPass = await bcrypt.hash(password, 10); }

        const updatedUser = await User.updateOne({
            firstname: firstname || user.firstname,
            lastname: lastname || user.lastname,
            password: hashedPass || user.password
        })

        return res.status(200).json({ msg: "User Updated Successfullly", success: true, updatedUser });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ msg: "Internal Server Error", success: false })
    }
}


export const getUsers = async (req: Request, res: Response) => {
    try {
        const userId = req.id; 
        const users = await User.find({ _id: { $ne: userId } });
        return res.status(200).json({ msg: `Users`, success: true, users });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ msg: "Internal Server Error", success: false });
    }
}

export const getAllusers = async (req: Request, res: Response) => {
    try {
        const users = await User.aggregate([
            { $sample: { size: 3 } }
        ])

        return res.status(200).json({ msg: "3 Users", users });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ msg: "Internal Server Error", success: false })
    }
}