const axios = require('axios');
const config = require('../config');

const nibssApi = {
    // 1. Verification Logic
    async verifyUser(idNumber, type) {
        const endpoint = type === 'BVN' ? '/verify/bvn' : '/verify/nin';
        const response = await axios.post(${config.nibssUrl}${endpoint}, { idNumber });
        return response.data; // This returns the JSON with Name, DOB, etc.
    },
    
    // 2. Name Enquiry Logic
    async nameEnquiry(accountNumber, bankCode) {
        const response = await axios.get(${config.nibssUrl}/enquiry, {
            params: { accountNumber, bankCode }
        });
        return response.data;
    }
};
module.exports = nibssApi;1