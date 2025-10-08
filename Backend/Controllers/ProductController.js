const productModel=require('../models/productModel')

//get products api- /api/v1/products
exports.getProducts=async(req,res,next)=>{
   const query= req.query.keyword?{
        name:{
            $regex:req.query.keyword,
            $options:'i'
        }
    }:{}

    const products=await productModel.find(query)
    res.json({
        success:true,
        products:products
    })

}


//get single product api- /api/v1/product/:id
exports.getSingleProduct = async (req, res, next) => {
  try {
    const product = await productModel.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    res.status(200).json({
      success: true,
      product
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


