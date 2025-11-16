import { timeStamp } from "console";
import mongoose from "mongoose";


const contactSchema = mongoose.Schema({
    name:{
        type:String,
        required:[true, "Please Add the contact name"],
    },

    email:{
        type:String,
        required:[true, "Please Add the contact name"],
    },
    phone:{
        type:String,
        required:[true,"Please Add contact number"]
    }
},

{
    timestamps: true,
}

);

const Contact  = mongoose.model("Contact",contactSchema);
export default Contact ;