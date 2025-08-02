import { enquiry_model } from '../../models/userenquiry.js';

export let enquiry_insert = (req, res) => {
    let { sName, sEmail, sPhone, sMessage } = req.body;

    let enquiry = new enquiry_model({
        name: sName,
        email: sEmail,
        phone: sPhone,
        message: sMessage
    });

    enquiry.save()
        .then(() => {
            res.send({ status:1,message: "Data saved successfully" });
        })
        .catch((error) => {
            res.status(500).send({status:0, error: "Failed to save data", details: error.message });
        });
};

export let enquiry_list = async (req,res)=>{
    let enquiry_list = await enquiry_model.find();
    res.status(200).json({status:1,message:"enquiry_list",data:enquiry_list})
};


export let enquiry_update = async (req, res) => {
    try {
        const enid = req.params.id;
        const { sName, sEmail, sPhone, sMessage } = req.body;

        const updateobj = {
            name: sName,
            email: sEmail,
            phone: sPhone,
            message: sMessage
        };

        const updateres = await enquiry_model.updateOne({ _id: enid }, updateobj);

        res.send({
            success: true,
            updated: updateres.modifiedCount,
            id: enid
        });
    } catch (err) {
        res.status(500).send({
            success: false,
            error: err.message
        });
    }
};

export let enquiry_delete =  async (req, res) => {
    try {
        const enid = req.params.id;
        const delete_enquiry = await enquiry_model.deleteOne({ _id: enid });

        res.send({
            status: 1,
            message: "ID deleted successfully",
            id: enid,
            delres: delete_enquiry
        });
    } catch (err) {
        res.status(500).send({ status: 0, error: err.message });
    }
};