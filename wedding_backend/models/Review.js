const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
         vendorId: {
                  type: mongoose.Schema.Types.ObjectId,
                  ref: 'Vendor',
                  required: true,
         },
         customerName: {
                  type: String,
                  required: true,
         },
         customerEmail: {
                  type: String,
                  required: true,
         },
         rating: {
                  type: Number,
                  required: true,
                  min: 1,
                  max: 5,
         },
         comment: {
                  type: String,
                  required: true,
         },
         isApproved: {
                  type: Boolean,
                  default: false,
         },
}, {
         timestamps: true,
});

module.exports = mongoose.model('Review', reviewSchema);
