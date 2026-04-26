

const mongoose = require("mongoose");

const Schema = mongoose.Schema;


const UserSchema = new Schema({
    name :{
        type : String,
        required : true
    },
    email :{
        type : String,
        required : true
    },
    password :{
        type : String,
        required : true,
        minlength: 6,
    },
    profileimage :{
        type : String,
        default : "https://ambraee.com/cdn/shop/files/JBL07574.jpg?v=1736702438&width=1080"
    },
    cloudinaryid: {
        type : String
    },
    refreshToken: {
        type : String,
        default:null
    },
    
}, {
    timestamps: true,
    versionKey: false
});


const UserModel = mongoose.model('User', UserSchema);

module.exports = UserModel;