import mongoose from "mongoose";

const TaskSchema = new mongoose.Schema({

name:{
type:String,
required:true
},

description:{
type:String,
required:true
},

status:{
type:String,
default:"Pending"
}

});

export default mongoose.model("Task",TaskSchema);