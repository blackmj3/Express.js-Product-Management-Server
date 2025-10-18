const products = require('../models/product');
const {exportProductsToJSON} = require('../utils/fileUtils');

class ProductController{

    getAllProducts = (req,res)=>{
        try {
            return res.status(200).json(products);
       
        } catch (error) {
            return res.status(500).json({message : 'Server error'})
        }
    }

    getProductByID = (req,res)=>{
        try {           
            const product = req.product;

            return res.status(200).json({
                message : "Done",
                data : product
            })
        
        } catch (error) {
            return res.status(500).json({message : 'Server error'})
        }
    }

    addProduct = (req,res)=>{
        try {
            const {name,price,category,description} = req.body
            const newProduct = {
                id : Date.now(),
                name,
                price,
                category,
                description
            }
            products.push(newProduct);
        
        } catch (error) {
           return res.status(500).json({message : 'Server error'})
        }
    }

    updateProduct = (req,res)=>{
        try {
            const product = req.product;
            const newProduct= req.body;
            
            Object.assign(product,newProduct)
            return res.status(200).json({
                message : `product updated succsessfully`,
                data : newProduct
            })

        } catch (error) {
            return res.status(500).json({message : 'Server error'})
        }
    }

    deleteProduct = (req,res)=>{
        try {
            const {id} = req.params;
            const productIndex = products.findIndex(p=>p.id===id);
            
            products.splice(productIndex,1)
            return res.status(200).json({
                message : `Product with id ${id} deleted successfully`,
                data : null
            })
        
        } catch (error) {
            return res.status(500).json({message : 'Server error'});    
        }   
    }

    exportProduct = (req,res)=>{
        try {
            const filePath = exportProductsToJSON(products);
            
            return res.status(200).json({
                message : "Done",
                data : filePath
            })

        } catch (error) {
            return res.status(500).json({message : 'Server error'});    
        } 
    }
}

module.exports = new ProductController();