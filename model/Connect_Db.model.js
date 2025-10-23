const mongoose = require("mongoose");
require("dotenv").config()


const Connect_Db =  mongoose.connect(process.env.MONGO_URL)
.then(()=>{
    console.log("Database Connected");
    
}).catch((err)=>{
    console.log("Connection Failed",err);
    
})


module.exports = Connect_Db   