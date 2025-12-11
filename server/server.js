const express = require('express');
const cors = require('cors');

// Initialize the Express app
const app = express();
const PORT = process.env.PORT || 3000;

// --- Middleware ---

// Enable Cross-Origin Resource Sharing (CORS) to allow the frontend to communicate with the backend
app.use(cors());

// Enable the express.json middleware to parse JSON-formatted request bodies
app.use(express.json());

// --- API Routes ---

/**
 * @route   POST /api/contact
 * @desc    Handles contact form submissions
 * @access  Public
 */
app.post('/api/contact', (req, res) => {
    // In a real application, you would process this data:
    // 1. Validate the input (e.g., check for valid email).
    // 2. Sanitize the data to prevent security vulnerabilities.
    // 3. Save the data to a database (e.g., MongoDB).
    // 4. Send an email notification.

    const { name, email, message } = req.body;

    console.log('Received contact form submission:');
    console.log(`Name: ${name}`);
    console.log(`Email: ${email}`);
    console.log(`Message: ${message}`);

    // For this example, we'll just send back a success response.
    res.status(200).json({
        success: true,
        message: 'Your message has been received successfully!'
    });
});

// A simple root route to confirm the server is running
app.get('/', (req, res) => {
    res.send('Backend server is running.');
});


// --- Server Listener ---

// Start the server and listen for incoming connections on the specified port
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
