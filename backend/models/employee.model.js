const mongoose = require("mongoose");
const { Schema } = mongoose;

const employeeSchmea= new Schema({
    name:{ type:String,required:true},
    email:String,
    salary:Number,
});

module.exports  = mongoose.model("Employee",employeeSchmea);