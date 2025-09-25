import mongoose from "mongoose";

export async function connectDb(){
    try {
        await mongoose.connect(
            process.env.MONGO_URL as string
        )
        console.log("Mongodb connected");
    } catch (error) {
        console.log("Monogo Connection Error");
        console.log(error);
    }
}

export default connectDb