import express from 'express';
import { enquiry_insert, enquiry_list, enquiry_update, enquiry_delete } from '../../controllers/web/user_Enquiry_controller.js';

let enquiryroutes =express.Router();

// 🔸 insert
enquiryroutes.post("/enquiry-insert", enquiry_insert);
// 🔸 check
enquiryroutes.get("/enquiry-list", enquiry_list);
// 🔸 Update
enquiryroutes.put("/enquiry-update/:id", enquiry_update)
// 🔸 Delete
enquiryroutes.delete("/enquiry-delete/:id",enquiry_delete);

export default enquiryroutes;