const express = require('express');
const app = express();

const morgan = require('morgan');
const {PORT} = require('./src/config/serverConfig');


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));
app.use('/api/v1/products',require('./src/routes/product.routes'));


app.listen(PORT,()=>{
    console.log(`http://localhost:${PORT}`);
});