const mongoose = require('mongoose');

const cardRequestSchema = new mongoose.Schema(
         {
                  vendorId: {
                           type: mongoose.Schema.Types.ObjectId,
                           ref: 'Vendor',
                           required: true,
                  },
                  vendorName: {
                           type: String,
                           trim: true,
                  },
                  vendorPhone: {
                           type: String,
                           trim: true,
                  },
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
                  eventDate: {
                           type: Date,
                           required: [true, 'Event date is required'],
                  },
                  cardType: {
                           type: String,
                           enum: ['Printed', 'Digital', 'Both'],
                           required: [true, 'Card type is required'],
                  },
                  quantity: {
                           type: Number,
                           // Required only for printed/both cards, validation handled in frontend typically, or optional here.
                  },
                  designPreference: {
                           type: String,
                           trim: true,
                  },
                  colorScheme: {
                           type: String,
                           trim: true,
                  },
                  message: {
                           type: String,
                           trim: true,
                  },
                  status: {
                           type: String,
                           enum: ['pending', 'contacted', 'completed', 'cancelled'],
                           default: 'pending',
                  },
         },
         { timestamps: true }
);

module.exports = mongoose.model('CardRequest', cardRequestSchema);
