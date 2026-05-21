const users = require('../model/userModel')
const jwt = require('jsonwebtoken')

exports.registerController = async (req, res) => {
    console.log("inside register controller");

    const { name, email, password } = req.body


    try {
        const existingUser = await users.findOne({ email })
        if (existingUser) {
            res.status(409).res("User Already Exist")
        }
        else {
            const newUser = new users({ name, email, password }) // users.create({name,email,password})
            await newUser.save()
            res.status(200).json(newUser)
        }
    }
    catch (err) {
        console.log("error", err);
    }
}

exports.loginController = async (req, res) => {
    console.log("inside login controller");

    const { email, password } = req.body

    try {
        const userExisting = await users.findOne({ email })

        if (userExisting) {
            if (userExisting.password == password) {
                // login succes
                const token = jwt.sign({ userId: userExisting._id }, process.env.JWT_PASSWORD)
                res.status(200).json({ user: userExisting, token })
            }
            else {  
                res.status(404).json("invalid password/email")
            }

        }
    }
    catch (err) {
        console.log(err);

    }
}

exports.googleLoginCOntroller = async (req, res) => {
    console.log("inside login controller");

    const { name, email, password, profile } = req.body

    try {
        const userExisting = await users.findOne({ email })

        if (userExisting) {
            const token = jwt.sign({ userId: userExisting._id }, process.env.JWT_PASSWORD)
            res.status(200).json({ user: userExisting, token })
        } else {
            const newUser=new users({name,email,password,profile})
            await newUser.save()
            const token = jwt.sign({ userId: newUser._id }, process.env.JWT_PASSWORD)
            res.status(200).json({ user: newUser, token })
        }
    }
    catch (err) {
        console.log(err);

    }
}

// admin profile

exports.editAdminProfile = async (req, res) => {
    console.log("inside editAdiminProfie");
    const { name, password, profile } = req.body
    const prof = req.file ? req.file.filename : profile
    console.log(prof);
    
    const userId = req.payload

    try {
        const updateAdmin = await users.findByIdAndUpdate({ _id: userId }, { name, password, profile: prof }, { new: true })
        console.log(updateAdmin);       
        res.status(200).json(updateAdmin)
    }
    catch (err) {
        res.status(500).json(err)
    }
}

// edit user profile

exports.editUserProfile = async (req, res) => {
    console.log("inside editUserProfile");
    const { name, password, profile ,bio} = req.body
    
    const userId = req.payload

    try {
        const existingUser=await users.findById(userId)
        const prof = req.file ? req.file.filename :existingUser. profile
        const updateUser = await users.findByIdAndUpdate({ _id: userId }, { name, password, profile: prof ,bio}, { new: true })
        console.log(updateUser);       
        res.status(200).json(updateUser)
    }
    catch (err) {
        res.status(500).json(err)
    }
}