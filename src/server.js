require("dotenv").config();
const connect= require('./config/db');
const app=require('./app.js');

connect();
const PORT=process.env.PORT;

app.listen(PORT,()=>{
    console.log(`Port : ${PORT}`);
});


