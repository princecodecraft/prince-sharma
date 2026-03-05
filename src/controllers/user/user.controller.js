import ErrorHandler from '../../middlewares/error.js';
import { asyncHandler } from '../../middlewares/catchAsyncErrors.js';
import { deleteFromCloudinary, uploadFileToCloudinary } from '../../utils/uploadFileToCloudinary.js';
import { generateToken } from '../../utils/jwtToken.js';
import { UserService } from '../../services/index.js';
import { StatusCodes } from "http-status-codes";


class UserController {
  // CREATE NEW USER
  static register = asyncHandler(async (req, res, next) => {
    if (!req.files || Object.keys(req.files).length === 0) {
      return next(new ErrorHandler('Avatar or Resume is required', StatusCodes.BAD_REQUEST));
    }
    const { avatar, resume } = req.files;
    const avatarUpload = await uploadFileToCloudinary(avatar, 'PORTFOLIO/AVATARS');
    const resumeUpload = await uploadFileToCloudinary(resume, 'PORTFOLIO/RESUMES');
    const {
      fullName,
      email,
      password,
      phone,
      aboutMe,
      portfolioUrl,
      githubUrl,
      instagramUrl,
      facebookUrl,
      linkedinUrl,
      twitterUrl,
    } = req.body;
    const userData = {
      fullName,
      email,
      password,
      phone,
      aboutMe,
      portfolioUrl,
      githubUrl,
      instagramUrl,
      facebookUrl,
      linkedinUrl,
      twitterUrl,
      avatar: {
        public_id: avatarUpload.public_id,
        url: avatarUpload.secure_url,
      },
      resume: {
        public_id: resumeUpload.public_id,
        url: resumeUpload.secure_url,
      },
    };
    const user = await UserService.createUser(userData);
    generateToken(user, 'User registered successfully', StatusCodes.CREATED, res);
  });

  // LOGIN USER
  static login = asyncHandler(async (req, res, next) => {
    const { email, password } = req.body;
    if (!email || !password) {
      return next(new ErrorHandler('Please provide email and password', StatusCodes.BAD_REQUEST));
    }
    const user = await UserService.loginUser(email, password);
    generateToken(user, 'User logged in successfully', StatusCodes.OK, res);
  });

  // LOGOUT USER
  static logout = asyncHandler(async (req, res, next) => {
    res
      .status(StatusCodes.OK)
      .cookie('token', '', {
        expires: new Date(Date.now()),
        httpOnly: true,
      })
      .json({
        success: true,
        message: 'User logged out successfully',
      });
  });

  // GET USER PROFILE
  static getUserProfile = asyncHandler(async (req, res, next) => {
    const user = await UserService.findUserById(req.user.id);
    if (!user) {
      return next(new ErrorHandler('User not found', StatusCodes.NOT_FOUND));
    }
    res.status(StatusCodes.OK).json({
      success: true,
      user,
    });
  });

  // UPDATE USER PROFILE
  static updateUserProfile = asyncHandler(async (req, res, next) => {
    const newUserData = {
      fullName: req.body.fullName,
      email: req.body.email,
      password: req.body.password,
      phone: req.body.phone,
      aboutMe: req.body.aboutMe,
      portfolioUrl: req.body.portfolioUrl,
      githubUrl: req.body.githubUrl,
      instagramUrl: req.body.instagramUrl,
      facebookUrl: req.body.facebookUrl,
      linkedinUrl: req.body.linkedinUrl,
      twitterUrl: req.body.twitterUrl,
    };
    if(req.files && req.files.avatar){
      const user = await UserService.findUserById(req.user.id);
      const profileImageId = user.avatar.public_id;
      await deleteFromCloudinary(profileImageId);
      const avatarUpload = await uploadFileToCloudinary(req.files.avatar, 'PORTFOLIO/AVATARS');
      newUserData.avatar = {
        public_id: avatarUpload.public_id,
        url: avatarUpload.secure_url,
      }
    }
    if(req.files && req.files.resume){
      const user = await UserService.findUserById(req.user.id);
      const resumeImageId = user.resume.public_id;
      await deleteFromCloudinary(resumeImageId);
      const resumeUpload = await uploadFileToCloudinary(req.files.resume, 'PORTFOLIO/RESUMES');
      newUserData.resume = {
        public_id: resumeUpload.public_id,
        url: resumeUpload.secure_url,
      }
    }
    const updatedUser = await UserService.updateUserById(req.user.id, newUserData);
    res.status(StatusCodes.OK).json({
      success: true,
      message: 'User profile updated successfully',
      user: updatedUser,
    });
  });

  // UPDATE USER PASSWORD
  static updatePassword = asyncHandler(async (req, res, next) => {
    const {currentPassword, newPassword, confirmPassword} = req.body;
    if(!currentPassword || !newPassword || !confirmPassword){
      return next(new ErrorHandler('Please provide all required fields', StatusCodes.BAD_REQUEST));
    }
    if(newPassword !== confirmPassword){
      return next(new ErrorHandler('New password and confirm password do not match', StatusCodes.BAD_REQUEST));
    }
    const user = await UserService.findUserById(req.user.id);
    const isPasswordMatched = await user.comparePassword(currentPassword);
    if(!isPasswordMatched){
      return next(new ErrorHandler('Current password is incorrect', StatusCodes.UNAUTHORIZED));
    }
    user.password = newPassword;
    await user.save();
    res.status(StatusCodes.OK).json({
      success: true,
      message: 'Password updated successfully',
    });
  })

  // GET USER FOR PORTFOLIO
  static getUserForPortfolio = asyncHandler(async(req, res, next) => {
    const id = "69a9da1e5806e3a11f3a177a";
    const user = await UserService.findUserById(id);
    if (!user) {
      return next(new ErrorHandler('User not found', StatusCodes.NOT_FOUND));
    }
    res.status(StatusCodes.OK).json({
      success: true,
      user,
    });
  })
}
export default UserController;
