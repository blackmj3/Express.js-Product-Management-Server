const fs = require('fs');
const path = require('path');

const exportProductsToJSON = (products)=>{
    const filePath = path.join(__dirname, 'products.json')
    const jsonData = JSON.stringify(products,null,2);//edit from chat
    fs.writeFileSync(filePath,jsonData,'utf-8');
    
    return filePath
}

module.exports = {exportProductsToJSON};