const dotenv = require('dotenv');

// Load environment variables from .env
dotenv.config();

const config = {
    // Server settings
    port: process.env.PORT || 5000,
    env: process.env.NODE_ENV || 'development',

    // Database
    dbUri: process.env.DB_URI,

    // Security
    jwtSecret: process.env.JWT_SECRET,
    jwtExpires: process.env.JWT_EXPIRES_IN || '1h',

    // NibssByPhoenix Integration
    nibss: {
        baseUrl: 'https://nibssbyphoenix.onrender.com/api',
        clientId: process.env.NIBSS_CLIENT_ID,
        clientSecret: process.env.NIBSS_CLIENT_SECRET,
        // The token you receive after calling the onboarding endpoint
        authToken: process.env.NIBSS_AUTH_TOKEN 
    },

    // Bank Constants
    initialFunding: 15000,
    bankName: 'GIA Bank'
};

module.exports = config;