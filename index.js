import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { enquiry_model } from './app/models/userenquiry.js';
import enquiryroutes from './app/routes/web/enquiryroutes.js';

dotenv.config();

const app = express();
app.use(express.json());

app.use("/web/api", enquiryroutes);

http://localhost:8000/web/api/enquiry



// 🔸 MongoDB Connection
mongoose.connect(process.env.DBURI)
    .then(() => {
        console.log("✅ Connected to MongoDB");
        app.listen(process.env.PORT, () => {
            console.log(`🚀 Server running at http://localhost:${process.env.PORT}`);
        });
    })
    .catch((err) => {
        console.error("❌ MongoDB connection error:", err.message);
    });
