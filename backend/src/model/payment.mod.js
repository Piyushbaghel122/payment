const mongoose = require("mongoose");
const paymentSchema = new mongoose.Schema(
    { 
        userId: {
            type: String,
            required: true,            
        }, 
        orderId: {
            type: String,
            required: true ,
        },
        razorpayOrderId: {
            type: String,
            required: true,
        },
        razorpayPaymentId: {
            type: String,
            default: "",
        },
        razorpaySignature: {
            type: String,
            default: "",
        }, 
        amount: {
            type: Number,
            required: true,
        },
        currency: {
            type: String,
            default: "INR",
        },
        status: {
            type: String, 
            enum: ["created" , "pending" , "success" , "failed" , "refunded"],
            default: "created",
        }, 
        paymentMethod: {
            type: String,
            default: "",
        },
        receipt: {
            type: String,
            required: true,
        },
        notes: {
          type: Object,
          default: {},
        }, 
    },

   {
    timestamps: true,
   }
);

module.exports = mongoose.model("payment" , paymentSchema);
