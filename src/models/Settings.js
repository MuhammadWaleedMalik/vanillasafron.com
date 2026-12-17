import mongoose from 'mongoose';

const SettingsSchema = new mongoose.Schema(
  {
    contactEmail: {
      type: String,
      default: 'contact@vanillasafron.invalid',
    },
    contactPhone: {
      type: String,
      default: '12345678',
    },
    contactAddress: {
      type: String,
      default: 'San Francisco, California, USA',
    },
  },
  { timestamps: true }
);

export default mongoose.models.Settings || mongoose.model('Settings', SettingsSchema);
