const express = require("express");
const {getProductById} = require("../controller/product.controller.js")
const {createProduct }= require("../controller/product.controller.js")
const {getProduct} = require("../controller/product.controller.js")
const {productUpdate} = require("../controller/product.controller.js")
const {productDelete} = require("../controller/product.controller.js")

const router = express.Router();



router.get("/",getProduct)
router.get("/:id",getProductById)
   
router.post("/create",createProduct)
router.put("/update/:id",productUpdate)
router.delete("/delete/:id",productDelete)

module.exports = router