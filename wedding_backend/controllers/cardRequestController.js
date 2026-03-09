const CardRequest = require('../models/CardRequest');
const Vendor = require('../models/Vendor');

// @desc    Create a new custom card design request
// @route   POST /api/card-design-request
// @access  Public
exports.createCardRequest = async (req, res) => {
         try {
                  const {
                           vendorId,
                           customerName,
                           customerPhone,
                           eventDate,
                           cardType,
                           quantity,
                           designPreference,
                           colorScheme,
                           message
                  } = req.body;

                  // Basic validation
                  if (!vendorId || !customerName || !customerPhone || !eventDate || !cardType) {
                           return res.status(400).json({ success: false, message: 'Please provide all required fields' });
                  }

                  // Find the vendor to ensure they exist and to return their contact info
                  const vendor = await Vendor.findById(vendorId);
                  if (!vendor) {
                           return res.status(404).json({ success: false, message: 'Vendor not found' });
                  }

                  // Create the request
                  const cardRequest = await CardRequest.create({
                           vendorId,
                           vendorName: vendor.businessName,
                           vendorPhone: vendor.phone,
                           customerName,
                           customerPhone,
                           eventDate,
                           cardType,
                           quantity: cardType !== 'Digital' ? quantity : undefined,
                           designPreference,
                           colorScheme,
                           message
                  });

                  // Return success with vendor contact details for the frontend to use
                  res.status(201).json({
                           success: true,
                           data: cardRequest,
                           vendorContact: {
                                    phone: vendor.phone,
                                    businessName: vendor.businessName
                           }
                  });
         } catch (error) {
                  console.error('Error creating card request:', error);

                  // Handle Mongoose validation errors
                  if (error.name === 'ValidationError') {
                           const messages = Object.values(error.errors).map(val => val.message);
                           return res.status(400).json({ success: false, message: messages.join(', ') });
                  }

                  res.status(500).json({ success: false, message: 'Server Error. Could not process request.' });
         }
};
