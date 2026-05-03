const express = require("express");


const {
    createOrder,
  verifyPayment,
  getAllPayments,
  getPaymentById,
  getUserPayments,
  refundPayment,
  razorpayWebhook,
} = require("../controller/payment.controller");

const router = express.Router();

router.post("/create-order" , createOrder);

router.post("/verify" , verifyPayment);

router.get("/" , getAllPayments);

router.get("/:id",  getPaymentById);

router.get("/user/:userId" , getUserPayments);

router.post("/refund/:paymentId" , refundPayment);


router.post("/webhook" , razorpayWebhook);

module.exports = router;
