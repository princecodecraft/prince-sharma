import { StatusCodes } from 'http-status-codes';
import { cloudinary } from '../config/index.js';
import { logger } from './logger.js';

export const uploadFileToCloudinary = async (file, folder) => {
  const result = await cloudinary.uploader.upload(file.tempFilePath, {
    folder,
  });
  if (!result || result.error) {
    logger.error("Cloudinary upload failed", { error: result.error });
    throw new ErrorHandler("File upload failed", StatusCodes.INTERNAL_SERVER_ERROR);
  }
  return result;
};

export const deleteFromCloudinary = async (publicId) => {
  const result = await cloudinary.uploader.destroy(publicId);
  if (!result || result.error) {
    logger.error("Cloudinary deletion failed", { error: result.error });
    throw new ErrorHandler("File deletion failed", StatusCodes.INTERNAL_SERVER_ERROR);
  }
  return result;
}