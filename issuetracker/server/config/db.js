import mongoose from 'mongoose';
import dotenv from 'dotenv';

// load .env config
dotenv.config();

const connectDB = async () => {
    try {
        // console.log(process.env.MONGO_URI)
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB connected`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

export default connectDB;