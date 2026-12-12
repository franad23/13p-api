import mongoose from "mongoose"

async function connectDB () {
    try {
        console.log('STRING MONGO', process.env.MONGO_STRING )
        await mongoose.connect(process.env.MONGO_STRING as string);
        console.log('DB CONNECTED');   
    } catch (error) {
        // console.log(error);
        console.log('DB CONNECTION FAILED');
        process.exit();
    }
}

export {
    connectDB
}