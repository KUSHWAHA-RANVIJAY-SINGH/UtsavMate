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
                           enum: ['Pending', 'Accepted', 'Negotiating', 'Closed', 'Lost'],
                           default: 'Pending',
                  },
         },
         { timestamps: true }
);

module.exports = mongoose.model('Lead', leadSchema);
