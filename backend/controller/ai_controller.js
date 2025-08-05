import { generateResult } from "../config/ai.js";


export const getResult=async(req,res)=>{
   try{

     const {prompt}=req.body;
    if(!prompt){
        return res.status(400).json({message:"Prompt is missing"});
    }

    const result=await generateResult(prompt);
    return res.status(200).json({result});
   }catch(error){
        console.error("Error in getResult:",error);
        return res.status(500).json({message:"Internal Server Error"});
   }
} 