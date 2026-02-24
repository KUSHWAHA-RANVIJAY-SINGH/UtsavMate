const mongoose = require('mongoose');

const contactMessageSchema = new mongoose.Schema(
         {
                  name: {
                           type: String,
                           required: [true, 'Name is required'],
                           trim: true,
                  },
                  email: {
                           type: String,
                           required: [true, 'Email is required'],
                           match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please fill a valid email address'],
                  },
                  mobile: {
                           type: String,
                           required: [true, 'Mobile number is required'],
                  },
                  message: {
                           type: String,
                           required: [true, 'Message content is required'],
                  },
                  status: {
                           type: String,
                           enum: ['New', 'Read', 'Resolved'],
                           default: 'New',
                  },
         },
         { timestamps: true }
);

module.exports = mongoose.model('ContactMessage', contactMessageSchema);
