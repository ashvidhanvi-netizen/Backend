import authModel from "../models/authmodels.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


const generateToken = (userId, userEmail, role) => {

    return jwt.sign(
        {
            id: userId,
            email: userEmail,
            role: role
        },
        process.env.JWT_SECRET,
        {
            algorithm: "HS256",
            expiresIn: "1h"
        }
    );

};


export const addingDatas = async (req, res) => {

    try {

        const { username, useremail, userpassword } = req.body;

        const hashPassword = await bcrypt.hash(userpassword, 10);

        const add = await authModel.create({
            username,
            useremail,
            userpassword: hashPassword
        });

        res.status(201).json({
            msg: "Successfully Done",
            add
        });

    } catch (error) {

        console.log("Error", error);

        res.status(500).json({
            msg: "error"
        });

    }

};



export const loginDatas = async (req, res) => {

    try {

        const { useremail, userpassword } = req.body;

        const usersDatas = await authModel.findOne({ useremail });

        if (!usersDatas) {

            return res.status(404).json({
                msg: "Invalid email"
            });

        }

        const passwordCheck = await bcrypt.compare(
            userpassword,
            usersDatas.userpassword
        );

        if (!passwordCheck) {

            return res.status(401).json({
                msg: "Invalid password"
            });

        }


        const token = generateToken(
            usersDatas._id,
            usersDatas.useremail,
            usersDatas.role
        );


        res.status(200).json({

            msg: "Login Successfully",

            token: token

        });

    } catch (error) {

        console.log("Error", error);

        res.status(500).json({
            msg: "error"
        });

    }

};



export const getDashboard = (req, res) => {

    res.status(200).json({

        message: "Welcome to dashboard",

        user: req.user

    });

};