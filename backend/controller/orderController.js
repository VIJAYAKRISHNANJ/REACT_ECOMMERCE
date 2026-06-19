const orderModel = require("../models/order.model");

//create Order -/api/v1/order
exports.createOrder = async (req, res, next) => {
   try {
      const { cartItems } = req.body;

      if (!cartItems || !cartItems.length) {
         return res.status(400).json({
            success: false,
            message: "No cart items found"
         });
      }

      const amount = Number(
         cartItems.reduce((acc, item) => acc + item.product.price * item.qty, 0).toFixed(2)
      );

      const order = await orderModel.create({
         cartItems,
         amount,
         status: "pending",
      });

      res.json({
         success: true,
         order
      });
   } catch (error) {
      res.status(500).json({
         success: false,
         message: error.message
      });
   }
};

