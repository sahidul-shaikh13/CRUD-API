const Product = require("../model/schema.model.js");


const getProduct = async (req, res)=>{
    
    try {
        const product = await Product.find({});
        if(!product) return res.json({message: "getProduct Not Found"});
        res.status(200).json({message: "Successfully find All Product",product})
    } catch (error) {
        res.status(500).json({message: error.message})          
    }
}

const getProductById = async(req,res)=>{
    const {id} = req.params
    try{

        const product = await Product.findById(id);
        if(!product) return res.json({message: "getProductById Not Found"});
        res.status(200).json({message: "successfully fetch getProductByid",product})

    }catch(err){
        res.status(500).json({message: err.message})
    }
}

const createProduct = async(req,res)=>{
    try{

        const product = await Product.create(req.body);
        if(!product) return res.json({message: "product Not created"});
        res.status(201).json({message: "Product Created Successfully"});

    }catch(err){
        res.status(500).json({message: err.message})
    }
}

const productUpdate = async (req,res)=>{
    const {id} = req.params
    try{
        const product = await Product.findByIdAndUpdate(id,req.body)
        if(!product) return res.json({message: "Product Not Update"});

        const productUpdated = await Product.findByIdAndUpdate(id);

        res.status(200).json({message: "successfully Product Update",product,"productUpdated":productUpdated});

    
    }catch(err){
        res.status(500).json({message: err.message})
    }
}


const productDelete = async (req,res)=>{
    const {id} = req.params
    try{
        const product = await Product.findByIdAndDelete(id);
        if(!product) return res.json({message: "Delete Product"});
        res.status(200).json({message: "success Product Delete",product})
    }catch(err){
        res.status(500).json({message: err.message})
    }
}

module.exports = {
    getProduct,
    getProductById,
    createProduct,
    productUpdate,
    productDelete
}