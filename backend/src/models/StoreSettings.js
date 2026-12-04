import mongoose from 'mongoose';

const storeSettingsSchema = new mongoose.Schema(
  {
    key: { type: String, unique: true, default: 'default' },
    storeName: { type: String, default: 'Camden Cycles' },
    siteTitle: { type: String, default: 'Camden cycle shop London | Used, New bicycle | Second hand bicycles, Electric bikes' },
    email: { type: String, default: 'info@camdencycles.co.uk' },
    phone: { type: String, default: '020 7388 7899' },
    whatsapp: { type: String, default: '+44 7825 278699' },
    address: { type: String, default: '241 Eversholt Street, London NW1 1BA' },
    openingHoursMonSat: { type: String, default: '9:30am - 6:30pm' },
    openingHoursSunHol: { type: String, default: '11:00am - 6:00pm' },
    currencySymbol: { type: String, default: '£' },
    lowStockWarnLevel: { type: Number, default: 5 },
    metaDescription: {
      type: String,
      default: 'The company has a strong commitment to hard work and provides Top quality new and second-hand bicycles including Racing, Hybrid, Mountain, Folding and electric bicycles in London, and its spare parts. Camden Cycles has set up its green bicycle shops and service center in London.'
    }
  },
  { timestamps: true }
);

export default mongoose.model('StoreSettings', storeSettingsSchema);
