import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import aiRoutes from "./routes/aiRoutes.js"
dotenv.config();

const app=express();
app.use(cors(
    {
        origin: process.env.FRONTEND_URL
    }
));
app.use(express.json());

app.use("/api/ai",aiRoutes);

app.get("/",(req,res)=>{
    res.send("hello from backend");
})

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});