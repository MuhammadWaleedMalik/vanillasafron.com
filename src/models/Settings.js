import mongoose from 'mongoose';

const SettingsSchema = new mongoose.Schema(
  {
    contactEmail: {
      type: String,
      default: 'info@vanillasaffronimports.com',
    },
    contactPhone: {
      type: String,
      default: '+1 (415) 555-0199',
    },
    contactAddress: {
      type: String,
      default: 'San Francisco, California, USA',
    },
  },
  { timestamps: true }
);

export default mongoose.models.Settings || mongoose.model('Settings', SettingsSchema);
