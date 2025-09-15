const mongoose = require("mongoose");
const localStaySchema=new mongoose.Schema({
    OwnerName:{
        type:String,
        required:true,
    },
    address:{
        type:String,
        required:true,
    },
    ContactNumber:{
        type:Number,
        required:true,
    },
    noofRooms:{
        type:Number,
        required:true,
    },
    PricePerNight:{
        type:Number,
        required:true,
    },
    foodIncluded:{
        type:Boolean,
        default:false,
    },
    facilities:[
    {
        type:String,
    },
],
    images:[
        {
            type:String,
        },
    ],
    isAvailable:{
        type:Boolean,
        default:true,
    },
},
{timestamps:true}
);
// module.exports=mongoose.model('LocalStay',LocalStaySchema);
// export default LocalStayModel;
module.exports = mongoose.model("LocalStay", localStaySchema);