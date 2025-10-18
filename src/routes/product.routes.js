const express = require('express');
const checkProduct = require('../middlewares/route.middleware');
const productController = require('../controllers/product.controller');
const router = express.Router();



router.get('/', productController.getAllProducts);
router.get('/export/json', productController.exportProduct);
router.get('/:id', [checkProduct], productController.getProductByID);
router.post('/', productController.addProduct);
router.put('/:id', [checkProduct], productController.updateProduct);
router.delete('/:id', [checkProduct], productController.deleteProduct);


module.exports = router;