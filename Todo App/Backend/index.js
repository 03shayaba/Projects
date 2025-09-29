const express = require('express');
const {createTodo, updataTodo} = require("./type");
const {todo} = require('./db');
const app = express();
// app.use(express.json());
const Port = 3000;


// zod validation

app.use(express.json());
app.post("/todo" ,async function(req, res){
    const user = req.body;
    const parsedUser = createTodo.safeParse(user);
    if(!parsedUser.success){
        res.status(411).json({
            msg:"you sent the wrong inputs",
        })
        return;
    }
 await  todo.create({
        title:parsedUser.data.title,
        description:parsedUser.data.description,
    })
    res.json({
        msg:'Todo created successfully'
    })
})

app.get("/todos" ,  async function(req, res){
    const todos =await todo.find({});
    res.json({
        todos:todos
    })
})

app.put('/completed' ,async function(req,res){
    const updatePayload = req.body;
    const parsePayload = updataTodo.safeParse(updatePayload);
   if(!parsePayload.success){
       res.status(411).json({
           msg:"you sent the wrong inputs",
       })
       return;
   }
   await todo.updateMany({
    _id:req.body.id
   },{
    completed:true
   })
   res.json({
    msg:"todo updated successfully" 
   })
})

app.listen(Port , ()=>{
    console.log(`Server is listen in port ${Port}`)
})