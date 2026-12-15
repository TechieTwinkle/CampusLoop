import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

/**
 * Uploads a Multer memory buffer directly to Cloudinary.
 * @param {Buffer} fileBuffer - req.file.buffer from Multer memoryStorage
 * @param {Object} options - Cloudinary folder and transformation options
 * @returns {Promise<Object>} Cloudinary upload result (secure_url, public_id, etc.)
 */
export function uploadBufferToCloudinary(fileBuffer, options = {}) {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: options.folder || "campusloop",
        resource_type: "image",
        transformation: options.transformation || [
          { width: 1200, crop: "limit" },
          { quality: "auto", fetch_format: "auto" },
        ],
      },
      (error, result) => {
        if (error) return reject(error);
        return resolve(result);
      }
    );

    uploadStream.end(fileBuffer);
  });
}

export default cloudinary;