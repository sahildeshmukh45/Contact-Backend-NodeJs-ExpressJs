import asyncHandler from "express-async-handler";
import Contact from "../models/contactModel.js";


//@desc Get All Contacts
//@route GET /api/contacts
//@access public 
export const getContacts = asyncHandler (async (req, res) => {
    const contacts = await Contact.find();
            res.status(200).json(contacts);
    });

//@desc Get  Contact by id
//@route GET /api/contacts/:id
//@access public 
export const getContact = asyncHandler(async (req, res) => {
        res.status(200).json({ message: "Get  contact by id" });
    });

//@desc Create New Contact 
//@route POST /api/contacts/createContact/
//@access public 
export const createContact =asyncHandler(async (req, res) => {

    if(!req.body.name  || !req.body.email || !req.body.phone){
        res.status(400);
        throw new Error("All Fields Are Mandatory !");
    }
    const contact = await Contact.create({
        name : req.body.name,
        email : req.body.email,
        phone : req.body.phone
    });
        res.status(200).json(contact);
    });

//@desc update New Contact 
//@route PUT /api/contacts/updateContact/:id
//@access public 
export const updateContact =  asyncHandler(async (req,res)=>{
        res.status(200).json({message : "Contact update"})
});


//@desc update New Contact 
//@route DELETE /api/contacts/deleteContact/:id
//@access public 
export const deleteContact = asyncHandler(async (req,res)=>{
        res.status(200).json({message : "Contact Deleted"})
}) ;
