
const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema({
  id: {
    type:Number,
  },
  name: {
    type:String,
  },
  email:{
     type:String,
  } ,
  phone:{
    type:String,
  },
  city:{
       type:String,
  },
  role: {
    type:String,
  },
  status: {
    type: String,
    default: "active"
  }
});

module.exports = mongoose.model("Customer", customerSchema);
