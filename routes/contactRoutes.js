import express from "express";
import  {getContact, createContact, deleteContact, updateContact, getContacts } from "../Controller/contactController.js";

const router = express.Router();

router.route("/")
    .get(getContacts);

router.route("/:id")
    .get(getContact);

router.route("/createContact")
    .post(createContact);

router.route("/updateContact/:id")
    .put(updateContact);


router.route("/deleteContact/:id")
    .delete(deleteContact);

export default router;
