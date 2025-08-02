import mongoose from "mongoose"; 

const user_enquiry_schema = new mongoose.Schema({ 
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  phone: {
    type: Number,
    required: true,
  },
  message: {
    type: String,
    required: true,
  },
});

export const enquiry_model = mongoose.model("enquiry", user_enquiry_schema); 
