const mongoose = require("mongoose");

const connectDB = async ()=>{
    try{
        const response = await mongoose.connect(process.env.MONGODB_URI);
        console.log("mongodb connected");
    }
    catch(error){
        console.log("mongodb not connected",error);
    }
};

module.exports =connectDB;