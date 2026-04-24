

const cloudinary = require("../config/cloudinary");

const uploadToCloudinary = async (file) => {
  const b64 = Buffer.from(file.buffer).toString("base64");
  const dataURI = `data:${file.mimetype};base64,${b64}`;

  return await cloudinary.uploader.upload(dataURI);
};

module.exports = uploadToCloudinary;