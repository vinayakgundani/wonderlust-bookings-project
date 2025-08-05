const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRETE,
});


// it creates wonderlust named folder in my cloudinary account to save files and defined its formats also
const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'WonderLust_Dev',
        allowedformats: ["png", "jpeg", "jpg"], // supports promises as well

    },
});

module.exports = { cloudinary, storage }