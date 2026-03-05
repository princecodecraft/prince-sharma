import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  senderName: {
    type: String,
    minLength: [3, 'Sender name must be at least 3 characters long.'],
  },
  subject: {
    type: String,
    minLength: [3, 'Subject must be at least 3 characters long.'],
  },
  message: {
    type: String,
    minLength: [10, 'Message must be at least 10 characters long.'],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Message = mongoose.model('Message', schema);
export default Message;