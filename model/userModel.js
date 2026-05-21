const mongoose = require('mongoose')    

const userSchema=mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        default:'User'
    },
    profile:{
        type:String,
        default:""
    },
    bio:{
        type:String,
        default:"Bookstore User"
    }
})

const users = mongoose.model("users",userSchema)
module.exports=users