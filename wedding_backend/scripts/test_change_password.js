const axios = require('axios');

const API_BASE = 'http://localhost:5000'; // Make sure backend is running

async function testChangePassword() {
    try {
        console.log('Testing Change Password Endpoint...');
        
        // This test requires a valid vendor ID and current password from your local DB
        // Replacing with placeholders for now.
        const testData = {
            vendorId: '67c76891eb336307137b003c', // Example ID from a previous context or DB
            currentPassword: 'password123',
            newPassword: 'newpassword123'
        };

        const response = await axios.patch(`${API_BASE}/api/auth/change-password`, testData);
        console.log('Success:', response.data);
    } catch (error) {
        console.error('Error:', error.response ? error.response.data : error.message);
    }
}

testChangePassword();
