//External Module
const express = require('express')
//local or user defined modules
const Connect_Db = require('./model/Connect_Db.model.js');
const productRoute = require("./route/product.route.js")



 
const app = express();
app.use(express.json())

app.use("/api/products",productRoute)
  


 
Connect_Db.then(()=>{
   app.listen(8080,()=>{
    console.log("Server Connected at 8080");
         
}) 
}) 
   