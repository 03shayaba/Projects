const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/todoApp').then(()=>{
    console.log("connected to mongoDB");
}).catch((err)=>{
    console.log("error connecting to mongoDB", err);
})
 const todoSchema = new mongoose.Schema({
    title:String,
    description:String,
    completed:Boolean
 })


 const todo = mongoose.model('todo',todoSchema);
 module.exports ={
    todo
 }