const mongoose = require('mongoose');

const globalLeadSchema = new mongoose.Schema(
         {
                  name: {
                           type: String,
                           required: [true, 'Name is required'],
                           trim: true,
                  },
                  phone: {
                           type: String,
                           required: [true, 'Phone number is required'],
                           trim: true,
                           match: [/^[6-9][0-9]{9}$/, 'Please enter a valid 10-digit Indian phone number'],
                  },
                  city: {
                           type: String,
                           required: [true, 'City is required'],
                           trim: true,
                  },
                  service: {
                           type: String,
                           required: [true, 'Service type is required'],
                           trim: true,
                  },
                  services: [{
                           type: String,
                           trim: true,
                  }],
                  area: {
                           type: String,
                           trim: true,
                  },
                  budget: {
                           type: String,
                           trim: true,
                  },
                  eventDate: {
                           type: Date,
                           required: false,
                           default: null,
                  },
                  dateNotFixed: {
                           type: Boolean,
                           default: false,
                  },
                  source: {
                           type: String,
                           default: 'homepage_quotes_modal',
                  },
                  status: {
                           type: String,
                           enum: ['Pending', 'Sent to Vendors', 'Vendor Accepted', 'Closed'],
                           default: 'Pending',
                  },
         },
         { timestamps: true, collection: 'global_leads' }
);

module.exports = mongoose.model('GlobalLead', globalLeadSchema);
