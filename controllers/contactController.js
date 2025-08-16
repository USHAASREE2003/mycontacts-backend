// always a title has to be given 

const asyncHandler = require("express-async-handler");
const Contact = require("../models/contactModel");

// @description Get all contacts
// @route GET /api/contacts 
// @acccess private
const getContacts = asyncHandler(async(req,res) =>
{
    const contacts = await Contact.find({user_id: req.user.id});
    res.status(200).json(contacts);
});


// @description Create new contacts 
// @route POST /api/contacts 
// @acccess private

const createContact = asyncHandler(async(req,res) =>
{
    console.log("The request body is : ",req.body);
    //to prevent error while getting the data 
    const{name,email,phone}= req.body;
    if(!name || !email || !phone){
        res.status(400);
        throw new Error ("All fills are mandatory !");
    }

    const contact = await Contact.create({
        name,
        email,
        phone,
        user_id: req.user.id
    });
    res.status(201).json(contact);
});


// @description Get contact
// @route GET /api/contacts /:id
// @acccess private

const getContact = asyncHandler(async(req,res) =>
{
    const contact  = await Contact.findById(req.params.id);
    if(!contact){
        res.status(404);
        throw new Error("Contact not found");
    }
    res.status(200).json(contact);
});

// @description Update contact 
// @route PUT /api/contacts/:id
// @acccess private

const updateContact = asyncHandler(async(req,res) =>
{
    const contact  = await Contact.findById(req.params.id);
    if(!contact){
        res.status(404);
        throw new Error("Contact not found");
    }

    if(contact.user_id.toString() !== req.user.id){
        res.status(403);
        throw new Error("User don't have the permission to update other's contacts");
    }

    const updatedContact = await Contact.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new : true}
    );
    res.status(200).json(updatedContact);
});

// @description Deletecontact 
// @route DELETE /api/contacts/:id
// @acccess private

const deleteContact = asyncHandler(async (req, res) => {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    if (!contact) {
        res.status(404);
        throw new Error("Contact not found");
    }

    if(contact.user_id.toString() !== req.user.id){
        res.status(403);
        throw new Error("User don't have the permission to update other's contacts");
    }


    res.status(200).json(contact);
});



module.exports = {getContacts,createContact,getContact,updateContact,deleteContact};