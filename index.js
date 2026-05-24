const express=require('express');

const DB = require('./utils/db-connection');
const studentRoute = require('./Routes/studentRoute');
const app =express();
const User =require('./models/student');
app.use(express.json());
app.get('/',(req,res)=>{
    res.send("hello world");
})


app.use('/students',studentRoute);
DB.sync({force:true}).then(()=>{
   const port = 3000;
app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
})

}).catch((err)=>{
    console.log(err);
})
