// models/Vendor.js – Mongoose model for wedding service vendors
const mongoose = require('mongoose');

const SERVICE_CATEGORIES = [
         'Marriage Hall / Lawn',
         'Catering',
         'Car & Vehicle Rent',
         'Gol-Gappa / Chaat Counter',
         'Ice-Cream / Sweets Stall',
         'Decoration',
         'Band / DJ / Orchestra',
         'Makeup Artist',
         'Photography & Video',
];

const vendorSchema = new mongoose.Schema(
         {
                  businessName: {
                           type: String,
                           required: [true, 'Business name is required'],
                           trim: true,
                  },
                  ownerName: {
                           type: String,
                           required: [true, 'Owner name is required'],
                           trim: true,
                  },
                  phone: {
                           type: String,
                           required: [true, 'Phone number is required'],
                           unique: true,
                           trim: true,
                  },
                  email: {
                           type: String,
                           required: [true, 'Email is required'],
                           unique: true,
                           trim: true,
                           lowercase: true,
                  },
                  password: {
                           type: String,
                           required: [true, 'Password is required'],
                           minlength: 6,
                  },
                  role: {
                           type: String,
                           default: 'vendor',
                           enum: ['vendor', 'admin'],
                  },
                  serviceCategory: {
                           type: String,
                           enum: SERVICE_CATEGORIES,
                           required: [true, 'Service category is required'],
                  },
                  location: {
                           district: { type: String, default: 'Bhojpur' },
                           block: { type: String, trim: true },
                           village: { type: String, trim: true },
                  },
                  pricingStartingAt: {
                           type: Number,
                           min: 0,
                           default: 0,
                  },
                  pricingType: {
                           type: String,
                           enum: ['Fixed', 'Venue Rent Only', 'Per Plate', 'Complete Package'],
                           default: 'Fixed'
                  },
                  vegPlatePrice: {
                           type: Number,
                           min: 0,
                           default: 0,
                  },
                  nonVegPlatePrice: {
                           type: Number,
                           min: 0,
                           default: 0,
                  },
                  portfolioImages: {
                           type: [String],
                           default: [],
                  },
                  description: {
                           type: String,
                           trim: true,
                           maxlength: 1000,
                  },
                  servicesProvided: {
                           type: [String],
                           default: [],
                  },
                  isPremium: {
                           type: Boolean,
                           default: false,
                  },
                  isVerified: {
                           type: Boolean,
                           default: false,
                  },
                  rating: {
                           type: Number,
                           default: 0,
                           min: 0,
                           max: 5,
                  },
                  reviewCount: {
                           type: Number,
                           default: 0,
                  },
                  reviews: [
                           {
                                    authorName: { type: String, required: true },
                                    rating: { type: Number, required: true, min: 1, max: 5 },
                                    comment: { type: String, required: true },
                                    createdAt: { type: Date, default: Date.now },
                           }
                  ],
                  isDeleted: {
                           type: Boolean,
                           default: false,
                  },
                  vehicleDetails: {
                           seatingCapacity: { type: String, enum: ['4 Seater', '5 Seater', '7 Seater', '8+ Seater'], default: '5 Seater' },
                           acAvailable: { type: String, enum: ['AC Available', 'Non-AC'], default: 'AC Available' },
                           driverIncluded: { type: String, enum: ['Yes', 'No'], default: 'Yes' },
                           decorationPolicy: { type: String, enum: ["Customer's Choice", 'Included', 'Not Allowed'], default: "Customer's Choice" }
                  },
                  primaryVehicleName: { type: String, default: "" },
                  vehicleType: {
                           type: String,
                           enum: ['SUV', 'Sedan', 'Hatchback', 'Rath', 'Bus/Tempo', 'Vintage', 'Others'],
                           default: "Others"
                  },
                  hallDetails: {
                           guestCapacity: { type: String },
                           roomsAvailable: { type: String },
                           parkingSpace: { type: String },
                           cateringPolicy: {
                                    type: String,
                                    enum: ['Outside Catering Allowed', 'Only In-house Catering', 'Both Available'],
                                    default: 'Outside Catering Allowed'
                           }
                  },
                  vehiclePricing: {
                           localPackage: {
                                    price: { type: Number },
                                    hoursIncluded: { type: Number, default: 12 },
                                    kmIncluded: { type: Number, default: 50 },
                                    extraKmRate: { type: Number },
                                    extraHourRate: { type: Number }
                           },
                           outstation: {
                                    perKmRate: { type: Number },
                                    minKmPerDay: { type: Number, default: 250 }
                           },
                           extras: {
                                    tollAndParkingExtra: { type: Boolean, default: true },
                                    driverNightChargeExtra: { type: Boolean, default: true }
                           }
                  },
         },
         { timestamps: true }
);

// Text index for search
vendorSchema.index({ businessName: 'text', description: 'text' });

module.exports = mongoose.model('Vendor', vendorSchema);
module.exports.SERVICE_CATEGORIES = SERVICE_CATEGORIES;
