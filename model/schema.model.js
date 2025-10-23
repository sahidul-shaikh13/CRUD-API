const mongoose = require("mongoose");

const products =  mongoose.Schema({
    product :{
        type: String,
        required: true
    },
    quantity: {
        type: Number, 
        required: true,
    },
    price: {
        type: Number,
        required: true
    }
    
},{timestamps:true})

const Product = mongoose.model("products",products)
module.exports = Product