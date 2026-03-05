import { asyncHandler } from '../../middlewares/catchAsyncErrors.js';
import ErrorHandler from '../../middlewares/error.js';
import { MessageService } from '../../services/index.js';
import { StatusCodes } from "http-status-codes";

class MessageController {
  static sendMessage = asyncHandler(async (req, res, next) => {
    const { senderName, subject, message } = req.body;
    if (!senderName || !subject || !message) {
      return next(new ErrorHandler('All fields are required', StatusCodes.BAD_REQUEST));
    }
    const newMessage = await MessageService.createMessage(req.body);
    res.status(StatusCodes.CREATED).json({
      success: true,
      message: 'Message sent successfully',
      data: newMessage,
    });
  });
  static getAllMessages = asyncHandler(async (req, res, next) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const result = await MessageService.getAllMessages(page, limit);

    res.status(StatusCodes.OK).json({
      success: true,
      message: 'Messages retrieved successfully',
      pagination: {
        total: result.total,
        page,
        limit,
        totalPages: Math.ceil(result.total / limit),
      },
      data: result,
    });
  });
  static deleteMessage = asyncHandler(async (req, res, next) => {
    const { id } = req.params;
    const deletedMessage = await MessageService.deleteMessage(id);
    if (!deletedMessage) {
      return next(new ErrorHandler('Message not found', StatusCodes.NOT_FOUND));
    }
    res.status(StatusCodes.OK).json({
      success: true,
      message: 'Message deleted successfully',
    });
  });
}
export default MessageController;
