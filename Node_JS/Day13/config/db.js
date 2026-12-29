import mongoose from "mongoose";

const connectDB = async () => {

    try {

        const db = await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected Successfully");

        return db;

    } catch (error) {

        console.log("MongoDB Connection Failed", error);

        process.exit(1);

    }

};

export default connectDB;