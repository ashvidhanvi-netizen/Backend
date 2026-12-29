import mongoose from "mongoose";

const authSchema = new mongoose.Schema({

    username: String,

    useremail: String,

    userpassword: String,

    role: {
        type: String,
        default: "user"
    }

}, { timestamps: true });


authSchema.index(
    { useremail: 1 },
    {
        unique: true,
        collation: { locale: "en", strength: 2 }
    }
);


const authModel = mongoose.model("authmodeldatas", authSchema);


export default authModel;