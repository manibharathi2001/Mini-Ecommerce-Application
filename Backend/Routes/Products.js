const express=require('express')
const { getProducts, getSingle, getSingleProduct } = require('../Controllers/ProductController')
const router=express.Router()

router.route('/products').get(getProducts)
router.route('/product/:id').get(getSingleProduct)


module.exports=router