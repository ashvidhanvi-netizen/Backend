import User from '../models/userModel.js';


export const registerUser = async (req, res) => {

    try {

        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: 'User already exists'
            });
        }

        const newUser = new User({
            name,
            email,
            password
        });

        await newUser.save();

        res.status(201).json({
            message: 'User Registered Successfully',
            user: {
                name: newUser.name,
                email: newUser.email
            }
        });

    }
    catch (error) {

        res.status(500).json({
            message: 'Registration Failed',
            error: error.message
        });

    }

};