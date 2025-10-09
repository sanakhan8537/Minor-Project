const express=require('express');
const cors = require('cors');
const app=express();
const UserRouter=require('./routers/UserRouter');
const LocalStayRouter=require('./routers/LocalStayRouter');

const port=5000;

app.use(cors({
    origin:['http://localhost:3000']
}));

app.use(express.json());

app.use('/user',UserRouter);
app.use('/localstay', LocalStayRouter);

app.get('/add',(req,res)=>{
    res.send('response from add');
})

app.get('/getall',(req,res)=>{
    res.send('response from getall');
})

app.get('/delete',(req,res)=>{
    res.send('response from delete');
})

app.listen(port,()=>{
    console.log("Express Server Started");
});