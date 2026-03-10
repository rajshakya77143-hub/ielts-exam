import mongoose from "mongoose";

const connectBD = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI as string);
        console.log("MongoDB Connected successfully")
    }
    catch (err) {
        console.log("MongoDB connection error", err);
        process.exit(1);
    }
}

export default connectBD;