import { asyncHandler } from '../../middlewares/catchAsyncErrors.js';
import ErrorHandler from '../../middlewares/error.js';
import { MessageService } from '../../services/index.js';

class MessageController {
  static sendMessage = asyncHandler(async (req, res, next) => {
    const { senderName, subject, message } = req.body;
    if (!senderName || !subject || !message) {
      return next(new ErrorHandler('All fields are required', 400));
    }
    const newMessage = await MessageService.createMessage(req.body);
    res.status(201).json({
      success: true,
      message: 'Message sent successfully',
      data: {
        id: newMessage._id,
        senderName: newMessage.senderName,
        subject: newMessage.subject,
        message: newMessage.message,
        createdAt: newMessage.createdAt,
      },
    });
  });
  static getAllMessages = asyncHandler(async (req, res, next) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const result = await MessageService.getAllMessages(page, limit);

    res.status(200).json({
      success: true,
      message: 'Messages retrieved successfully',
      pagination: {
        total: result.total,
        page,
        limit,
        totalPages: Math.ceil(result.total / limit),
      },
      data: result.messages.map((msg) => ({
        id: msg._id,
        senderName: msg.senderName,
        subject: msg.subject,
        message: msg.message,
        createdAt: msg.createdAt,
      })),
    });
  });
  static deleteMessage = asyncHandler(async (req, res, next) => {
    const { id } = req.params;
    const deletedMessage = await MessageService.deleteMessage(id);
    if (!deletedMessage) {
      return next(new ErrorHandler('Message not found', 404));
    }
    res.status(200).json({
      success: true,
      message: 'Message deleted successfully',
    });
  });
}
export default MessageController;
