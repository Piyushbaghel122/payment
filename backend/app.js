require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./src/config/mongodb");
const paymentRoutes = require("./src/routes/PaymentRoutes");

const PORT = process.env.PORT || 3001;

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/payments" , paymentRoutes);

connectDB();

app.listen(PORT , () => {
  console.log(`server on port http://localhost:${PORT}`)
})
