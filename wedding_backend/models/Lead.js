// models/Lead.js – Mongoose model for customer lead/quote requests
const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema(
         {
                  customerName: {
                           type: String,
                           required: [true, 'Customer name is required'],
                           trim: true,
                  },
                  customerPhone: {
                           type: String,
                           required: [true, 'Customer phone is required'],
                           trim: true,
                  },
                  customerEmail: {
                           type: String,
                           trim: true,
                           lowercase: true,
                  },
                  eventDate: {
                           type: Date,
                           required: [true, 'Event date is required'],
                  },
                  eventLocation: {
                           type: String,
                           required: false,
                           trim: true,
                  },
                  ritualNeeded: {
                           type: String,
                           trim: true,
                  },
                  message: {
                           type: String,
                           trim: true,
                           maxlength: 500,
                  },
                  vendorId: {
                           type: mongoose.Schema.Types.ObjectId,
                           ref: 'Vendor',
                           required: [true, 'Vendor reference is required'],
                  },
                  status: {
                           type: String,
                           enum: ['Pending', 'Accepted', 'Negotiating', 'Confirmed', 'Completed', 'Closed', 'Lost', 'Declined'],
                           default: 'Pending',
                  },
                  totalAmount: {
                           type: Number,
                           default: 0,
                  },
                  tokenAdvancePaid: {
                           type: Number,
                           default: 0,
                  },
                  commissionKept: {
                           type: Number,
                           default: 0,
                  },
                  vendorForwardedAmount: {
                           type: Number,
                           default: 0,
                  },
                  paymentUtrNumber: {
                           type: String,
                           trim: true,
                  },
         },
         { timestamps: true }
);

module.exports = mongoose.model('Lead', leadSchema);
