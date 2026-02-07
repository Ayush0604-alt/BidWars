const express= require("express");
const app=express();
const router=express.Router();
const morgan=require('morgan');
const cors=require('cors');
const helmet=require('helmet');
const cookieParser=require('cookie-parser');
app.use(express.json());//It allows your backend to read JSON data sent in request body.
app.use(helmet());//It helps in security 
app.use(morgan('dev'));//It logs every API request in terminal.
app.use("/api/v1",router);

app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));
app.use(cookieParser());

router.get("/get", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Routing beginning"
  });
});
router.get("/error", (req, res) => {
  throw new Error("Test error working");
});
const authRoutes = require("./routes/auth.routes");

app.use("/api/v1/auth", authRoutes);

const errorHandler = require("./middleware/error.middleware");

app.use(errorHandler);


module.exports=app;