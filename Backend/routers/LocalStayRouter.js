const express=require("express");
const LocalStayModel=require("../models/LocalStayModel.js");
const router=express.Router();

router.get("/rooms",async(req,res)=>{
    try{
        const rooms=await LocalStay.find();
        res.json(rooms);
    }catch(err){
        res.status(500).json({error:"Error fetching rooms"});
    }
});
//Add new Local ghar
router.post("/",async(req,res)=>{
    try{
        const newStay=new LocalStayModel(req.body);
        await newStay.save();
        res.status(201).json(newStay);
    }catch(err){
        res.status(400).json({error:err.message});
    }
});
//Get all local ghar
router.get("/",async(req,res)=>{
    try{
        const stays=await LocalStayModel.find();
        res.json(stays);
    }catch(err){
        res.status(500).json({error:err.message});
    }
});
//Get single ghar by id
router.get("/:id",async(req,res)=>{
    try{
        const stay=await LocalStayModel.findById(req.params.id);   
        if(!stay){
        return res.status(404).json({error:"Ghar not found"});
        }
        res.json(stay);
    }catch(err){
        res.status(500).json({error:err.message});
    }
});
//Update ghar by id
router.put("/:id",async(req,res)=>{
    try{
       const updatedStay=await LocalStayModel.fndByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
       );
       if(!updatedStay){
        return res.status(404).json({error:"Ghar not found"});
       }
       res.json(updatedStay);
    }catch(err){
        res.status(400).json({error:err.message});
    }
});
//Delete ghar by id
router.delete("/:id",async(req,res)=>{
    try{
        await LocalStayModel.findByIdAndDelete(req.params.id);
        res.json({message:"Ghar deleted successflly"});
    }catch(err){
        res.status(500).json({error:err.message});
    }
    });
    // export default router;
    module.exports=router;
