import mongoose from "mongoose";

const ConnectionDB = async () =>{
    try {
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("Mongodb Connection successful")
    } catch (error) {
        console.log("Mongodb Connection Failed")
    }
}
export default ConnectionDB