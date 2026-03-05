import { Message } from '../../models/index.js';

class MessageService {
  static async createMessage(data) {
    const { senderName, subject, message } = data;
    const newMessage = await Message.create({ senderName, subject, message });
    return newMessage;
  }
  static async getAllMessages(page, limit) {
    const skip = (page - 1) * limit;
    const messages = await Message.find().sort({ createdAt: -1 }).skip(skip).limit(limit);
    const total = await Message.countDocuments();
    return { messages, total };
  }
  static async deleteMessage(id){
    const deletedMessage = await Message.findByIdAndDelete(id);
    return deletedMessage;
  }
}
export default MessageService;
