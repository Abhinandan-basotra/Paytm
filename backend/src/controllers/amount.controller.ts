import { Request, Response } from "express";
import { User } from "../models/user.model";
import mongoose from "mongoose";


//getAmount
export const getAmount = async (req: Request, res: Response) => {
    try {
        const userId = req.id;
        const user = await User.findById({ _id: userId });
        if (!user) return res.status(404).json({ msg: "Not authenticated", success: false });

        return res.status(200).json({ amount: user.amount, success: true })
    } catch (error) {
        console.log(error);
        return res.status(500).json({ msg: "Server Error", success: false })
    }
}

//transfer
export const transferMoney = async (req: Request, res: Response) => {
    try {
        const session = await mongoose.startSession();

        session.startTransaction();
        const userId = req.id;
        const { firstname, lastname, amount } = req.body;

        const user = await User.findById({ _id: userId }).session(session);
        if (!user) return res.status(404).json({ msg: "Not authenticated", success: false });
        
        const transferTo = await User.findOne({ firstname: firstname, lastname: lastname }).session(session);
        if (!transferTo)
            {
                await session.abortTransaction();
                return res.status(404).json({ msg: "Username is not found in database", success: false });
            } 

        if (user.amount < amount) {
            await session.abortTransaction();
            return res.status(404).json({ msg: "Transaction Failed, Your have lesser money" , success: false})
        }

        await user.updateOne({
            amount: user.amount - amount
        }).session(session)

        await transferTo.updateOne({
            amount: transferTo.amount + amount
        }).session(session)
        await session.commitTransaction();
        return res.status(200).json({msg: `Transaction of $${amount} is done`, success: true});
    } catch (error) {
        console.log(error);
        return res.status(500).json({ msg: "Server Error", success: false })
    }
}

//addAmount
export const addAmount = async (req: Request, res: Response) => {
    try {
        const userId = req.id;
        const amount = req.body.amount;
        const user = await User.findByIdAndUpdate(userId, {
            $inc:{
                amount: Number(amount)
            }
        });

        return res.status(200).json({msg: "Amount added Successfully", user})
    } catch (error) {
        console.log(error);
        return res.status(500).json({msg: "Internal Server Error", success: false})
    }
}