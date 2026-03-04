const axios = require('axios');
const fs = require('fs');
const FormData = require('form-data');

async function testPatch() {
    try {
        const vendorId = '67c570b561c210d79d5017e6'; // Using the ID from the previous chat or a known valid one
        const url = `http://localhost:5000/api/vendors/admin/${vendorId}`;
        
        const form = new FormData();
        form.append('businessName', 'Updated Vendor Name ' + Date.now());
        form.append('description', '<h1>New Description</h1><p>Test description for formatting.</p>');
        form.append('pricingStartingAt', '15000');
        form.append('existingImages', JSON.stringify([]));

        console.log('Sending PATCH request to:', url);
        const response = await axios.patch(url, form, {
            headers: {
                ...form.getHeaders()
            }
        });

        console.log('Response Status:', response.status);
        console.log('Updated Vendor:', response.data.businessName);
        console.log('Updated Description:', response.data.description);
    } catch (error) {
        console.error('Error:', error.response ? error.response.data : error.message);
    }
}

testPatch();
