const mongoose=require('mongoose');
const url='mongodb+srv://sana_khan:abc12345@cluster0.fvh8noi.mongodb.net/mydb0011?retryWrites=true&w=majority&appName=Cluster0'
mongoose.connect(url)
.then((result) => {
    console.log('Database connected');
}).catch((err) => {
    console.log(err);
});
console.log('Task 1');
console.log('Task 2');
module.exports=mongoose;

