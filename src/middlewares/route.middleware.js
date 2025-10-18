const products = require('../models/product');

const checkProduct = (req,res,next)=>{
    try {
        const productId = req.params.id;
        const product = products.find(p=>p.id==productId)
    
        if(!product){
            return res.status(404).json({
                Message : `product with id ${productId} not exist`,
                data:null
            })
        }
        
        req.product = product;
        next();
        
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })  
    }
}

module.exports = checkProduct;