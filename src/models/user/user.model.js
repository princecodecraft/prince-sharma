import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { config } from '../../config/index.js';

const schema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Name is required.'],
    },
    email: {
      type: String,
      required: [true, 'Email is required.'],
      unique: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required.'],
      minLength: [8, 'Password must be at least 8 characters long.'],
      select: false,
    },
    phone: {
      type: String,
      required: [true, 'Phone is required.'],
    },
    aboutMe: {
      type: String,
      required: [true, 'About Me is required.'],
    },
    avatar: {
      public_id: {
        type: String,
        required: true,
      },
      url: {
        type: String,
        required: true,
      },
    },
    resume: {
      public_id: {
        type: String,
        required: true,
      },
      url: {
        type: String,
        required: true,
      },
    },
    portfolioUrl: {
      type: String,
      required: [true, 'Portfolio url is required.'],
    },
    githubUrl: String,
    instagramUrl: String,
    facebookUrl: String,
    linkedinUrl: String,
    twitterUrl: String,
    resetPasswordToken: String,
    resetPasswordExpire: Date,
  },
  {
    timestamps: true,
  }
);

schema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    next();
  }
  this.password = await bcrypt.hash(this.password, 10);
});

schema.methods.comparePassword =  async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

schema.methods.generateJsonWebToken = function () {
  return jwt.sign({ id: this._id }, config.get("jwtSecret"), {
    expiresIn: config.get("jwtExpires"),
  });
};

const User = mongoose.model('User', schema);
export default User;
