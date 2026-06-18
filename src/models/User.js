import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a username'],
      unique: true,
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Please provide an email'],
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: [true, 'Please provide a password'],
    },
    fullName: {
      type: String,
      required: [true, 'Please provide a full name'],
    },
    description: {
      type: String,
      default: '',
    },
    experience: {
      type: String,
      default: '',
    },
    age: {
      type: Number,
      default: null,
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user',
    },
    package: {
      type: String,
      enum: ['none', 'basic', 'standard', 'premium'],
      default: 'none',
    },
    packageStatus: {
      type: String,
      enum: ['active', 'seized'],
      default: 'active',
    },
    cardDetails: {
      cardNumber: { type: String, default: '' },
      cardExpiry: { type: String, default: '' },
      cardCVC: { type: String, default: '' },
      cardHolderName: { type: String, default: '' },
    },
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model('User', UserSchema);
