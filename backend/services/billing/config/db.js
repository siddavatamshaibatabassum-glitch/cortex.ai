import mongoose from "mongoose"

const connectDb=async ()=>{
    try {
      console.log("URI is:", process.env.MONGODB_URI)
       await mongoose.connect(process.env.MONGODB_URI) 
       console.log("db connected")
    } catch (error) {
       console.log(`db error ${error}`) 
    }
}

export default connectDb