

const User = require("../models/user");

const fs = require('fs');
const path = require('path')

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const uploadToCloudinary = require("../utlis/cloudinary");

class ProfileController {

    async getProfile(req, res) {
        try {
            
            const existUser = await User.find()

            if (existUser) {
                return res.status(200).json({
                    success: true,
                    message: "User get successfully",
                    data: existUser,
                });
            }
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message,
            });
        }
    }

    async update(req, res) {
        try {
            const id = req.params.id;

            const { name, email, password } = req.body;

            const existUser = await User.findById(id);

            if (!existUser) {
                return res.status(400).json({
                    success: false,
                    message: "User not found",
                });
            }
    
            let isCheck = await bcrypt.compare( String(password), existUser.password);

            if(isCheck){
                let result = await User.findByIdAndUpdate(id, req.body, {new : true});
                return res.status(200).json({
                    success: true,
                    message: "updated successfully",
                    data : result
                });
            }  

            
            return res.status(400).json({
                success: false,
                message: "Invalid Credentials",
            });
            

            const token = jwt.sign(
                {
                    id: existuser._id,
                    name: existuser.name,
                    email: existuser.email,
                    
                },
                process.env.JWT_SECRECT,
                { expiresIn: "1h" },
            );

            return res.status(200).json({
                success: true,
                message: "User logged in successfully",
                data: {
                    id: existuser._id,
                    name: existuser.name,
                    email: existuser.email,
                    password: existuser.password,
                    profileImage: existuser.profileImage
                },
                token: token,
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message,
            });
        }
    }

    async updateProfileImage(req, res) {
        try {

            const id = req.params.id;

            const existUser = await User.findById(id);

            if (!existUser) {

                return res.status(400).json({
                    success: false,
                    message: "User not found",
                });
            }
            
            if (existUser.cloudinary_id) {
                await cloudinary.uploader.destroy(existUser.cloudinaryid);
            }


            if(req.file){
                const result = await uploadToCloudinary(req.file);
                
                existUser.profileImage = result.secure_url,
                
                existUser.cloudinaryid = result.public_id
            }


            let newResult = await User.findByIdAndUpdate(id, existUser , {new : true});

            return res.status(200).json({
                success : true,
                message : "User image update successfully",
                data : newResult
            });

        
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message,
            });
        }
    }
}

module.exports = new ProfileController();