import { StatusCodes } from 'http-status-codes';
import ErrorHandler from '../../middlewares/error.js';
import { User } from '../../models/index.js';

class UserService {
  static async createUser(userData) {
    return await User.create(userData);
  }
  static async findUserByEmail(email) {
    return await User.findOne({ email }).select('+password');
  }

 static async findUserById(id) {
  return await User.findById(id).select("+password");
}
  static async loginUser(email, password) {
    const user = await this.findUserByEmail(email);
    if (!user) {
      throw new ErrorHandler('Invalid email or password', StatusCodes.UNAUTHORIZED);
    }

    const isPasswordMatched = await user.comparePassword(password);
    if (!isPasswordMatched) {
      throw new ErrorHandler('Invalid email or password', StatusCodes.UNAUTHORIZED);
    }

    return user;
  }
  static async updateUserById(id, newUserData) {
    return await User.findByIdAndUpdate(id, newUserData, {
      returnDocument: "after",
      runValidators: true,
      useFindAndModify: false,
    });
  }
}
export default UserService;
