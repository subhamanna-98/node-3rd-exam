const User = require("../models/profile");

const fs = require("fs");
const path = require("path");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const uploadToCloudinary = require("../utlis/cloudinary");
const cloudinary = require("cloudinary").v2;

class ProfileController {
  async getProfile(req, res) {
    try {
      const users = await User.find();

      return res.status(200).json({
        success: true,
        data: users,
      });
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

      const user = await User.findById(id);

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      const updated = await User.findByIdAndUpdate(id, req.body, {
        new: true,
        runValidators: true,
      });

      return res.status(200).json({
        success: true,
        data: updated,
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
      console.log("REQ FILE:", req.file);
      console.log("REQ BODY:", req.body);
      const id = req.params.id;

      const user = await User.findById(id);

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "Image file is required",
        });
      }

      if (user.cloudinaryid) {
        await cloudinary.uploader.destroy(user.cloudinaryid);
      }

      const result = await uploadToCloudinary(req.file);

      user.profileImage = result.secure_url;
      user.cloudinaryid = result.public_id;

      const updatedUser = await user.save();

      return res.status(200).json({
        success: true,
        data: updatedUser,
      });
    } catch (error) {
      console.log("ERROR:", error);
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new ProfileController();
