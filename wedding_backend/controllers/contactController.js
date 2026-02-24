const ContactMessage = require('../models/ContactMessage');

// @desc    Create a new contact message
// @route   POST /api/contact
const createMessage = async (req, res) => {
         try {
                  const { name, email, mobile, message } = req.body;

                  if (!name || !email || !mobile || !message) {
                           return res.status(400).json({ message: 'All fields are required' });
                  }

                  const newMessage = await ContactMessage.create({
                           name,
                           email,
                           mobile,
                           message
                  });

                  res.status(201).json({ success: true, message: 'Message sent successfully!', data: newMessage });
         } catch (error) {
                  res.status(500).json({ message: 'Failed to send message', error: error.message });
         }
};

// @desc    Get all contact messages (Admin only)
// @route   GET /api/contact/all
const getAllMessages = async (req, res) => {
         try {
                  const messages = await ContactMessage.find({}).sort({ createdAt: -1 });
                  res.json({ success: true, data: messages });
         } catch (error) {
                  res.status(500).json({ message: 'Failed to fetch messages', error: error.message });
         }
};

// @desc    Change status of a message (e.g., mark as Read/Resolved)
// @route   PATCH /api/contact/:id/status
const updateMessageStatus = async (req, res) => {
         try {
                  const { status } = req.body;
                  const allowedStatuses = ['New', 'Read', 'Resolved'];

                  if (!allowedStatuses.includes(status)) {
                           return res.status(400).json({ message: `Invalid status. Must be one of: ${allowedStatuses.join(', ')}` });
                  }

                  const message = await ContactMessage.findByIdAndUpdate(
                           req.params.id,
                           { status },
                           { new: true }
                  );

                  if (!message) return res.status(404).json({ message: 'Message not found' });

                  res.json({ success: true, data: message });
         } catch (error) {
                  res.status(500).json({ message: 'Failed to update status', error: error.message });
         }
};

// @desc    Delete a contact message
// @route   DELETE /api/contact/:id
const deleteMessage = async (req, res) => {
         try {
                  const message = await ContactMessage.findByIdAndDelete(req.params.id);

                  if (!message) return res.status(404).json({ message: 'Message not found' });

                  res.json({ success: true, message: 'Message deleted successfully' });
         } catch (error) {
                  res.status(500).json({ message: 'Failed to delete message', error: error.message });
         }
};

module.exports = {
         createMessage,
         getAllMessages,
         updateMessageStatus,
         deleteMessage,
};
