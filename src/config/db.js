const mongoose=require('mongoose');

const connectDB=  async()=>{
    try{
      const cont = await mongoose.connect(process.env.MONGO_URI);
      console.log("Connection successful");
    }catch(e){
        console.log("Error in connection:",e);
        process.exit(1);
    }
}

module.exports = connectDB;
